const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-C_b1XxJe.js","./editor-j_BiE2LQ.css","./scan-CGRQQac5.js","./scan-DrPONqNR.css","./console-PrMfNmSi.js","./console-keppEKOa.css","./island-BIqPfLVd.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const lp="modulepreload",cp=function(n,e){return new URL(n,e).href},Iu={},ro=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");s=o(t.map(l=>{if(l=cp(l,i),l in Iu)return;Iu[l]=!0;const h=l.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===l&&(!h||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":lp,h||(g.as="script"),g.crossOrigin="",g.href=l,u&&g.setAttribute("nonce",u),document.head.appendChild(g),h)return new Promise((_,m)=>{g.addEventListener("load",_),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Vc="homeassistant";function un(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Yo=(n,e,t)=>Math.min(t,Math.max(e,n)),up=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(Yo(i,0,255)).toString(16).padStart(2,"0")).join(""),dp=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},va=n=>!n||n.state==="unavailable"||n.state==="unknown";function $h(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(r=>n.includes(r));s&&(e[t]=s)}return e}const hp=["auto","low","medium","high","turbo"],fp={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Xh(n=[]){const e={};for(const[t,i]of Object.entries(fp)){const s=n.find(r=>i.includes(String(r).toLowerCase()));s&&(e[t]=s)}return e}function pp(n){if(va(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Yo(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=Yo(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=Yo(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=up(...e.rgb_color)),t}function mp(n){if(va(n))return null;const e=n.attributes||{},t=$h(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,l])=>l===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const r=Xh(e.fan_modes),o=Object.entries(r).find(([,l])=>l===e.fan_mode)?.[0];o&&(i.fan=o);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const c=e.preset_modes||[];c.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),c.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(l=>t[l]),fans:hp.filter(l=>r[l]),swing:a.includes("off")&&a.length>1,sleep:c.includes("sleep"),eco:c.includes("eco")};return{ac:i,features:u}}function gp(n){if(va(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const Uu="script.light_soft_fade",vp=.6;function _p([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,r=i-s,[o,a,c]=[n/255,e/255,t/255];let u=0;return r>0&&(u=i===o?(60*(a-c)/r+360)%360:i===a?60*(c-o)/r+120:60*(o-a)/r+240),[Math.round(u*10)/10,Math.round((i>0?r/i:0)*1e3)/10]}function xp(n,e,t,i){const s=e?.attributes||{},r={};if(t)r.hs=_p(t);else if(Number.isFinite(n.temp))r.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)r.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))r.hs=s.hs_color;else return null;const o=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return r.brightness=Math.max(1,Math.min(255,Math.round(o*255))),r}function yp(n,e,t,i,s=null){const r=n.split(".")[0],o={entity_id:n},a=(d,f={},g=r)=>[g,d,{...o,...f}];if(r==="switch"||r==="fan"||r==="input_boolean"||r==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(r==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(r==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const f=dp(e.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&e.on!==!0)return[];const g=Object.keys(d).length&&s?.[Uu]?xp(e,i,f,t):null;return g?[["script","turn_on",{entity_id:Uu,variables:{lights:n,to:g,seconds:vp}}]]:[a("turn_on",d)]}if(r!=="climate")return[];const c=i?.attributes||{},u=$h(c.hvac_modes),l=Xh(c.fan_modes),h=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",g=e.mode||(d?f:t?.mode)||f,_=u[g]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(e.target)&&h.push(a("set_temperature",{temperature:e.target})),e.fan&&l[e.fan]&&h.push(a("set_fan_mode",{fan_mode:l[e.fan]})),e.swing&&h.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return h}const Nr=new Map;function Mp(n){Nr.clear();const e=t=>t?.service===Vc&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Nr.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Nr.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function bp({id:n,patch:e,state:t}){const i=Nr.get(n),s=un();if(!i?.entity||!s)return;const r=yp(i.entity,e,t,s.states[i.entity],s.states);for(const[o,a,c]of r){const{entity_id:u,...l}=c;await s.callService(o,a,l,{entity_id:u})}}const qh=new Set,Sp=n=>{qh.add(n)};function wp(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const o=un();if(!o)return;const a={lights:{},acs:{},features:{}};let c=!1;for(const[u,l]of Nr){const h=l.entity?o.states[l.entity]:null,d=l.sensor?o.states[l.sensor]:null,f=t.get(u);if(qh.delete(u)||i||!f||f.s!==h||f.t!==d)if(t.set(u,{s:h,t:d}),l.kind==="light"){const m=pp(h);m&&(a.lights[u]=m,c=!0)}else{const m=h?mp(h):null,p=m?{...m.ac}:{},b=gp(d);b!=null&&(p.roomTemp=b),Object.keys(p).length&&(a.acs[u]=p,c=!0),m&&(a.features[u]=m.features)}}i=!1,c&&n(a)};s();const r=setInterval(s,e);return()=>clearInterval(r)}function Ep(){const n=un();if(!n)return[];const e=i=>{const s=n.entities?.[i],r=s?.area_id||n.devices?.[s?.device_id]?.area_id;return r?n.areas?.[r]?.name||r:null},t=[];for(const[i,s]of Object.entries(n.states)){const r=n.entities?.[i];if(r?.hidden||r?.entity_category)continue;const o=i.split(".")[0],a=s.attributes||{},c={service:Vc,id:i,name:a.friendly_name||i,room:e(i),online:!va(s)};if(o==="light"){const u=a.supported_color_modes||[],l=[];u.some(h=>h!=="onoff")&&l.push("brightness"),u.includes("color_temp")&&l.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&l.push("color"),t.push({...c,kind:"light",capabilities:l,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(o))t.push({...c,kind:"light",capabilities:[],detail:`${o} · ${a.device_class||"on/off"}`});else if(o==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...c,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else o==="media_player"?t.push({...c,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):o==="climate"?t.push({...c,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):o==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...c,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const kl="house3d-data";async function Yh(){const n=un();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:kl}))?.house3d_plan||null}catch{return null}}async function Bl(n){const e=un();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:kl}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:kl,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function Tp(n){const e=un();if(!e)return[];const t=new Map;for(const r of n.lights)r.link?.service===Vc&&r.link.id&&t.set(r.link.id,[...t.get(r.link.id)||[],r.id]);const i=(r,o=new Set)=>{if(o.has(r))return[];o.add(r);const a=e.states[r]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(c=>i(c,o)):[r]},s=[];for(const[r,o]of Object.entries(e.states)){if(!Array.isArray(o.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(r.split(".")[0]))continue;const a=[...new Set(i(r).flatMap(c=>t.get(c)||[]))];a.length>=2&&s.push({id:r,name:o.attributes.friendly_name||r,members:a})}return s.sort((r,o)=>r.members.length-o.members.length||r.name.localeCompare(o.name))}async function Ap(n,e){const t=un();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function Cp(n,{interval:e=5e3}={}){let t=null;const i=()=>{const r=un()?.states?.["sun.sun"];!r||r===t||(t=r,n({azimuth:Number(r.attributes.azimuth),elevation:Number(r.attributes.elevation),state:r.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const an=n=>un()?.states?.[n]||null;function Nu(n){const e=un();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function oo(n,e,t={}){const i=un();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function Yi(n,e,t={},i=null){const s=un();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function Rp(n,e,{interval:t=500}={}){const i=n.lights.filter(c=>c.type==="presence"&&(c.presence||c.inBed));if(!i.length)return()=>{};const s=new Map,r=c=>c?.state==="on",o=()=>{const c=un()?.states;if(c)for(const u of i){const l=c[u.distance];let h=l?Number(l.state):NaN;const d=l?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:r(c[u.presence]),moving:r(c[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:r(c[u.inBed])},g=JSON.stringify(f);s.get(u.id)!==g&&(s.set(u.id,g),e(u.id,f))}};o();const a=setInterval(o,t);return()=>clearInterval(a)}const zl=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],Pp=["switch","outlet"],Lp=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],YS=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],Dp=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],Ip=["curtain","shutter"],Up=n=>Lp.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),Np=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Fu=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],Fp={switch:1.2,outlet:.3},ao={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Op={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},kp={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Ou={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Bp([n,e],t=[],i=null){let s=null;for(const r of t){if(!(r.type in ao)||!Array.isArray(r.pos)||i&&r.level&&r.level!==i)continue;const o=(r.width??kp[r.type])+.04,a=Op[r.type]+.04,c=(r.rot||0)*Math.PI/180,u=n-r.pos[0],l=e-r.pos[1],h=u*Math.cos(c)-l*Math.sin(c),d=u*Math.sin(c)+l*Math.cos(c);if(Math.abs(h)>o/2||Math.abs(d)>a/2)continue;const f=typeof ao[r.type]=="function"?ao[r.type](r):ao[r.type];(!s||f>s.top)&&(s={type:r.type,top:f})}return s}function ku([n,e],t,i=[]){const s=(c,u)=>t.some(l=>c>l.x&&c<l.x+l.w&&u>l.z&&u<l.z+l.d),r=(c,u)=>i.some(l=>(l.type==="open"||l.type==="door")&&c>=Math.min(l.from[0],l.to[0])-.01&&c<=Math.max(l.from[0],l.to[0])+.01&&u>=Math.min(l.from[1],l.to[1])-.01&&u<=Math.max(l.from[1],l.to[1])+.01);let o=null;const a=.05;for(const c of t){const u=[[c.x,c.x+c.w,c.z,"x",[0,-1],0],[c.x,c.x+c.w,c.z+c.d,"x",[0,1],180],[c.z,c.z+c.d,c.x,"z",[-1,0],90],[c.z,c.z+c.d,c.x+c.w,"z",[1,0],-90]];for(const[l,h,d,f,[g,_],m]of u)for(let p=l+.1;p<=h-.1+1e-6;p+=a){const[b,P]=f==="x"?[p,d]:[d,p];if(s(b+g*.06,P+_*.06)||r(b,P))continue;const M=Math.hypot(n-b,e-P);(!o||M<o.d)&&(o={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(P*1e3)/1e3],rot:m})}}return o}const Bu=["north","south","east","west"];class Hl extends Error{}const Gl=zl,Vr=["tuya","link","sensor"];function zp(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const ii=n=>!!zp(n),KS={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Lr=["oak","walnut","tile","stone","paving","grass"],sa=.3;function Wc(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function $c(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Yh();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new Hl(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new Hl(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function ZS(){return Xc(await $c())}function pn(n,e){if(!n)throw new Hl(e)}const lo=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Xc(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(v,x)=>{pn(typeof v=="string"&&v,`${x} is missing an "id"`),pn(!e.has(v),`Duplicate id "${v}"`),e.add(v)},i=n.wallHeight??2.6,s=new Set;let r=0;const o=Wc(n).map(v=>{pn(!s.has(v.id),`Duplicate floor id "${v.id}"`),s.add(v.id);const x=Number.isFinite(v.wallHeight)&&v.wallHeight>0?v.wallHeight:i,S={id:v.id,name:v.name||v.id,wallHeight:x,elevation:r};return r+=x+sa,S}),a=o[0].id,c=(v,x)=>v.level==null?a:(pn(s.has(v.level),`${x} is on unknown floor "${v.level}"`),v.level),u=[],l=n.rooms.map(v=>{t(v.id,"A room"),pn(Array.isArray(v.rect)&&v.rect.length===4&&v.rect.every(Number.isFinite),`Room "${v.id}" needs "rect": [x, z, width, depth]`);const[x,S,I,F]=v.rect;return pn(I>0&&F>0,`Room "${v.id}" has an empty rect`),{id:v.id,partOf:v.partOf||null,name:v.name||v.id,x,z:S,w:I,d:F,floor:v.floor||"oak",level:c(v,`Room "${v.id}"`),hidden:v.hidden===!0,active:v.active!==!1,showHuman:v.showHuman!==!1,outdoor:v.outdoor===!0}}),h=new Map(l.filter(v=>!v.partOf).map(v=>[v.id,v]));for(const v of l){const x=v.partOf?h.get(v.partOf):v;pn(x,`Room "${v.id}" is part of unknown room "${v.partOf}"`),u.push({id:x.id,part:v.id,name:x.name,x:v.x,z:v.z,w:v.w,d:v.d,floor:v.partOf?x.floor:v.floor,level:x.level,active:x.active,outdoor:x.outdoor})}const d=[...h.values()].map(v=>{const x=u.filter(L=>L.id===v.id),S=Math.min(...x.map(L=>L.x)),I=Math.min(...x.map(L=>L.z)),F=Math.max(...x.map(L=>L.x+L.w)),k=Math.max(...x.map(L=>L.z+L.d));return{id:v.id,name:v.name,x:S,z:I,w:F-S,d:k-I,floor:v.floor,level:v.level,hidden:v.hidden,active:v.active,showHuman:v.showHuman}}),f=new Set(d.map(v=>v.id)),g=new Map(l.map(v=>[v.id,v.partOf||v.id])),_=new Map(d.map(v=>[v.id,v.level])),m=(n.openings||[]).map((v,x)=>(pn(lo(v.from)&&lo(v.to),`Opening #${x+1} needs "from" and "to" points`),pn(v.from[0]===v.to[0]||v.from[1]===v.to[1],`Opening #${x+1} must be axis-aligned`),{type:v.type||"door",from:v.from,to:v.to,sill:v.sill??.85,head:v.head??2.1,level:c(v,`Opening #${x+1}`)})),p=(n.lights||[]).map(v=>{const x={...v,room:g.get(v.room)??v.room};return t(x.id,"A light"),pn(f.has(x.room),`Light "${x.id}" refers to unknown room "${x.room}"`),pn(zl.includes(x.type),`Light "${x.id}" has unknown type "${x.type}" (use ${zl.join(", ")})`),pn(lo(x.pos),`Light "${x.id}" needs "pos": [x, z]`),{...x,name:x.name||x.id,rot:x.rot||0,capabilities:x.capabilities||[],level:_.get(x.room),...P(x)}}),b=new Set(p.map(v=>v.id));for(const v of p)pn(!v.poweredBy||b.has(v.poweredBy),`"${v.id}" is powered by unknown "${v.poweredBy}"`),pn(v.poweredBy!==v.id,`"${v.id}" cannot power itself`);function P(v){const x=Pp.includes(v.type),S=!!(v.link?.id||v.tuya?.deviceId),I=Ip.includes(v.type),F={plate:x,dumb:!x&&!I&&!S&&(!!v.poweredBy||Fu.includes(v.type)),device:Fu.includes(v.type),poweredBy:v.poweredBy||null};if(x){F.capabilities=[];const k=ku(v.pos,u.filter(L=>L.id===v.room),m);k&&k.d<.6&&(F.pos=k.pos,F.rot=k.rot),F.y=v.y??Fp[v.type]}if(Dp.includes(v.type)){const k=ku(v.pos,u.filter(L=>L.id===v.room),m);k&&k.d<.6&&(F.pos=k.pos,F.rot=k.rot)}if((F.dumb||F.device)&&!I&&(F.capabilities=[]),I&&(F.cover=!0),v.type==="tv"&&(F.color=v.color||"#7fb0ff"),v.type==="washer"&&(F.color=v.color||"#9cc8ff"),v.type==="dryer"&&(F.color=v.color||"#ffb27a"),v.type==="bike"&&(F.color=v.color||"#5dff9a"),(v.type==="car"||v.type==="evCharger")&&(F.color=v.color||"#4dff9a"),Ou[v.type]&&v.ySnap!==!1){const k=Bp(v.pos,n.furniture||[],v.level);k&&(F.surface=k,F.y=Math.round((k.top+Ou[v.type](v))*1e3)/1e3)}return F}const M=(n.acs||[]).map(v=>{const x={...v,room:g.get(v.room)??v.room};t(x.id,"An AC"),pn(f.has(x.room),`AC "${x.id}" refers to unknown room "${x.room}"`),pn(lo(x.pos),`AC "${x.id}" needs "pos": [x, z]`),pn(Bu.includes(x.wall),`AC "${x.id}" needs "wall": one of ${Bu.join(", ")}`);const S=["thermostat","cassette","ducted","floor"].includes(x.type)?x.type:"ac",I=n.wallHeight??2.6,F={thermostat:1.5,cassette:I,ducted:I,floor:0,ac:2.2}[S];return{...x,name:x.name||x.id,type:S,y:x.y??F,min:x.min??16,max:x.max??30,level:_.get(x.room)}}),R=(n.scenes||[]).map(v=>(pn(typeof v.id=="string"&&v.id,'A scene is missing an "id"'),{id:v.id,name:v.name||v.id,icon:v.icon||"sun",lights:v.lights||{},acs:v.acs||{},toggle:v.toggle===!0,routine:v.routine||null})),w=(n.furniture||[]).map((v,x)=>{const S=c(v,`Furniture #${x+1}`),I=o.find(F=>F.id===S).wallHeight;return v.type==="stairs"&&v.height==null?{...v,level:S,height:I+sa}:{...v,level:S}}),O=v=>({minX:Math.min(...v.map(x=>x.x)),minZ:Math.min(...v.map(x=>x.z)),maxX:Math.max(...v.map(x=>x.x+x.w)),maxZ:Math.max(...v.map(x=>x.z+x.d))}),y=O(d);for(const v of o){const x=d.filter(S=>S.level===v.id);v.bounds=x.length?O(x):y}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:o,rooms:d,roomParts:u,openings:m,furniture:w,lights:p,acs:M,scenes:R,bounds:y}}const JS=!1,zu=new URLSearchParams(location.search),Hp=zu.get("platform")||(zu.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),qn=Hp==="ios",Kh=()=>!!un();function jS(){}function QS(){}const ri=window.house=window.house||{};async function Gp(n,e={}){if(n==="command")return bp(e);if(n==="services.info")return{homeassistant:{connected:Kh(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:Ep(),errors:{}};if(n==="savePlan")return await Bl(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Hu="house-control:state:v1",Zh=["cool","heat","dry","fan","auto"],Jh=["auto","low","medium","high","turbo"],Vp=["swing","l1","l2","l3","l4","l5","off"],Ua=(n,e,t)=>Math.min(t,Math.max(e,n));function Wp(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const jh=n=>!n.plate&&!n.dumb&&!n.device,Na=n=>jh(n)&&!n.critical;function $p(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function Xp(n){const e=new Set,t=new Map(n.lights.map(L=>[L.id,L])),i=new Map(n.acs.map(L=>[L.id,L])),s={lights:{},acs:{},scene:null};for(const L of n.lights)s.lights[L.id]=Wp(L);for(const L of n.acs)s.acs[L.id]=$p(L,n.outdoorTemp);const r={};let o=!1;try{const L=JSON.parse(localStorage.getItem(Hu)||"null");if(L&&L.home===n.name){for(const[B,C]of Object.entries(L.lights||{}))s.lights[B]&&Object.assign(s.lights[B],C);for(const[B,C]of Object.entries(L.acs||{}))s.acs[B]&&Object.assign(s.acs[B],C);for(const[B,C]of Object.entries(L.features||{}))s.acs[B]&&(r[B]=C);s.scene=L.scene||null,o=!0}}catch{}for(const L of n.lights)Up(L)&&Object.assign(s.lights[L.id],Np(L));let a=0;function c(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Hu,JSON.stringify({home:n.name,...s,features:r}))}catch{}},200)}const u=n.lights.filter(L=>L.dumb&&L.poweredBy);function l(){for(const L of u)s.lights[L.id].on=!!s.lights[L.poweredBy]?.on}function h(L){l();for(const B of e)B(L);L.type!=="tick"&&(c(),F(),L.adopted||(s.lights,s.acs,s.scene,L.source??k.source,void 0))}const d={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,m=L=>typeof L=="string"&&/^#[0-9a-f]{6}$/i.test(L)?[1,3,5].map(B=>parseInt(L.slice(B,B+2),16)):null,p=(L,B,C)=>{if(L===B)return!0;if(typeof L=="number"&&typeof B=="number")return Math.abs(L-B)<(C==="temp"?60:C==="target"?.5:.015);const U=m(L),N=m(B);return!!(U&&N&&U.every((V,z)=>Math.abs(V-N[z])<=8))};function b(L,B){const C=_.get(L)||{want:{},timer:0};Object.assign(C.want,B),clearTimeout(C.timer),C.timer=0,_.set(L,C)}function P(L,B){const C=_.get(B);C&&(clearTimeout(C.timer),C.timer=setTimeout(()=>{_.get(B)===C&&_.delete(B),k.onSettled?.(B)},g[L]))}function M(L,B){const C=_.get(L);if(!C)return B;const U={};for(const[N,V]of Object.entries(B))N in C.want?p(V,C.want[N],N)&&(delete C.want[N],U[N]=V):U[N]=V;return U}function R(L,B,C){if(!Kh())return Promise.resolve();const U=L==="light"?s.lights[B]:s.acs[B],N=Gp("command",{id:B,patch:C,state:{...U}});return Promise.race([N,new Promise(V=>setTimeout(V,2e4))])}function w(L,B,C,U){const N=f.get(B);if(N){N.pending={...N.pending,...C},N.before={...U,...N.before};return}const V={pending:null,before:null};f.set(B,V),O(L,B,C,U,V)}function O(L,B,C,U,N){const V=performance.now();R(L,B,C).catch(z=>y(L,B,C,U,N,z)).then(()=>setTimeout(()=>{if(!N.pending){f.delete(B),P(L,B);return}const[z,ie]=[N.pending,N.before];N.pending=N.before=null,O(L,B,z,ie,N)},Math.max(0,d[L]-(performance.now()-V))))}function y(L,B,C,U,N,V){const z=L==="light"?s.lights[B]:s.acs[B];let ie=!1;for(const re of V.detail?.failed||Object.keys(C))if(re in C){if(N.pending&&re in N.pending){N.before[re]=U[re];continue}z[re]===C[re]&&(z[re]=U[re],ie=!0)}ie&&h({type:L,id:B,reverted:!0}),k.onDeviceError?.(B,V.message)}function v(L,B){const C=t.get(L).capabilities,U={};return"on"in B&&(U.on=!!B.on),"brightness"in B&&C.includes("brightness")&&(U.brightness=Ua(B.brightness,.05,1)),"temp"in B&&C.includes("temp")&&(U.temp=Ua(B.temp,2200,6500),U.color=null),"color"in B&&C.includes("color")&&(U.color=B.color),U}function x(L,B,{remote:C=!1}={}){const U=s.lights[L];if(!U)return!1;const N=v(L,B),V=Object.fromEntries(Object.entries(N).filter(([ie,re])=>U[ie]!==re));if(!C&&t.get(L).tuya?.sceneSwitch&&"on"in N&&(V.on=N.on),!Object.keys(V).length)return!1;const z=Object.fromEntries(Object.keys(V).map(ie=>[ie,U[ie]]));return Object.assign(U,N),C||(b(L,V),w("light",L,V,z)),!0}function S(L,B,{remote:C=!1}={}){const U=s.acs[L],N=i.get(L);if(!U)return!1;const V={...B};"target"in V&&(V.target=Ua(Math.round(V.target),N.min,N.max)),!C&&V.on===!0&&!U.on&&(V.idle=!1);const z=Object.fromEntries(Object.entries(V).filter(([$e,q])=>U[$e]!==q));if(!Object.keys(z).length)return!1;const ie=Object.fromEntries(Object.keys(z).map($e=>[$e,U[$e]]));Object.assign(U,V);const{roomTemp:re,idle:Le,...De}=z;return!C&&Object.keys(De).length&&(b(L,De),w("ac",L,De,ie)),!0}function I(L,B="lights"){const C=L[B]||{},U=Object.keys(B==="lights"?s.lights:s.acs),N=V=>B==="lights"?Na(t.get(V))?C["*"]?.on:void 0:i.get(V)?.critical?void 0:C["*"]?.on;return U.filter(V=>(C[V]?.on??N(V))===!0)}function F(){const L=Object.entries(s.lights).filter(([C])=>jh(t.get(C))).map(([,C])=>C),B=Object.entries(s.acs).filter(([,C])=>C.on);return{lightsOn:L.filter(C=>C.on).length,lightsTotal:L.length,acOn:B.length,acTarget:B.length?B[0][1].target:null,acMode:B.length?B[0][1].mode:null}}const k={state:s,config:n,restored:o,lightCfg:t,acCfg:i,summary:F,onDeviceError:null,source:null,acFeatures(L){return r[L]||{modes:Zh,fans:Jh,sleep:!0,eco:!0,swing:!0}},on(L){return e.add(L),()=>e.delete(L)},setLight(L,B){const C=t.get(L);if(C?.dumb){C.poweredBy&&"on"in B&&k.setLight(C.poweredBy,{on:B.on});return}x(L,B)&&(s.scene=null,h({type:"light",id:L}))},toggleLight(L){k.setLight(L,{on:!s.lights[L].on})},setAllLights(L){let B=!1;for(const C of Object.keys(s.lights))Na(t.get(C))&&(B=x(C,{on:L})||B);B&&(s.scene=null,h({type:"bulk"}))},setAC(L,B){S(L,B)&&h({type:"ac",id:L})},sceneActive(L){const B=n.scenes.find(C=>C.id===L);return B?.toggle?I(B).some(C=>s.lights[C]?.on):s.scene===L},applyScene(L){const B=n.scenes.find(C=>C.id===L);if(B){if(B.toggle&&k.sceneActive(L)){for(const C of I(B))x(C,{on:!1});for(const C of I(B,"acs"))S(C,{on:!1});s.scene===L&&(s.scene=null),h({type:"bulk"});return}for(const C of Object.keys(s.lights)){if(t.get(C).dumb)continue;const U={...Na(t.get(C))?B.lights["*"]||{}:{},...B.lights[C]||{}};!("color"in U)&&"temp"in U&&(U.color=null),x(C,U)}for(const C of Object.keys(s.acs)){const U={...i.get(C).critical?{}:B.acs["*"]||{},...B.acs[C]||{}};Object.keys(U).length&&S(C,U)}s.scene=L,h({type:"bulk",scene:L})}},share(){s.lights,s.acs,s.scene},adopt(L){let B=!1;for(const[U,N]of Object.entries(L.lights||{}))B=x(U,N,{remote:!0})||B;for(const[U,N]of Object.entries(L.acs||{}))B=S(U,N,{remote:!0})||B;const C=L.scene??null;C!==s.scene&&(s.scene=C,B=!0),B&&h({type:"bulk",remote:!0,adopted:!0,source:L.source||null})},applyRemote(L){let B=!1;for(const[C,U]of Object.entries(L.lights||{}))B=x(C,M(C,U),{remote:!0})||B;for(const[C,U]of Object.entries(L.acs||{}))B=S(C,M(C,U),{remote:!0})||B;for(const[C,U]of Object.entries(L.features||{}))!s.acs[C]||JSON.stringify(r[C])===JSON.stringify(U)||(r[C]=U,B=!0);B&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let L=!1;for(const[B,C]of Object.entries(s.acs)){const U=i.get(B);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const N=Math.min(n.outdoorTemp-2,27),V=C.on&&C.mode!=="fan"?C.target:N,z=C.on?.2:.1,ie=Math.abs(V-C.roomTemp)<=z?V:C.roomTemp+Math.sign(V-C.roomTemp)*z;ie!==C.roomTemp&&(C.roomTemp=Math.round(ie*10)/10,L=!0)}if(L){for(const B of e)B({type:"tick"});c()}},3e3),k}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qc="186",qp=0,Gu=1,Yp=2,Fr=1,Kp=2,Dr=3,ys=0,Jn=1,li=2,Li=0,Or=1,ra=2,Vu=3,Wu=4,Zp=5,Zs=100,Jp=101,jp=102,Qp=103,e0=104,t0=200,n0=201,i0=202,s0=203,Qh=204,ef=205,r0=206,o0=207,a0=208,l0=209,c0=210,u0=211,d0=212,h0=213,f0=214,Vl=0,Wl=1,$l=2,Wr=3,Xl=4,ql=5,Yl=6,Kl=7,tf=0,p0=1,m0=2,Di=0,Yc=1,Kc=2,Zc=3,_a=4,Jc=5,jc=6,Qc=7,nf=300,Ms=301,nr=302,Fa=303,Oa=304,xa=306,oa=1e3,Gi=1001,Zl=1002,Pn=1003,g0=1004,co=1005,_n=1006,ka=1007,gs=1008,ni=1009,sf=1010,rf=1011,$r=1012,eu=1013,Ii=1014,Ci=1015,On=1016,tu=1017,nu=1018,Xr=1020,of=35902,af=35899,lf=1021,cf=1022,vi=1023,$i=1026,vs=1027,uf=1028,iu=1029,bs=1030,su=1031,ru=1033,Ko=33776,Zo=33777,Jo=33778,jo=33779,Jl=35840,jl=35841,Ql=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37488,rc=37489,aa=37490,oc=37491,ac=37808,lc=37809,cc=37810,uc=37811,dc=37812,hc=37813,fc=37814,pc=37815,mc=37816,gc=37817,vc=37818,_c=37819,xc=37820,yc=37821,Mc=36492,bc=36494,Sc=36495,wc=36283,Ec=36284,la=36285,Tc=36286,v0=3200,Ac=0,_0=1,ns="",vn="srgb",ca="srgb-linear",ua="linear",$t="srgb",Ba=7680,x0=519,y0=512,M0=513,b0=514,ou=515,S0=516,w0=517,au=518,E0=519,df=35044,$u=35048,Xu="300 es",Ri=2e3,qr=2001;function T0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A0(){const n=da("canvas");return n.style.display="block",n}const qu={};function ha(...n){const e="THREE."+n.shift();console.log(e,...n)}function hf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function vt(...n){n=hf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ot(...n){n=hf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){const e=n.join(" ");e in qu||(qu[e]=!0,vt(...n))}function C0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const R0={[Vl]:Wl,[$l]:Yl,[Xl]:Kl,[Wr]:ql,[Wl]:Vl,[Yl]:$l,[Kl]:Xl,[ql]:Wr};class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yu=1234567;const kr=Math.PI/180,ir=180/Math.PI;function Vi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function lu(n,e){return(n%e+e)%e}function P0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function L0(n,e,t){return n!==e?(t-n)/(e-n):0}function Br(n,e,t){return(1-t)*n+t*e}function D0(n,e,t,i){return Br(n,e,1-Math.exp(-t*i))}function I0(n,e=1){return e-Math.abs(lu(n,e*2)-e)}function U0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function N0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function F0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function O0(n,e){return n+Math.random()*(e-n)}function k0(n){return n*(.5-Math.random())}function B0(n){n!==void 0&&(Yu=n);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z0(n){return n*kr}function H0(n){return n*ir}function G0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function V0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function W0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $0(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),u=r((e+i)/2),l=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*l,c*h,c*d,a*u);break;case"YZY":n.set(c*d,a*l,c*h,a*u);break;case"ZXZ":n.set(c*h,c*d,a*l,a*u);break;case"XZX":n.set(a*l,c*g,c*f,a*u);break;case"YXY":n.set(c*f,a*l,c*g,a*u);break;case"ZYZ":n.set(c*g,c*f,a*l,a*u);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Xi={DEG2RAD:kr,RAD2DEG:ir,generateUUID:Vi,clamp:wt,euclideanModulo:lu,mapLinear:P0,inverseLerp:L0,lerp:Br,damp:D0,pingpong:I0,smoothstep:U0,smootherstep:N0,randInt:F0,randFloat:O0,randFloatSpread:k0,seededRandom:B0,degToRad:z0,radToDeg:H0,isPowerOfTwo:G0,ceilPowerOfTwo:V0,floorPowerOfTwo:W0,setQuaternionFromProperEuler:$0,normalize:Yt,denormalize:gi};class tt{static{tt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ar{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],u=i[s+1],l=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||c!==d||u!==f||l!==g){let m=c*d+u*f+l*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){const b=Math.acos(m),P=Math.sin(b);p=Math.sin(p*b)/P,a=Math.sin(a*b)/P,c=c*p+d*a,u=u*p+f*a,l=l*p+g*a,h=h*p+_*a}else{c=c*p+d*a,u=u*p+f*a,l=l*p+g*a,h=h*p+_*a;const b=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=b,u*=b,l*=b,h*=b}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],u=i[s+2],l=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+l*h+c*f-u*d,e[t+1]=c*g+l*d+u*h-a*f,e[t+2]=u*g+l*f+a*d-c*h,e[t+3]=l*g-a*h-c*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),l=a(s/2),h=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*l*h+u*f*g,this._y=u*f*h-d*l*g,this._z=u*l*g+d*f*h,this._w=u*l*h-d*f*g;break;case"YXZ":this._x=d*l*h+u*f*g,this._y=u*f*h-d*l*g,this._z=u*l*g-d*f*h,this._w=u*l*h+d*f*g;break;case"ZXY":this._x=d*l*h-u*f*g,this._y=u*f*h+d*l*g,this._z=u*l*g+d*f*h,this._w=u*l*h-d*f*g;break;case"ZYX":this._x=d*l*h-u*f*g,this._y=u*f*h+d*l*g,this._z=u*l*g-d*f*h,this._w=u*l*h+d*f*g;break;case"YZX":this._x=d*l*h+u*f*g,this._y=u*f*h+d*l*g,this._z=u*l*g-d*f*h,this._w=u*l*h-d*f*g;break;case"XZY":this._x=d*l*h-u*f*g,this._y=u*f*h-d*l*g,this._z=u*l*g+d*f*h,this._w=u*l*h+d*f*g;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],l=t[6],h=t[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,l=t._w;return this._x=i*l+o*a+s*u-r*c,this._y=s*l+o*c+r*a-i*u,this._z=r*l+o*u+i*c-s*a,this._w=o*l-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${static{$.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*i),l=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*u+o*h-a*l,this.y=i+c*l+a*u-r*h,this.z=s+c*h+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new $,Ku=new ar;class Mt{static{Mt.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u)}set(e,t,i,s,r,o,a,c,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],l=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],P=s[4],M=s[7],R=s[2],w=s[5],O=s[8];return r[0]=o*_+a*b+c*R,r[3]=o*m+a*P+c*w,r[6]=o*p+a*M+c*O,r[1]=u*_+l*b+h*R,r[4]=u*m+l*P+h*w,r[7]=u*p+l*M+h*O,r[2]=d*_+f*b+g*R,r[5]=d*m+f*P+g*w,r[8]=d*p+f*M+g*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-i*r*l+i*a*c+s*r*u-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8],h=l*o-a*u,d=a*c-l*r,f=u*r-o*c,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*u-l*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-u*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new Mt,Zu=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){const n={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ca]:{primaries:e,whitePoint:i,transfer:ua,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const Dt=X0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Cs;class q0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=da("canvas")),Cs.width=e.width,Cs.height=e.height;const s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Y0=0;class cu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?q0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let K0=0;const Va=new $;class Ln extends ws{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,i=Gi,s=Gi,r=_n,o=gs,a=vi,c=ni,u=Ln.DEFAULT_ANISOTROPY,l=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Vi(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oa:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oa:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=nf;Ln.DEFAULT_ANISOTROPY=1;class Jt{static{Jt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,u=c[0],l=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(u+1)/2,M=(f+1)/2,R=(p+1)/2,w=(l+d)/4,O=(h+_)/4,y=(g+m)/4;return P>M&&P>R?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=w/i,r=O/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=O/r,s=y/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-l)*(d-l));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(d-l)/b,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Z0 extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Ln(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Z0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ff extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J0 extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class en{static{en.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,u,l,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u,l,h,d,f,g,_,m)}set(e,t,i,s,r,o,a,c,u,l,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=u,p[6]=l,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*l,f=o*h,g=a*l,_=a*h;t[0]=c*l,t[4]=-c*h,t[8]=u,t[1]=f+g*u,t[5]=d-_*u,t[9]=-a*c,t[2]=_-d*u,t[6]=g+f*u,t[10]=o*c}else if(e.order==="YXZ"){const d=c*l,f=c*h,g=u*l,_=u*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*u,t[1]=o*h,t[5]=o*l,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*l,f=c*h,g=u*l,_=u*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*l,t[9]=_-d*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*l,f=o*h,g=a*l,_=a*h;t[0]=c*l,t[4]=g*u-f,t[8]=d*u+_,t[1]=c*h,t[5]=_*u+d,t[9]=f*u-g,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*u,g=a*c,_=a*u;t[0]=c*l,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,f=o*u,g=a*c,_=a*u;t[0]=c*l,t[4]=-h,t[8]=u*l,t[1]=d*h+_,t[5]=o*l,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*l,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,Q0)}lookAt(e,t,i){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ki.crossVectors(i,Qn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ki.crossVectors(i,Qn)),Ki.normalize(),uo.crossVectors(Qn,Ki),s[0]=Ki.x,s[4]=uo.x,s[8]=Qn.x,s[1]=Ki.y,s[5]=uo.y,s[9]=Qn.y,s[2]=Ki.z,s[6]=uo.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],l=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],P=i[7],M=i[11],R=i[15],w=s[0],O=s[4],y=s[8],v=s[12],x=s[1],S=s[5],I=s[9],F=s[13],k=s[2],L=s[6],B=s[10],C=s[14],U=s[3],N=s[7],V=s[11],z=s[15];return r[0]=o*w+a*x+c*k+u*U,r[4]=o*O+a*S+c*L+u*N,r[8]=o*y+a*I+c*B+u*V,r[12]=o*v+a*F+c*C+u*z,r[1]=l*w+h*x+d*k+f*U,r[5]=l*O+h*S+d*L+f*N,r[9]=l*y+h*I+d*B+f*V,r[13]=l*v+h*F+d*C+f*z,r[2]=g*w+_*x+m*k+p*U,r[6]=g*O+_*S+m*L+p*N,r[10]=g*y+_*I+m*B+p*V,r[14]=g*v+_*F+m*C+p*z,r[3]=b*w+P*x+M*k+R*U,r[7]=b*O+P*S+M*L+R*N,r[11]=b*y+P*I+M*B+R*V,r[15]=b*v+P*F+M*C+R*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],l=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],b=c*f-u*d,P=a*f-u*h,M=a*d-c*h,R=o*f-u*l,w=o*d-c*l,O=o*h-a*l;return t*(_*b-m*P+p*M)-i*(g*b-m*R+p*w)+s*(g*P-_*R+p*O)-r*(g*M-_*w+m*O)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],u=e[6],l=e[10];return t*(o*l-a*u)-i*(r*l-a*c)+s*(r*u-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=t*a-i*o,P=t*c-s*o,M=t*u-r*o,R=i*c-s*a,w=i*u-r*a,O=s*u-r*c,y=l*_-h*g,v=l*m-d*g,x=l*p-f*g,S=h*m-d*_,I=h*p-f*_,F=d*p-f*m,k=b*F-P*I+M*S+R*x-w*v+O*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/k;return e[0]=(a*F-c*I+u*S)*L,e[1]=(s*I-i*F-r*S)*L,e[2]=(_*O-m*w+p*R)*L,e[3]=(d*w-h*O-f*R)*L,e[4]=(c*x-o*F-u*v)*L,e[5]=(t*F-s*x+r*v)*L,e[6]=(m*M-g*O-p*P)*L,e[7]=(l*O-d*M+f*P)*L,e[8]=(o*I-a*x+u*y)*L,e[9]=(i*x-t*I-r*y)*L,e[10]=(g*w-_*M+p*b)*L,e[11]=(h*M-l*w-f*b)*L,e[12]=(a*v-o*S-c*y)*L,e[13]=(t*S-i*v+s*y)*L,e[14]=(_*P-g*R-m*b)*L,e[15]=(l*R-h*P+d*b)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,u=r*o,l=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,l*a+i,l*c-s*o,0,u*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,l=o+o,h=a+a,d=r*u,f=r*l,g=r*h,_=o*l,m=o*h,p=a*h,b=c*u,P=c*l,M=c*h,R=i.x,w=i.y,O=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+M)*R,s[2]=(g-P)*R,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+P)*O,s[9]=(m-b)*O,s[10]=(1-(d+_))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length();const a=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);const u=1/o,l=1/a,h=1/c;return hi.elements[0]*=u,hi.elements[1]*=u,hi.elements[2]*=u,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Ri,c=!1){const u=this.elements,l=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ri)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===qr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ri,c=!1){const u=this.elements,l=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ri)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===qr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Rs=new $,hi=new en,j0=new $(0,0,0),Q0=new $(1,1,1),Ki=new $,uo=new $,Qn=new $,ju=new en,Qu=new ar;class ss{constructor(e=0,t=0,i=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],l=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";let uu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0;const ed=new $,Ps=new ar,Ni=new en,ho=new $,fr=new $,tm=new $,nm=new ar,td=new $(1,0,0),nd=new $(0,1,0),id=new $(0,0,1),sd={type:"added"},im={type:"removed"},Ls={type:"childadded",child:null},Wa={type:"childremoved",child:null};class yn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new $,t=new ss,i=new ar,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Mt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ho.copy(e):ho.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(fr,ho,this.up):Ni.lookAt(ho,fr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const h=c[u];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),u=o(e.textures),l=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const u in a){const l=a[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new $(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class kt extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sm={type:"move"};class $a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(u,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=l.position.distanceTo(h.position),f=.02,g=.005;u.inputState.pinching&&d>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Xa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=lu(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xa(o,r,e+1/3),this.g=Xa(o,r,e),this.b=Xa(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=pf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Dt.workingToColorSpace(Un.copy(this),e),Math.round(wt(Un.r*255,0,255))*65536+Math.round(wt(Un.g*255,0,255))*256+Math.round(wt(Un.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,u;const l=(a+o)/2;if(a===o)c=0,u=0;else{const h=o-a;switch(u=l<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=vn){Dt.workingToColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,s=Un.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(fo);const i=Br(Zi.h,fo.h,t),s=Br(Zi.s,fo.s,t),r=Br(Zi.l,fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Je;Je.NAMES=pf;class rm extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fi=new $,Fi=new $,qa=new $,Oi=new $,Ds=new $,Is=new $,rd=new $,Ya=new $,Ka=new $,Za=new $,Ja=new Jt,ja=new Jt,Qa=new Jt;class ci{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Fi.subVectors(i,t),qa.subVectors(e,t);const o=fi.dot(fi),a=fi.dot(Fi),c=fi.dot(qa),u=Fi.dot(Fi),l=Fi.dot(qa),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(u*c-a*l)*d,g=(o*l-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ja.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ja.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,i),Qa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ja,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Qa,r.z),o}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Fi.subVectors(e,t),fi.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),fi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ci.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ds.subVectors(s,i),Is.subVectors(r,i),Ya.subVectors(e,i);const c=Ds.dot(Ya),u=Is.dot(Ya);if(c<=0&&u<=0)return t.copy(i);Ka.subVectors(e,s);const l=Ds.dot(Ka),h=Is.dot(Ka);if(l>=0&&h<=l)return t.copy(s);const d=c*h-l*u;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(i).addScaledVector(Ds,o);Za.subVectors(e,r);const f=Ds.dot(Za),g=Is.dot(Za);if(g>=0&&f<=g)return t.copy(r);const _=f*u-c*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Is,a);const m=l*g-f*h;if(m<=0&&h-l>=0&&f-g>=0)return rd.subVectors(r,s),a=(h-l)/(h-l+(f-g)),t.copy(s).addScaledVector(rd,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Ds,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _i{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),mo.subVectors(this.max,pr),Us.subVectors(e.a,pr),Ns.subVectors(e.b,pr),Fs.subVectors(e.c,pr),Ji.subVectors(Ns,Us),ji.subVectors(Fs,Ns),os.subVectors(Us,Fs);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-os.z,os.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,os.z,0,-os.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-os.y,os.x,0];return!el(t,Us,Ns,Fs,mo)||(t=[1,0,0,0,1,0,0,0,1],!el(t,Us,Ns,Fs,mo))?!1:(go.crossVectors(Ji,ji),t=[go.x,go.y,go.z],el(t,Us,Ns,Fs,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new $,new $,new $,new $,new $,new $,new $,new $],pi=new $,po=new _i,Us=new $,Ns=new $,Fs=new $,Ji=new $,ji=new $,os=new $,pr=new $,mo=new $,go=new $,as=new $;function el(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=e.dot(as),u=t.dot(as),l=i.dot(as);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}const mn=new $,vo=new tt;let om=0;class Zn extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=df,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class mf extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class gf extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const am=new _i,mr=new $,tl=new $;class Jr{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(tl)),this.expandByPoint(mr.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lm=0;const oi=new en,nl=new yn,Os=new $,ei=new _i,gr=new _i,Sn=new $;class dn extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(T0(e)?gf:mf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ei.min,gr.min),ei.expandByPoint(Sn),Sn.addVectors(ei.max,gr.max),ei.expandByPoint(Sn)):(ei.expandByPoint(gr.min),ei.expandByPoint(gr.max))}ei.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Sn.fromBufferAttribute(a,u),c&&(Os.fromBufferAttribute(e,u),Sn.add(Os)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new $,c[y]=new $;const u=new $,l=new $,h=new $,d=new tt,f=new tt,g=new tt,_=new $,m=new $;function p(y,v,x){u.fromBufferAttribute(i,y),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,x),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,x),l.sub(u),h.sub(u),f.sub(d),g.sub(d);const S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(S),m.copy(h).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(S),a[y].add(_),a[v].add(_),a[x].add(_),c[y].add(m),c[v].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let y=0,v=b.length;y<v;++y){const x=b[y],S=x.start,I=x.count;for(let F=S,k=S+I;F<k;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const P=new $,M=new $,R=new $,w=new $;function O(y){R.fromBufferAttribute(s,y),w.copy(R);const v=a[y];P.copy(v),P.sub(R.multiplyScalar(R.dot(v))).normalize(),M.crossVectors(w,v);const S=M.dot(c[y])<0?-1:1;o.setXYZW(y,P.x,P.y,P.z,S)}for(let y=0,v=b.length;y<v;++y){const x=b[y],S=x.start,I=x.count;for(let F=S,k=S+I;F<k;F+=3)O(e.getX(F+0)),O(e.getX(F+1)),O(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new $,r=new $,o=new $,a=new $,c=new $,u=new $,l=new $,h=new $;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,m),a.add(l),c.add(l),u.add(l),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,c){const u=a.array,l=a.itemSize,h=a.normalized,d=new u.constructor(c.length*l);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*l;for(let p=0;p<l;p++)d[g++]=u[f++]}return new Zn(d,l,h)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],u=e(c,i);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const c=[],u=r[a];for(let l=0,h=u.length;l<h;l++){const d=u[l],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],h=r[u];for(let d=0,f=h.length;d<f;d++)l.push(h[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=df,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const zn=new $;class Pi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const il=new $,cm=new $,um=new Mt;class ts{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=il.subVectors(i,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||um.getNormalMatrix(e),s=this.coplanarPoint(il).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let dm=0;class lr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Or,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=ef,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ts().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yr extends lr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const vr=new $,Bs=new $,zs=new $,Hs=new tt,_r=new tt,_f=new en,_o=new $,xr=new $,xo=new $,od=new tt,sl=new tt,ad=new tt;class fa extends yn{constructor(e=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new dn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vf(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Pi(i,3,0,!1)),ks.setAttribute("uv",new Pi(i,2,3,!1))}this.geometry=ks,this.material=e,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),_f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;yo(_o.set(-.5,-.5,0),zs,o,Bs,s,r),yo(xr.set(.5,-.5,0),zs,o,Bs,s,r),yo(xo.set(.5,.5,0),zs,o,Bs,s,r),od.set(0,0),sl.set(1,0),ad.set(1,1);let a=e.ray.intersectTriangle(_o,xr,xo,!1,vr);if(a===null&&(yo(xr.set(-.5,.5,0),zs,o,Bs,s,r),sl.set(0,1),a=e.ray.intersectTriangle(_o,xo,xr,!1,vr),a===null))return;const c=e.ray.origin.distanceTo(vr);c<e.near||c>e.far||t.push({distance:c,point:vr.clone(),uv:ci.getInterpolation(vr,_o,xr,xo,od,sl,ad,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function yo(n,e,t,i,s,r){Hs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Hs.x-s*Hs.y,_r.y=s*Hs.x+r*Hs.y):_r.copy(Hs),n.copy(e),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(_f)}const Bi=new $,rl=new $,Mo=new $,bo=new $;class xf{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rl.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),bo.copy(this.origin).sub(rl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=bo.dot(this.direction),c=-bo.dot(Mo),u=bo.lengthSq(),l=Math.abs(1-o*o);let h,d,f,g;if(l>0)if(h=o*c-a,d=o*a-c,g=r*l,h>=0)if(d>=-g)if(d<=g){const _=1/l;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rl).addScaledVector(Mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,p=i.x-o.x,b=i.y-o.y,P=i.z-o.z,M=Math.abs(c),R=Math.abs(u),w=Math.abs(l);let O,y,v,x,S,I,F,k,L,B,C,U;if(M>=R&&M>=w?(v=c,I=h,L=g,U=p,c>=0?(O=u,y=l,x=d,S=f,F=_,k=m,B=b,C=P):(O=l,y=u,x=f,S=d,F=m,k=_,B=P,C=b)):R>=w?(v=u,I=d,L=_,U=b,u>=0?(O=l,y=c,x=f,S=h,F=m,k=g,B=P,C=p):(O=c,y=l,x=h,S=f,F=g,k=m,B=p,C=P)):(v=l,I=f,L=m,U=P,l>=0?(O=c,y=u,x=h,S=d,F=g,k=_,B=p,C=b):(O=u,y=c,x=d,S=h,F=_,k=g,B=b,C=p)),v===0)return null;const N=O/v,V=y/v,z=1/v,ie=x-N*I,re=S-V*I,Le=F-N*L,De=k-V*L,$e=B-N*U,q=C-V*U,J=$e*De-q*Le,Se=ie*q-re*$e,Ke=Le*re-De*ie;if(s){if(J<0||Se<0||Ke<0)return null}else if((J<0||Se<0||Ke<0)&&(J>0||Se>0||Ke>0))return null;const Ne=J+Se+Ke;if(Ne===0)return null;const _t=z*(J*I+Se*L+Ke*U);return(Ne>0?_t<0:_t>0)?null:this.at(_t/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ui extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ld=new en,ls=new xf,So=new Jr,cd=new $,wo=new $,Eo=new $,To=new $,ol=new $,Ao=new $,ud=new $,Co=new $;class dt extends yn{constructor(e=new dn,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const l=a[c],h=r[c];l!==0&&(ol.fromBufferAttribute(h,e),o?Ao.addScaledVector(ol,l):Ao.addScaledVector(ol.sub(t),l))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(So.containsPoint(ls.origin)===!1&&(ls.intersectSphere(So,cd)===null||ls.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),ls.copy(e.ray).applyMatrix4(ld),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),P=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,R=P;M<R;M+=3){const w=a.getX(M),O=a.getX(M+1),y=a.getX(M+2);s=Ro(this,p,e,i,u,l,h,w,O,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),P=a.getX(m+1),M=a.getX(m+2);s=Ro(this,o,e,i,u,l,h,b,P,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),P=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,R=P;M<R;M+=3){const w=M,O=M+1,y=M+2;s=Ro(this,p,e,i,u,l,h,w,O,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,P=m+1,M=m+2;s=Ro(this,o,e,i,u,l,h,b,P,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function hm(n,e,t,i,s,r,o,a){let c;if(e.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;Co.copy(a),Co.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Co);return u<t.near||u>t.far?null:{distance:u,point:Co.clone(),object:n}}function Ro(n,e,t,i,s,r,o,a,c,u){n.getVertexPosition(a,wo),n.getVertexPosition(c,Eo),n.getVertexPosition(u,To);const l=hm(n,e,t,i,wo,Eo,To,ud);if(l){const h=new $;ci.getBarycoord(ud,wo,Eo,To,h),s&&(l.uv=ci.getInterpolatedAttribute(s,a,c,u,h,new tt)),r&&(l.uv1=ci.getInterpolatedAttribute(r,a,c,u,h,new tt)),o&&(l.normal=ci.getInterpolatedAttribute(o,a,c,u,h,new $),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:c,c:u,normal:new $,materialIndex:0};ci.getNormal(wo,Eo,To,d.normal),l.face=d,l.barycoord=h}return l}class fm extends Ln{constructor(e=null,t=1,i=1,s,r,o,a,c,u=Pn,l=Pn,h,d){super(null,o,a,c,u,l,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cs=new Jr,pm=new tt(.5,.5),Po=new $;class du{constructor(e=new ts,t=new ts,i=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],u=r[3],l=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],P=r[13],M=r[14],R=r[15];if(s[0].setComponents(u-o,f-l,p-g,R-b).normalize(),s[1].setComponents(u+o,f+l,p+g,R+b).normalize(),s[2].setComponents(u+a,f+h,p+_,R+P).normalize(),s[3].setComponents(u-a,f-h,p-_,R-P).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(u-c,f-d,p-m,R-M).normalize();else if(s[4].setComponents(u-c,f-d,p-m,R-M).normalize(),t===Ri)s[5].setComponents(u+c,f+d,p+m,R+M).normalize();else if(t===qr)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);const t=pm.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mm extends Ln{constructor(e,t,i,s,r=_n,o=_n,a,c,u){super(e,t,i,s,r,o,a,c,u),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const l=this;function h(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class yf extends Ln{constructor(e=[],t=Ms,i,s,r,o,a,c,u,l){super(e,t,i,s,r,o,a,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Es extends Ln{constructor(e,t,i,s,r,o,a,c,u){super(e,t,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kr extends Ln{constructor(e,t,i=Ii,s,r,o,a=Pn,c=Pn,u,l=$i,h=1){if(l!==$i&&l!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class gm extends Kr{constructor(e,t=Ii,i=Ms,s,r,o=Pn,a=Pn,c,u=$i){const l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,i,s,r,o,a,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Mf extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],l=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(h,2));function g(_,m,p,b,P,M,R,w,O,y,v){const x=M/O,S=R/y,I=M/2,F=R/2,k=w/2,L=O+1,B=y+1;let C=0,U=0;const N=new $;for(let V=0;V<B;V++){const z=V*S-F;for(let ie=0;ie<L;ie++){const re=ie*x-I;N[_]=re*b,N[m]=z*P,N[p]=k,u.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[p]=w>0?1:-1,l.push(N.x,N.y,N.z),h.push(ie/O),h.push(1-V/y),C+=1}}for(let V=0;V<y;V++)for(let z=0;z<O;z++){const ie=d+z+L*V,re=d+z+L*(V+1),Le=d+(z+1)+L*(V+1),De=d+(z+1)+L*V;c.push(ie,re,De),c.push(re,Le,De),U+=6}a.addGroup(f,U,v),f+=U,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hu extends dn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],u=[],l=t/2,h=Math.PI/2*e,d=t,f=2*h+d,g=i*2+r,_=s+1,m=new $,p=new $;for(let b=0;b<=g;b++){let P=0,M=0,R=0,w=0;if(b<=i){const v=b/i,x=v*Math.PI/2;M=-l-e*Math.cos(x),R=e*Math.sin(x),w=-e*Math.cos(x),P=v*h}else if(b<=i+r){const v=(b-i)/r;M=-l+v*t,R=e,w=0,P=h+v*d}else{const v=(b-i-r)/i,x=v*Math.PI/2;M=l+e*Math.sin(x),R=e*Math.cos(x),w=e*Math.sin(x),P=h+d+v*h}const O=Math.max(0,Math.min(1,P/f));let y=0;b===0?y=.5/s:b===g&&(y=-.5/s);for(let v=0;v<=s;v++){const x=v/s,S=x*Math.PI*2,I=Math.sin(S),F=Math.cos(S);p.x=-R*F,p.y=M,p.z=R*I,a.push(p.x,p.y,p.z),m.set(-R*F,w,R*I),m.normalize(),c.push(m.x,m.y,m.z),u.push(x+y,O)}if(b>0){const v=(b-1)*_;for(let x=0;x<s;x++){const S=v+x,I=v+x+1,F=b*_+x,k=b*_+x+1;o.push(S,I,F),o.push(I,k,F)}}}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class fu extends dn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],u=new $,l=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,c.push(l.x,l.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xn extends dn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;b(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(l),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function b(){const M=new $,R=new $;let w=0;const O=(t-e)/i;for(let y=0;y<=r;y++){const v=[],x=y/r,S=x*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,k=F*c+a,L=Math.sin(k),B=Math.cos(k);R.x=S*L,R.y=-x*i+m,R.z=S*B,h.push(R.x,R.y,R.z),M.set(L,O,B).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-x),v.push(g++)}_.push(v)}for(let y=0;y<s;y++)for(let v=0;v<r;v++){const x=_[v][y],S=_[v+1][y],I=_[v+1][y+1],F=_[v][y+1];(e>0||v!==0)&&(l.push(x,S,F),w+=3),(t>0||v!==r-1)&&(l.push(S,I,F),w+=3)}u.addGroup(p,w,0),p+=w}function P(M){const R=g,w=new tt,O=new $;let y=0;const v=M===!0?e:t,x=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const S=g;for(let I=0;I<=s;I++){const k=I/s*c+a,L=Math.cos(k),B=Math.sin(k);O.x=v*B,O.y=m*x,O.z=v*L,h.push(O.x,O.y,O.z),d.push(0,x,0),w.x=L*.5+.5,w.y=B*.5*x+.5,f.push(w.x,w.y),g++}for(let I=0;I<s;I++){const F=R+I,k=S+I;M===!0?l.push(k,k+1,F):l.push(k+1,k,F),y+=3}u.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ya extends dn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),u(i),l(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const P=new $,M=new $,R=new $;for(let w=0;w<t.length;w+=3)f(t[w+0],P),f(t[w+1],M),f(t[w+2],R),c(P,M,R,b)}function c(b,P,M,R){const w=R+1,O=[];for(let y=0;y<=w;y++){O[y]=[];const v=b.clone().lerp(M,y/w),x=P.clone().lerp(M,y/w),S=w-y;for(let I=0;I<=S;I++)I===0&&y===w?O[y][I]=v:O[y][I]=v.clone().lerp(x,I/S)}for(let y=0;y<w;y++)for(let v=0;v<2*(w-y)-1;v++){const x=Math.floor(v/2);v%2===0?(d(O[y][x+1]),d(O[y+1][x]),d(O[y][x])):(d(O[y][x+1]),d(O[y+1][x+1]),d(O[y+1][x]))}}function u(b){const P=new $;for(let M=0;M<r.length;M+=3)P.x=r[M+0],P.y=r[M+1],P.z=r[M+2],P.normalize().multiplyScalar(b),r[M+0]=P.x,r[M+1]=P.y,r[M+2]=P.z}function l(){const b=new $;for(let P=0;P<r.length;P+=3){b.x=r[P+0],b.y=r[P+1],b.z=r[P+2];const M=m(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;o.push(M,1-R)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){const P=o[b+0],M=o[b+2],R=o[b+4],w=Math.max(P,M,R),O=Math.min(P,M,R);w>.9&&O<.1&&(P<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,P){const M=b*3;P.x=e[M+0],P.y=e[M+1],P.z=e[M+2]}function g(){const b=new $,P=new $,M=new $,R=new $,w=new tt,O=new tt,y=new tt;for(let v=0,x=0;v<r.length;v+=9,x+=6){b.set(r[v+0],r[v+1],r[v+2]),P.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[x+0],o[x+1]),O.set(o[x+2],o[x+3]),y.set(o[x+4],o[x+5]),R.copy(b).add(P).add(M).divideScalar(3);const S=m(R);_(w,x+0,b,S),_(O,x+2,P,S),_(y,x+4,M,S)}}function _(b,P,M,R){R<0&&b.x===1&&(o[P]=b.x-1),M.x===0&&M.z===0&&(o[P]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.vertices,e.indices,e.radius,e.detail)}}class pu extends ya{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pu(e.radius,e.detail)}}class mu extends ya{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mu(e.radius,e.detail)}}class Ui extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),u=a+1,l=c+1,h=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<l;p++){const b=p*d-o;for(let P=0;P<u;P++){const M=P*h-r;g.push(M,-b,0),_.push(0,0,1),m.push(P/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const P=b+u*p,M=b+u*(p+1),R=b+1+u*(p+1),w=b+1+u*p;f.push(P,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class gu extends dn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],u=[],l=[];let h=e;const d=(t-e)/s,f=new $,g=new tt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),u.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,l.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,P=b,M=b+i+1,R=b+i+2,w=b+1;a.push(P,M,w),a.push(M,R,w)}}this.setIndex(a),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class is extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let u=0;const l=[],h=new $,d=new $,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],P=p/i,M=o+P*a,R=e*Math.cos(M),w=Math.sqrt(e*e-R*R);let O=0;p===0&&o===0?O=.5/t:p===i&&c===Math.PI&&(O=-.5/t);for(let y=0;y<=t;y++){const v=y/t,x=s+v*r;h.x=-w*Math.cos(x),h.y=R,h.z=w*Math.sin(x),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(v+O,1-P),b.push(u++)}l.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){const P=l[p][b+1],M=l[p][b],R=l[p+1][b],w=l[p+1][b+1];(p!==0||o>0)&&f.push(P,M,w),(p!==i-1||c<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mi extends dn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],l=[],h=[],d=new $,f=new $,g=new $;for(let _=0;_<=i;_++){const m=o+_/i*a;for(let p=0;p<=s;p++){const b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),u.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),g.subVectors(f,d).normalize(),l.push(g.x,g.y,g.z),h.push(p/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){const p=(s+1)*_+m-1,b=(s+1)*(_-1)+m-1,P=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(p,b,M),c.push(b,P,M)}this.setIndex(c),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class vm extends dn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new $,r=new $;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,l=c.length;u<l;++u){const h=c[u],d=h.start,f=h.count;for(let g=d,_=d+f;g<_;g+=3)for(let m=0;m<3;m++){const p=a.getX(g+m),b=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,b),dd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let u=0;u<3;u++){const l=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(o,l),r.fromBufferAttribute(o,h),dd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Nt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function dd(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function sr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(hd(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(hd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=sr(n[t]);for(const s in i)e[s]=i[s]}return e}function hd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _m(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Ss={clone:sr,merge:Gn};var xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new en().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Sf extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xi extends lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mm extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bm extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ma extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sm extends Ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const al=new en,fd=new $,pd=new $;class vu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new du,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lo=new $,Do=new ar,Mi=new $;let wf=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,Do,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lo,Do,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Qi=new $,md=new tt,gd=new tt;class Yn extends wf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class wm extends vu{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ef extends Ma{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Em extends vu{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class ba extends Ma{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Em}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sa extends wf{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tm extends vu{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vd extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Am extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Gs=-90,Vs=1;class Cm extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yn(Gs,Vs,e,t);s.layers=this.layers,this.add(s);const r=new Yn(Gs,Vs,e,t);r.layers=this.layers,this.add(r);const o=new Yn(Gs,Vs,e,t);o.layers=this.layers,this.add(o);const a=new Yn(Gs,Vs,e,t);a.layers=this.layers,this.add(a);const c=new Yn(Gs,Vs,e,t);c.layers=this.layers,this.add(c);const u=new Yn(Gs,Vs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const u of t)this.remove(u);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,u,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Rm extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Pm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Lm(){this._document.hidden===!1&&this.reset()}class Cc extends vf{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const _d=new en;class Dm{constructor(e,t,i=0,s=1/0){this.ray=new xf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new uu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(e,t=!0,i=[]){return Rc(e,this,i,t),i.sort(xd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Rc(e[s],this,i,t);return i.sort(xd),i}}function xd(n,e){return n.distance-e.distance}function Rc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Rc(r[o],e,t,!0)}}class Tf{static{Tf.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}}const yd=new $,Io=new $,Ws=new $,$s=new $,ll=new $,Im=new $,Um=new $;class Nm{constructor(e=new $,t=new $){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){yd.subVectors(e,this.start),Io.subVectors(this.end,this.start);const i=Io.dot(Io);if(i===0)return 0;let r=Io.dot(yd)/i;return t&&(r=wt(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Im,i=Um){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,u=this.end,l=e.end;Ws.subVectors(u,a),$s.subVectors(l,c),ll.subVectors(a,c);const h=Ws.dot(Ws),d=$s.dot($s),f=$s.dot(ll);if(h<=s&&d<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(h<=s)r=0,o=f/d,o=wt(o,0,1);else{const g=Ws.dot(ll);if(d<=s)o=0,r=wt(-g/h,0,1);else{const _=Ws.dot($s),m=h*d-_*_;m!==0?r=wt((_*f-g*d)/m,0,1):r=0,o=(_*r+f)/d,o<0?(o=0,r=wt(-g/h,0,1)):o>1&&(o=1,r=wt((_-g)/h,0,1))}}return t.copy(a).addScaledVector(Ws,r),i.copy(c).addScaledVector($s,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Md(n,e,t,i){const s=Fm(i);switch(t){case lf:return n*e;case uf:return n*e/s.components*s.byteLength;case iu:return n*e/s.components*s.byteLength;case bs:return n*e*2/s.components*s.byteLength;case su:return n*e*2/s.components*s.byteLength;case cf:return n*e*3/s.components*s.byteLength;case vi:return n*e*4/s.components*s.byteLength;case ru:return n*e*4/s.components*s.byteLength;case Ko:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:case ec:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case Ql:return Math.max(n,8)*Math.max(e,8)/2;case tc:case nc:case sc:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ic:case aa:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mc:case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wc:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*8;case la:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fm(n){switch(n){case ni:case sf:return{byteLength:1,components:1};case $r:case rf:case On:return{byteLength:2,components:1};case tu:case nu:return{byteLength:2,components:4};case Ii:case eu:case Ci:return{byteLength:4,components:1};case of:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Af(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Om(n){const e=new WeakMap;function t(a,c){const u=a.array,l=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,l),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,u){const l=c.array,h=c.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,l);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(u,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,d_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:km,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:Hm,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:$m,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:Km,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:og,common:ag,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:ug,displacementmap_vertex:dg,emissivemap_fragment:hg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:vg,envmap_pars_fragment:_g,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Pg,envmap_vertex:yg,fog_vertex:Mg,fog_pars_vertex:bg,fog_fragment:Sg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Ug,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:kg,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:$g,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:ev,morphtarget_vertex:tv,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:ov,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:hv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:vv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:Mv,shadowmap_vertex:bv,shadowmask_pars_fragment:Sv,skinbase_vertex:wv,skinning_pars_vertex:Ev,skinning_vertex:Tv,skinnormal_vertex:Av,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Lv,transmission_fragment:Dv,transmission_pars_fragment:Iv,uv_pars_fragment:Uv,uv_pars_vertex:Nv,uv_vertex:Fv,worldpos_vertex:Ov,background_vert:kv,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:Hv,cube_vert:Gv,cube_frag:Vv,depth_vert:Wv,depth_frag:$v,distance_vert:Xv,distance_frag:qv,equirect_vert:Yv,equirect_frag:Kv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:jv,meshbasic_frag:Qv,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:u_,meshtoon_frag:d_,points_vert:h_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:v_},He={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new $},probesMax:{value:new $},probesResolution:{value:new $}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Kn={basic:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Gn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Gn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Je(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Gn([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Gn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Gn([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Gn([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Gn([He.common,He.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Gn([He.lights,He.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Kn.physical={uniforms:Gn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Uo={r:0,b:0,g:0},__=new en,Cf=new Mt;Cf.set(-1,0,0,0,1,0,0,0,1);function x_(n,e,t,i,s,r){const o=new Je(0);let a=s===!0?0:1,c,u,l=null,h=0,d=null;function f(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){const M=b.backgroundBlurriness>0;P=e.get(P,M)}return P}function g(b){let P=!1;const M=f(b);M===null?m(o,a):M&&M.isColor&&(m(M,1),P=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,P){const M=f(P);M&&(M.isCubeTexture||M.mapping===xa)?(u===void 0&&(u=new dt(new $n(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:sr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Cf),u.material.toneMapped=Dt.getTransfer(M.colorSpace)!==$t,(l!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,l=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new dt(new Ui(2,2),new xn({name:"BackgroundMaterial",uniforms:sr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(M.colorSpace)!==$t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,l=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,P){b.getRGB(Uo,bf(n)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,P,r)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,P=1){o.set(b),a=P,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:g,addToRenderList:_,dispose:p}}function y_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,I,F,k,L){let B=!1;const C=h(S,k,F,I);r!==C&&(r=C,u(r.object)),B=f(S,k,F,L),B&&g(S,k,F,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(S,I,F,k),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function u(S){return n.bindVertexArray(S)}function l(S){return n.deleteVertexArray(S)}function h(S,I,F,k){const L=k.wireframe===!0;let B=i[I.id];B===void 0&&(B={},i[I.id]=B);const C=S.isInstancedMesh===!0?S.id:0;let U=B[C];U===void 0&&(U={},B[C]=U);let N=U[F.id];N===void 0&&(N={},U[F.id]=N);let V=N[L];return V===void 0&&(V=d(c()),N[L]=V),V}function d(S){const I=[],F=[],k=[];for(let L=0;L<t;L++)I[L]=0,F[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,I,F,k){const L=r.attributes,B=I.attributes;let C=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){const z=L[N];let ie=B[N];if(ie===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),z===void 0||z.attribute!==ie||ie&&z.data!==ie.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function g(S,I,F,k){const L={},B=I.attributes;let C=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){let z=B[N];z===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(z=S.instanceColor));const ie={};ie.attribute=z,z&&z.data&&(ie.data=z.data),L[N]=ie,C++}r.attributes=L,r.attributesNum=C,r.index=k}function _(){const S=r.newAttributes;for(let I=0,F=S.length;I<F;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const F=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;F[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),L[S]!==I&&(n.vertexAttribDivisor(S,I),L[S]=I)}function b(){const S=r.newAttributes,I=r.enabledAttributes;for(let F=0,k=I.length;F<k;F++)I[F]!==S[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function P(S,I,F,k,L,B,C){C===!0?n.vertexAttribIPointer(S,I,F,L,B):n.vertexAttribPointer(S,I,F,k,L,B)}function M(S,I,F,k){_();const L=k.attributes,B=F.getAttributes(),C=I.defaultAttributeValues;for(const U in B){const N=B[U];if(N.location>=0){let V=L[U];if(V===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){const z=V.normalized,ie=V.itemSize,re=e.get(V);if(re===void 0)continue;const Le=re.buffer,De=re.type,$e=re.bytesPerElement,q=De===n.INT||De===n.UNSIGNED_INT||V.gpuType===eu;if(V.isInterleavedBufferAttribute){const J=V.data,Se=J.stride,Ke=V.offset;if(J.isInstancedInterleavedBuffer){for(let Ne=0;Ne<N.locationSize;Ne++)p(N.location+Ne,J.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ne=0;Ne<N.locationSize;Ne++)m(N.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let Ne=0;Ne<N.locationSize;Ne++)P(N.location+Ne,ie/N.locationSize,De,z,Se*$e,(Ke+ie/N.locationSize*Ne)*$e,q)}else{if(V.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,V.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let J=0;J<N.locationSize;J++)P(N.location+J,ie/N.locationSize,De,z,ie*$e,ie/N.locationSize*J*$e,q)}}else if(C!==void 0){const z=C[U];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(N.location,z);break;case 3:n.vertexAttrib3fv(N.location,z);break;case 4:n.vertexAttrib4fv(N.location,z);break;default:n.vertexAttrib1fv(N.location,z)}}}}b()}function R(){v();for(const S in i){const I=i[S];for(const F in I){const k=I[F];for(const L in k){const B=k[L];for(const C in B)l(B[C].object),delete B[C];delete k[L]}}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const F in I){const k=I[F];for(const L in k){const B=k[L];for(const C in B)l(B[C].object),delete B[C];delete k[L]}}delete i[S.id]}function O(S){for(const I in i){const F=i[I];for(const k in F){const L=F[k];if(L[S.id]===void 0)continue;const B=L[S.id];for(const C in B)l(B[C].object),delete B[C];delete L[S.id]}}}function y(S){for(const I in i){const F=i[I],k=S.isInstancedMesh===!0?S.id:0,L=F[k];if(L!==void 0){for(const B in L){const C=L[B];for(const U in C)l(C[U].object),delete C[U];delete L[B]}delete F[k],Object.keys(F).length===0&&delete i[I]}}}function v(){x(),o=!0,r!==s&&(r=s,u(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function M_(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),t.update(u,i,l))}function a(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let d=0;for(let f=0;f<l;f++)d+=u[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function b_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==vi&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const y=O===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ni&&O!==Ci&&!y&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=c(u);l!==u&&(vt("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:M,maxSamples:R,samples:w}}function S_(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new ts,a=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?l(null):u();else{const b=r?0:i,P=b*4;let M=p.clippingState||null;c.value=M,M=l(g,d,P,f);for(let R=0;R!==P;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,M=f;P!==_;++P,M+=4)o.copy(h[P]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const js=4,w_=6,E_=20,T_=256,yr=new Sa,bd=new Je;let cl=null,ul=0,dl=0,hl=!1;const A_=new $,us=new $;class Sd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=A_}=r;cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cl,ul,dl),this._renderer.xr.enabled=hl,e.scissorTest=!1,Xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:On,format:vi,colorSpace:ca,depthBuffer:!1},s=wd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=C_(r)),this._blurMaterial=P_(r,e,t),this._ggxMaterial=R_(r,e,t)}return s}_compileMaterial(e){const t=new dt(new dn,e);this._renderer.compile(t,yr)}_sceneToCubeUV(e,t,i,s,r){const c=new Yn(90,1,t,i),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bd),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new $n,new ui({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(bd),p=!0);for(let P=0;P<6;P++){const M=P%3;M===0?(c.up.set(0,u[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[P],r.y,r.z)):M===1?(c.up.set(0,0,u[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[P],r.z)):(c.up.set(0,u[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[P]));const R=this._cubeSize;Xs(s,M*R,P>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(_,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ms||e.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Xs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,yr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const c=o.uniforms,u=i/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),h=Math.sqrt(u*u-l*l),d=u*1.25,f=h*d,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-js?i-g+js:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Xs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,yr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,Xs(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(a,yr)}_blur(e,t,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){const o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;const l=this._sizeLods[s],h=3*l*(s>this._lodMax-js?s-this._lodMax+js:0),d=4*(this._cubeSize-l);Xs(t,h,d,3*l,2*l),o.setRenderTarget(t),o.render(c,yr)}}function C_(n){const e=[],t=[];let i=n;const s=n-js+1+w_;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);const a=1/(o-2),c=-a,u=1+a,l=[c,c,u,c,u,u,c,c,u,u,c,u],h=6,d=6,f=3,g=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let p=0;p<h;p++){const b=p%3*2/3-1,P=p>2?0:-1,M=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];g.set(M,f*d*p);for(let R=0;R<d;R++){const w=l[R*2]*2-1,O=l[R*2+1]*2-1;p===0?us.set(1,O,w):p===1?us.set(-w,1,-O):p===2?us.set(-w,O,1):p===3?us.set(-1,O,-w):p===4?us.set(-w,-1,O):us.set(w,O,-1),us.toArray(_,(p*d+R)*f)}}const m=new dn;m.setAttribute("position",new Zn(g,f)),m.setAttribute("outputDirection",new Zn(_,f)),t.push(new dt(m,null)),i>js&&i--}return{lodMeshes:t,sizeLods:e}}function wd(n,e,t){const i=new Dn(n,e,t);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function R_(n,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:T_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function P_(n,e,t){return new xn({name:"SphericalGaussianBlur",defines:{SAMPLES:E_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ed(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Td(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function wa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Rf extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Li});r.uniforms.tEquirect.value=t;const o=new dt(s,r),a=t.minFilter;return t.minFilter===gs&&(t.minFilter=_n),new Cm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function L_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Fa||f===Oa)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Rf(g.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const f=d.mapping,g=f===Fa||f===Oa,_=f===Ms||f===nr;if(g||_){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Sd(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return g&&b&&b.height>0||_&&b&&c(b)?(i===null&&(i=new Sd(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",l),m.texture):null}}}return d}function a(d,f){return f===Fa?d.mapping=Ms:f===Oa&&(d.mapping=nr),d}function c(d){let f=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function D_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&er("WebGLRenderer: "+i+" extension not supported."),s}}}function I_(n,e,t,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let P=0,M=b.length;P<M;P+=3){const R=b[P+0],w=b[P+1],O=b[P+2];d.push(R,w,w,O,O,R)}}else{const b=g.array;_=g.version;for(let P=0,M=b.length/3-1;P<M;P+=3){const R=P+0,w=P+1,O=P+2;d.push(R,w,w,O,O,R)}}const m=new(g.count>=65535?gf:mf)(d,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function l(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function U_(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function l(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function N_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function F_(n,e,t){const i=new WeakMap,s=new Jt;function r(o,a,c){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let v=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let P=0;f===!0&&(P=1),g===!0&&(P=2),_===!0&&(P=3);let M=a.attributes.position.count*P,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*R*4*h),O=new ff(w,M,R,h);O.type=Ci,O.needsUpdate=!0;const y=P*4;for(let x=0;x<h;x++){const S=m[x],I=p[x],F=b[x],k=M*R*4*x;for(let L=0;L<S.count;L++){const B=L*y;f===!0&&(s.fromBufferAttribute(S,L),w[k+B+0]=s.x,w[k+B+1]=s.y,w[k+B+2]=s.z,w[k+B+3]=0),g===!0&&(s.fromBufferAttribute(I,L),w[k+B+4]=s.x,w[k+B+5]=s.y,w[k+B+6]=s.z,w[k+B+7]=0),_===!0&&(s.fromBufferAttribute(F,L),w[k+B+8]=s.x,w[k+B+9]=s.y,w[k+B+10]=s.z,w[k+B+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:O,size:new tt(M,R)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(n,e,t,i,s){let r=new WeakMap;function o(u){const l=s.render.frame,h=u.geometry,d=e.get(u,h);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function a(){r=new WeakMap}function c(u){const l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const k_={[Yc]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function B_(n,e,t,i,s,r){const o=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const u=new dn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const l=new Sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new dt(u,l),d=new Sa(-1,1,1,-1,0,1);let f=null,g=null,_=!1,m,p=null,b=[],P=!1;this.setSize=function(M,R){o.setSize(M,R),a!==null&&a.setSize(M,R),c!==null&&c.setSize(M,R);for(let w=0;w<b.length;w++){const O=b[w];O.setSize&&O.setSize(M,R)}},this.setEffects=function(M){b=M,P=b.length>0&&b[0].isRenderPass===!0;const R=o.width,w=o.height;b.length>0&&a===null&&(a=new Dn(R,w,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(R,w,{type:On,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<b.length;O++){const y=b[O];y.setSize&&y.setSize(R,w)}},this.begin=function(M,R){if(_||M.toneMapping===Di&&b.length===0)return!1;if(p=R,R!==null){const w=R.width,O=R.height;(o.width!==w||o.height!==O)&&this.setSize(w,O)}return P===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return P},this.end=function(M,R){M.toneMapping=m,_=!0;let w=o,O=a;for(let y=0;y<b.length;y++){const v=b[y];v.enabled!==!1&&(v.render(M,O,w,R),v.needsSwap!==!1&&(w=O,O=O===a?c:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,l.defines={},Dt.getTransfer(f)===$t&&(l.defines.SRGB_TRANSFER="");const y=k_[g];y&&(l.defines[y]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(p),M.render(h,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),l.dispose()}}const Pf=new Ln,Pc=new Kr(1,1),Lf=new ff,Df=new J0,If=new yf,Ad=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ea(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function z_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function G_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function V_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function W_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;Ld.set(i),n.uniformMatrix2fv(this.addr,!1,Ld),bn(t,i)}}function $_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),bn(t,i)}}function X_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),bn(t,i)}}function q_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function K_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function Z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function J_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function Q_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function e1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function t1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pc.compareFunction=t.isReversedDepthBuffer()?au:ou,r=Pc):r=Pf,t.setTexture2D(e||r,s)}function n1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Df,s)}function i1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||If,s)}function s1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lf,s)}function r1(n){switch(n){case 5126:return z_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return $_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return K_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return j_;case 36295:return Q_;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function o1(n,e){n.uniform1fv(this.addr,e)}function a1(n,e){const t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function l1(n,e){const t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function c1(n,e){const t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function u1(n,e){const t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function d1(n,e){const t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function h1(n,e){const t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f1(n,e){n.uniform1iv(this.addr,e)}function p1(n,e){n.uniform2iv(this.addr,e)}function m1(n,e){n.uniform3iv(this.addr,e)}function g1(n,e){n.uniform4iv(this.addr,e)}function v1(n,e){n.uniform1uiv(this.addr,e)}function _1(n,e){n.uniform2uiv(this.addr,e)}function x1(n,e){n.uniform3uiv(this.addr,e)}function y1(n,e){n.uniform4uiv(this.addr,e)}function M1(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Pc:o=Pf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function b1(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Df,r[o])}function S1(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||If,r[o])}function w1(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lf,r[o])}function E1(n){switch(n){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return u1;case 35675:return d1;case 35676:return h1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return v1;case 36294:return _1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}class T1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=r1(t.type)}}class A1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E1(t.type)}}class C1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Dd(n,e){n.seq.push(e),n.map[e.id]=e}function R1(n,e,t){const i=n.name,s=i.length;for(fl.lastIndex=0;;){const r=fl.exec(i),o=fl.lastIndex;let a=r[1];const c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){Dd(t,u===void 0?new T1(a,n,e):new A1(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new C1(a),Dd(t,h)),t=h}}}class Qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);R1(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Id(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const P1=37297;let L1=0;function D1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ud=new Mt;function I1(n){Dt._getMatrix(Ud,Dt.workingColorSpace,n);const e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case ua:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+D1(n.getShaderSource(e),a)}else return r}function U1(n,e){const t=I1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const N1={[Yc]:"Linear",[Kc]:"Reinhard",[Zc]:"Cineon",[_a]:"ACESFilmic",[jc]:"AgX",[Qc]:"Neutral",[Jc]:"Custom"};function F1(n,e){const t=N1[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const No=new $;function O1(){Dt.getLuminanceCoefficients(No);const n=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function B1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ir(n){return n!==""}function Fd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(H1,V1)}const G1=new Map;function V1(n,e){let t=Tt[e];if(t===void 0){const i=G1.get(e);if(i!==void 0)t=Tt[i],vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Lc(t)}const W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(W1,$1)}function $1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const X1={[Fr]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function q1(n){return X1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Y1={[Ms]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"};function K1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Y1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Z1={[nr]:"ENVMAP_MODE_REFRACTION"};function J1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const j1={[tf]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function Q1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":j1[n.combine]||"ENVMAP_BLENDING_NONE"}function ex(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function tx(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=q1(t),u=K1(t),l=J1(t),h=Q1(t),d=ex(t),f=k1(t),g=B1(r),_=s.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Di?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,U1("linearToOutputTexel",t.outputColorSpace),O1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),o=Lc(o),o=Fd(o,t),o=Od(o,t),a=Lc(a),a=Fd(a,t),a=Od(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const P=b+m+o,M=b+p+a,R=Id(s,s.VERTEX_SHADER,P),w=Id(s,s.FRAGMENT_SHADER,M);s.attachShader(_,R),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function O(S){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(R)||"",k=s.getShaderInfoLog(w)||"",L=I.trim(),B=F.trim(),C=k.trim();let U=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,w);else{const V=Nd(s,R,"vertex"),z=Nd(s,w,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+V+`
`+z)}else L!==""?vt("WebGLProgram: Program Info Log:",L):(B===""||C==="")&&(N=!1);N&&(S.diagnostics={runnable:U,programLog:L,vertexShader:{log:B,prefix:m},fragmentShader:{log:C,prefix:p}})}s.deleteShader(R),s.deleteShader(w),y=new Qo(s,_),v=z1(s,_)}let y;this.getUniforms=function(){return y===void 0&&O(this),y};let v;this.getAttributes=function(){return v===void 0&&O(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,P1)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let nx=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sx(e),t.set(e,i)),i}}class sx{constructor(e){this.id=nx++,this.code=e,this.usedTimes=0}}function rx(n){return n===bs||n===aa||n===la}function ox(n,e,t,i,s,r){const o=new uu,a=new ix,c=new Set,u=[],l=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,v,x,S,I,F){const k=S.fog,L=I.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,C=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||B,C),N=U&&U.mapping===xa?U.image.height:null,V=f[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&vt("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=z!==void 0?z.length:0;let re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let Le,De,$e,q;if(V){const Ht=Kn[V];Le=Ht.vertexShader,De=Ht.fragmentShader}else{Le=y.vertexShader,De=y.fragmentShader;const Ht=a.getVertexShaderStage(y),Pt=a.getFragmentShaderStage(y);a.update(y,Ht,Pt),$e=Ht.id,q=Pt.id}const J=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ke=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,_t=!!y.map,zt=!!y.matcap,ft=!!U,ht=!!y.aoMap,Ft=!!y.lightMap,xt=!!y.bumpMap&&y.wireframe===!1,Gt=!!y.normalMap,rn=!!y.displacementMap,Vt=!!y.emissiveMap,Bt=!!y.metalnessMap,Kt=!!y.roughnessMap,Q=y.anisotropy>0,sn=y.clearcoat>0,pt=y.dispersion>0,G=y.retroreflectivity>0,A=y.iridescence>0,ee=y.sheen>0,ce=y.transmission>0,de=Q&&!!y.anisotropyMap,Ie=sn&&!!y.clearcoatMap,Fe=sn&&!!y.clearcoatNormalMap,fe=sn&&!!y.clearcoatRoughnessMap,me=A&&!!y.iridescenceMap,Ee=A&&!!y.iridescenceThicknessMap,Ye=ee&&!!y.sheenColorMap,ke=ee&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,Ze=!!y.specularColorMap,ut=!!y.specularIntensityMap,yt=ce&&!!y.transmissionMap,Z=ce&&!!y.thicknessMap,Be=!!y.gradientMap,pe=!!y.alphaMap,ze=y.alphaTest>0,Ge=!!y.alphaHash,be=!!y.extensions;let ot=Di;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ot=n.toneMapping);const Xe={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Le,fragmentShader:De,defines:y.defines,customVertexShaderID:$e,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&I.instanceColor!==null,instancingMorph:Ke&&I.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:_t,matcap:zt,envMap:ft,envMapMode:ft&&U.mapping,envMapCubeUVHeight:N,aoMap:ht,lightMap:Ft,bumpMap:xt,normalMap:Gt,displacementMap:rn,emissiveMap:Vt,normalMapObjectSpace:Gt&&y.normalMapType===_0,normalMapTangentSpace:Gt&&y.normalMapType===Ac,packedNormalMap:Gt&&y.normalMapType===Ac&&rx(y.normalMap.format),metalnessMap:Bt,roughnessMap:Kt,anisotropy:Q,anisotropyMap:de,clearcoat:sn,clearcoatMap:Ie,clearcoatNormalMap:Fe,clearcoatRoughnessMap:fe,dispersion:pt,retroreflection:G,iridescence:A,iridescenceMap:me,iridescenceThicknessMap:Ee,sheen:ee,sheenColorMap:Ye,sheenRoughnessMap:ke,specularMap:Ce,specularColorMap:Ze,specularIntensityMap:ut,transmission:ce,transmissionMap:yt,thicknessMap:Z,gradientMap:Be,opaque:y.transparent===!1&&y.blending===Or&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:ze,alphaHash:Ge,combine:y.combine,mapUv:_t&&g(y.map.channel),aoMapUv:ht&&g(y.aoMap.channel),lightMapUv:Ft&&g(y.lightMap.channel),bumpMapUv:xt&&g(y.bumpMap.channel),normalMapUv:Gt&&g(y.normalMap.channel),displacementMapUv:rn&&g(y.displacementMap.channel),emissiveMapUv:Vt&&g(y.emissiveMap.channel),metalnessMapUv:Bt&&g(y.metalnessMap.channel),roughnessMapUv:Kt&&g(y.roughnessMap.channel),anisotropyMapUv:de&&g(y.anisotropyMap.channel),clearcoatMapUv:Ie&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(y.sheenRoughnessMap.channel),specularMapUv:Ce&&g(y.specularMap.channel),specularColorMapUv:Ze&&g(y.specularColorMap.channel),specularIntensityMapUv:ut&&g(y.specularIntensityMap.channel),transmissionMapUv:yt&&g(y.transmissionMap.channel),thicknessMapUv:Z&&g(y.thicknessMap.channel),alphaMapUv:pe&&g(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Gt||Q),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(_t||pe),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:re,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:_t&&y.map.isVideoTexture===!0&&Dt.getTransfer(y.map.colorSpace)===$t,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(y.emissiveMap.colorSpace)===$t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Jn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function m(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const x in y.defines)v.push(x),v.push(y.defines[x]);return y.isRawShaderMaterial===!1&&(p(v,y),b(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function p(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function P(y){const v=f[y.type];let x;if(v){const S=Kn[v];x=Ss.clone(S.uniforms)}else x=y.uniforms;return x}function M(y,v){let x=l.get(v);return x!==void 0?++x.usedTimes:(x=new tx(n,v,y,s),u.push(x),l.set(v,x)),x}function R(y){if(--y.usedTimes===0){const v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),l.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function O(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:P,acquireProgram:M,releaseProgram:R,releaseShaderCache:w,programs:u,dispose:O}}function ax(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,p){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=o(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function c(d,f,g,_,m,p,b){b.reversedDepth===!0&&(m=-m);const P=a(d,f,g,_,m,p);g.transmission>0?i.push(P):g.transparent===!0?s.push(P):t.push(P)}function u(d,f,g,_,m,p){const b=a(d,f,g,_,m,p);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function l(d,f){t.length>1&&t.sort(d||lx),i.length>1&&i.sort(f||zd),s.length>1&&s.sort(f||zd)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:h,sort:l}}function cx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Hd,n.set(i,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ux(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Je};break;case"SpotLight":t={position:new $,direction:new $,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function dx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hx=0;function fx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function px(n){const e=new ux,t=dx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new $);const s=new $,r=new en,o=new en;function a(u){let l=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,P=0,M=0,R=0,w=0,O=0,y=0,v=0,x=0;u.sort(fx);for(let I=0,F=u.length;I<F;I++){const k=u[I],L=k.color,B=k.intensity,C=k.distance;let U=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===bs?U=k.shadow.map.texture:U=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)l+=L.r*B,h+=L.g*B,d+=L.b*B;else if(k.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(k.sh.coefficients[N],B);x++}else if(k.isSunLight){const N=e.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const V=k.shadow,z=t.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=U;const ie=V.getViewportCount();for(let re=0;re<ie;re++)i.sunShadowMatrix[_+re]=V.getMatrix(re),i.sunShadowCascade[_+re]=V._cascadeData[re];_+=ie,g++}i.sun[f]=N,f++}else if(k.isDirectionalLight){const N=e.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const V=k.shadow,z=t.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=k.shadow.matrix,R++}i.directional[m]=N,m++}else if(k.isSpotLight){const N=e.get(k);N.position.setFromMatrixPosition(k.matrixWorld),N.color.copy(L).multiplyScalar(B),N.distance=C,N.coneCos=Math.cos(k.angle),N.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),N.decay=k.decay,i.spot[b]=N;const V=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,V.updateMatrices(k),k.castShadow&&v++),i.spotLightMatrix[b]=V.matrix,k.castShadow){const z=t.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[b]=z,i.spotShadowMap[b]=U,O++}b++}else if(k.isRectAreaLight){const N=e.get(k);N.color.copy(L).multiplyScalar(B),N.halfWidth.set(k.width*.5,0,0),N.halfHeight.set(0,k.height*.5,0),i.rectArea[P]=N,P++}else if(k.isPointLight){const N=e.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),N.distance=k.distance,N.decay=k.decay,k.castShadow){const V=k.shadow,z=t.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=k.shadow.matrix,w++}i.point[p]=N,p++}else if(k.isHemisphereLight){const N=e.get(k);N.skyColor.copy(k.color).multiplyScalar(B),N.groundColor.copy(k.groundColor).multiplyScalar(B),i.hemi[M]=N,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=d;const S=i.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==p||S.spotLength!==b||S.rectAreaLength!==P||S.hemiLength!==M||S.numSunShadows!==g||S.numDirectionalShadows!==R||S.numPointShadows!==w||S.numSpotShadows!==O||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=P,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=O,i.spotShadowMap.length=O,i.spotLightMatrix.length=O+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=x,S.sunLength=f,S.directionalLength=m,S.pointLength=p,S.spotLength=b,S.rectAreaLength=P,S.hemiLength=M,S.numSunShadows=g,S.numDirectionalShadows=R,S.numPointShadows=w,S.numSpotShadows=O,S.numSpotMaps=y,S.numLightProbes=x,i.version=hx++)}function c(u,l){let h=0,d=0,f=0,g=0,_=0,m=0;const p=l.matrixWorldInverse;for(let b=0,P=u.length;b<P;b++){const M=u[b];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(M.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:i}}function Gd(n){const e=new px(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function u(){e.setup(t)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:u,setupLightsView:l,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function mx(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Gd(n),e.set(s,[a])):r>=o.length?(a=new Gd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,_x=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],xx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Vd=new en,Mr=new $,pl=new $;function yx(n,e,t){let i=new du;const s=new tt,r=new tt,o=new Jt,a=new Mm,c=new bm,u={},l=t.maxTextureSize,h={[ys]:Jn,[Jn]:ys,[li]:li},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new dn;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let p=this.type;this.render=function(w,O,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Kp&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);const v=n.getRenderTarget(),x=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Li),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==this.type;F&&O.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(L=>L.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,L=w.length;k<L;k++){const B=w[k],C=B.shadow;if(C===void 0){vt("WebGLShadowMap:",B,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const U=C.getFrameExtents();s.multiply(U),r.copy(C.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/U.x),s.x=r.x*U.x,C.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/U.y),s.y=r.y*U.y,C.mapSize.y=r.y));const N=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=N,C.map===null||F===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Dr){if(B.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Dn(s.x,s.y,{format:bs,type:On,minFilter:_n,magFilter:_n,generateMipmaps:!1}),C.map.texture.name=B.name+".shadowMap",C.map.depthTexture=new Kr(s.x,s.y,Ci),C.map.depthTexture.name=B.name+".shadowMapDepth",C.map.depthTexture.format=$i,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Pn,C.map.depthTexture.magFilter=Pn}else B.isPointLight?(C.map=new Rf(s.x),C.map.depthTexture=new gm(s.x,Ii)):(C.map=new Dn(s.x,s.y),C.map.depthTexture=new Kr(s.x,s.y,Ii)),C.map.depthTexture.name=B.name+".shadowMap",C.map.depthTexture.format=$i,this.type===Fr?(C.map.depthTexture.compareFunction=N?au:ou,C.map.depthTexture.minFilter=_n,C.map.depthTexture.magFilter=_n):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Pn,C.map.depthTexture.magFilter=Pn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const V=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();B.isPointLight!==!0&&C.updateMatrices(B,y);for(let z=0;z<V;z++){const ie=C.getCamera(z);if(B.isPointLight){const re=C.camera,Le=C.matrix,De=B.distance||re.far;De!==re.far&&(re.far=De,re.updateProjectionMatrix()),Mr.setFromMatrixPosition(B.matrixWorld),re.position.copy(Mr),pl.copy(re.position),pl.add(_x[z]),re.up.copy(xx[z]),re.lookAt(pl),re.updateMatrixWorld(),Le.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Vd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Vd,re.coordinateSystem,re.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,z),n.clear();else{z===0&&(n.setRenderTarget(C.map),n.clear());const re=C.getViewport(z);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),I.viewport(o)}i=C.getFrustum(z),M(O,y,ie,B,this.type)}C.isPointLightShadow!==!0&&this.type===Dr&&b(C,y),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,x,S)};function b(w,O){const y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(s.x,s.y,{format:bs,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(O,null,y,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(O,null,y,f,_,null)}function P(w,O,y,v){let x=null;const S=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)x=S;else if(x=y.isPointLight===!0?c:a,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const I=x.uuid,F=O.uuid;let k=u[I];k===void 0&&(k={},u[I]=k);let L=k[F];L===void 0&&(L=x.clone(),k[F]=L,O.addEventListener("dispose",R)),x=L}if(x.visible=O.visible,x.wireframe=O.wireframe,v===Dr?x.side=O.shadowSide!==null?O.shadowSide:O.side:x.side=O.shadowSide!==null?O.shadowSide:h[O.side],x.alphaMap=O.alphaMap,x.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,x.map=O.map,x.clipShadows=O.clipShadows,x.clippingPlanes=O.clippingPlanes,x.clipIntersection=O.clipIntersection,x.displacementMap=O.displacementMap,x.displacementScale=O.displacementScale,x.displacementBias=O.displacementBias,x.wireframeLinewidth=O.wireframeLinewidth,x.linewidth=O.linewidth,y.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=n.properties.get(x);I.light=y}return x}function M(w,O,y,v,x){if(w.visible===!1)return;if(w.layers.test(O.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Dr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const F=e.update(w),k=w.material;if(Array.isArray(k)){const L=F.groups;for(let B=0,C=L.length;B<C;B++){const U=L[B],N=k[U.materialIndex];if(N&&N.visible){const V=P(w,N,v,x);w.onBeforeShadow(n,w,O,y,F,V,U),n.renderBufferDirect(y,null,F,V,w,U),w.onAfterShadow(n,w,O,y,F,V,U)}}}else if(k.visible){const L=P(w,k,v,x);w.onBeforeShadow(n,w,O,y,F,L,null),n.renderBufferDirect(y,null,F,L,w,null),w.onAfterShadow(n,w,O,y,F,L,null)}}const I=w.children;for(let F=0,k=I.length;F<k;F++)M(I[F],O,y,v,x)}function R(w){w.target.removeEventListener("dispose",R);for(const y in u){const v=u[y],x=w.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}function Mx(n,e){function t(){let Z=!1;const Be=new Jt;let pe=null;const ze=new Jt(0,0,0,0);return{setMask:function(Ge){pe!==Ge&&!Z&&(n.colorMask(Ge,Ge,Ge,Ge),pe=Ge)},setLocked:function(Ge){Z=Ge},setClear:function(Ge,be,ot,Xe,Ht){Ht===!0&&(Ge*=Xe,be*=Xe,ot*=Xe),Be.set(Ge,be,ot,Xe),ze.equals(Be)===!1&&(n.clearColor(Ge,be,ot,Xe),ze.copy(Be))},reset:function(){Z=!1,pe=null,ze.set(-1,0,0,0)}}}function i(){let Z=!1,Be=!1,pe=null,ze=null,Ge=null;return{setReversed:function(be){if(Be!==be){const ot=e.get("EXT_clip_control");be?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),Be=be;const Xe=Ge;Ge=null,this.setClear(Xe)}},getReversed:function(){return Be},setTest:function(be){be?J(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(be){pe!==be&&!Z&&(n.depthMask(be),pe=be)},setFunc:function(be){if(Be&&(be=R0[be]),ze!==be){switch(be){case Vl:n.depthFunc(n.NEVER);break;case Wl:n.depthFunc(n.ALWAYS);break;case $l:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=be}},setLocked:function(be){Z=be},setClear:function(be){Ge!==be&&(Ge=be,Be&&(be=1-be),n.clearDepth(be))},reset:function(){Z=!1,pe=null,ze=null,Ge=null,Be=!1}}}function s(){let Z=!1,Be=null,pe=null,ze=null,Ge=null,be=null,ot=null,Xe=null,Ht=null;return{setTest:function(Pt){Z||(Pt?J(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(Pt){Be!==Pt&&!Z&&(n.stencilMask(Pt),Be=Pt)},setFunc:function(Pt,hn,En){(pe!==Pt||ze!==hn||Ge!==En)&&(n.stencilFunc(Pt,hn,En),pe=Pt,ze=hn,Ge=En)},setOp:function(Pt,hn,En){(be!==Pt||ot!==hn||Xe!==En)&&(n.stencilOp(Pt,hn,En),be=Pt,ot=hn,Xe=En)},setLocked:function(Pt){Z=Pt},setClear:function(Pt){Ht!==Pt&&(n.clearStencil(Pt),Ht=Pt)},reset:function(){Z=!1,Be=null,pe=null,ze=null,Ge=null,be=null,ot=null,Xe=null,Ht=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,u=new WeakMap;let l={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,P=null,M=null,R=null,w=null,O=null,y=new Je(0,0,0),v=0,x=!1,S=null,I=null,F=null,k=null,L=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,U=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=U>=2);let V=null,z={};const ie=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Le=new Jt().fromArray(ie),De=new Jt().fromArray(re);function $e(Z,Be,pe,ze){const Ge=new Uint8Array(4),be=n.createTexture();n.bindTexture(Z,be),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<pe;ot++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(Be+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return be}const q={};q[n.TEXTURE_2D]=$e(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=$e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=$e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=$e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Wr),xt(!1),Gt(Gu),J(n.CULL_FACE),ht(Li);function J(Z){l[Z]!==!0&&(n.enable(Z),l[Z]=!0)}function Se(Z){l[Z]!==!1&&(n.disable(Z),l[Z]=!1)}function Ke(Z,Be){return d[Z]!==Be?(n.bindFramebuffer(Z,Be),d[Z]=Be,Z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Be),Z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ne(Z,Be){let pe=g,ze=!1;if(Z){pe=f.get(Be),pe===void 0&&(pe=[],f.set(Be,pe));const Ge=Z.textures;if(pe.length!==Ge.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let be=0,ot=Ge.length;be<ot;be++)pe[be]=n.COLOR_ATTACHMENT0+be;pe.length=Ge.length,ze=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,ze=!0);ze&&n.drawBuffers(pe)}function _t(Z){return _!==Z?(n.useProgram(Z),_=Z,!0):!1}const zt={[Zs]:n.FUNC_ADD,[Jp]:n.FUNC_SUBTRACT,[jp]:n.FUNC_REVERSE_SUBTRACT};zt[Qp]=n.MIN,zt[e0]=n.MAX;const ft={[t0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[Qh]:n.SRC_ALPHA,[c0]:n.SRC_ALPHA_SATURATE,[a0]:n.DST_COLOR,[r0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[ef]:n.ONE_MINUS_SRC_ALPHA,[l0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[u0]:n.CONSTANT_COLOR,[d0]:n.ONE_MINUS_CONSTANT_COLOR,[h0]:n.CONSTANT_ALPHA,[f0]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(Z,Be,pe,ze,Ge,be,ot,Xe,Ht,Pt){if(Z===Li){m===!0&&(Se(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),Z!==Zp){if(Z!==p||Pt!==x){if((b!==Zs||R!==Zs)&&(n.blendEquation(n.FUNC_ADD),b=Zs,R=Zs),Pt)switch(Z){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",Z);break}P=null,M=null,w=null,O=null,y.set(0,0,0),v=0,p=Z,x=Pt}return}Ge=Ge||Be,be=be||pe,ot=ot||ze,(Be!==b||Ge!==R)&&(n.blendEquationSeparate(zt[Be],zt[Ge]),b=Be,R=Ge),(pe!==P||ze!==M||be!==w||ot!==O)&&(n.blendFuncSeparate(ft[pe],ft[ze],ft[be],ft[ot]),P=pe,M=ze,w=be,O=ot),(Xe.equals(y)===!1||Ht!==v)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Ht),y.copy(Xe),v=Ht),p=Z,x=!1}function Ft(Z,Be){Z.side===li?Se(n.CULL_FACE):J(n.CULL_FACE);let pe=Z.side===Jn;Be&&(pe=!pe),xt(pe),Z.blending===Or&&Z.transparent===!1?ht(Li):ht(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);const ze=Z.stencilWrite;a.setTest(ze),ze&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Vt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(Z){S!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),S=Z)}function Gt(Z){Z!==qp?(J(n.CULL_FACE),Z!==I&&(Z===Gu?n.cullFace(n.BACK):Z===Yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),I=Z}function rn(Z){Z!==F&&(C&&n.lineWidth(Z),F=Z)}function Vt(Z,Be,pe){Z?(J(n.POLYGON_OFFSET_FILL),(k!==Be||L!==pe)&&(k=Be,L=pe,o.getReversed()&&(Be=-Be),n.polygonOffset(Be,pe))):Se(n.POLYGON_OFFSET_FILL)}function Bt(Z){Z?J(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Kt(Z){Z===void 0&&(Z=n.TEXTURE0+B-1),V!==Z&&(n.activeTexture(Z),V=Z)}function Q(Z,Be,pe){pe===void 0&&(V===null?pe=n.TEXTURE0+B-1:pe=V);let ze=z[pe];ze===void 0&&(ze={type:void 0,texture:void 0},z[pe]=ze),(ze.type!==Z||ze.texture!==Be)&&(V!==pe&&(n.activeTexture(pe),V=pe),n.bindTexture(Z,Be||q[Z]),ze.type=Z,ze.texture=Be)}function sn(){const Z=z[V];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function A(){try{n.texSubImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function ee(){try{n.texSubImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function de(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Ie(){try{n.texStorage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Fe(){try{n.texStorage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function fe(){try{n.texImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function me(){try{n.texImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Ee(Z){return h[Z]!==void 0?h[Z]:n.getParameter(Z)}function Ye(Z,Be){h[Z]!==Be&&(n.pixelStorei(Z,Be),h[Z]=Be)}function ke(Z){Le.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),Le.copy(Z))}function Ce(Z){De.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),De.copy(Z))}function Ze(Z,Be){let pe=u.get(Be);pe===void 0&&(pe=new WeakMap,u.set(Be,pe));let ze=pe.get(Z);ze===void 0&&(ze=n.getUniformBlockIndex(Be,Z.name),pe.set(Z,ze))}function ut(Z,Be){const ze=u.get(Be).get(Z);c.get(Be)!==ze&&(n.uniformBlockBinding(Be,ze,Z.__bindingPointIndex),c.set(Be,ze))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},V=null,z={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,P=null,M=null,R=null,w=null,O=null,y=new Je(0,0,0),v=0,x=!1,S=null,I=null,F=null,k=null,L=null,Le.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:Se,bindFramebuffer:Ke,drawBuffers:Ne,useProgram:_t,setBlending:ht,setMaterial:Ft,setFlipSided:xt,setCullFace:Gt,setLineWidth:rn,setPolygonOffset:Vt,setScissorTest:Bt,activeTexture:Kt,bindTexture:Q,unbindTexture:sn,compressedTexImage2D:pt,compressedTexImage3D:G,texImage2D:fe,texImage3D:me,pixelStorei:Ye,getParameter:Ee,updateUBOMapping:Ze,uniformBlockBinding:ut,texStorage2D:Ie,texStorage3D:Fe,texSubImage2D:A,texSubImage3D:ee,compressedTexSubImage2D:ce,compressedTexSubImage3D:de,scissor:ke,viewport:Ce,reset:yt}}function bx(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new tt,l=new WeakMap,h=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(G,A){return g?new OffscreenCanvas(G,A):da("canvas")}function m(G,A,ee){let ce=1;const de=pt(G);if((de.width>ee||de.height>ee)&&(ce=ee/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const Ie=Math.floor(ce*de.width),Fe=Math.floor(ce*de.height);d===void 0&&(d=_(Ie,Fe));const fe=A?_(Ie,Fe):d;return fe.width=Ie,fe.height=Fe,fe.getContext("2d").drawImage(G,0,0,Ie,Fe),vt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ie+"x"+Fe+")."),fe}else return"data"in G&&vt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),G;return G}function p(G){return G.generateMipmaps}function b(G){n.generateMipmap(G)}function P(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,A,ee,ce,de,Ie=!1){if(G!==null){if(n[G]!==void 0)return n[G];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Fe;ce&&(Fe=e.get("EXT_texture_norm16"),Fe||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=A;if(A===n.RED&&(ee===n.FLOAT&&(fe=n.R32F),ee===n.HALF_FLOAT&&(fe=n.R16F),ee===n.UNSIGNED_BYTE&&(fe=n.R8),ee===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.R16_EXT),ee===n.SHORT&&Fe&&(fe=Fe.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.R8UI),ee===n.UNSIGNED_SHORT&&(fe=n.R16UI),ee===n.UNSIGNED_INT&&(fe=n.R32UI),ee===n.BYTE&&(fe=n.R8I),ee===n.SHORT&&(fe=n.R16I),ee===n.INT&&(fe=n.R32I)),A===n.RG&&(ee===n.FLOAT&&(fe=n.RG32F),ee===n.HALF_FLOAT&&(fe=n.RG16F),ee===n.UNSIGNED_BYTE&&(fe=n.RG8),ee===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.RG16_EXT),ee===n.SHORT&&Fe&&(fe=Fe.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RG8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RG16UI),ee===n.UNSIGNED_INT&&(fe=n.RG32UI),ee===n.BYTE&&(fe=n.RG8I),ee===n.SHORT&&(fe=n.RG16I),ee===n.INT&&(fe=n.RG32I)),A===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),ee===n.UNSIGNED_INT&&(fe=n.RGB32UI),ee===n.BYTE&&(fe=n.RGB8I),ee===n.SHORT&&(fe=n.RGB16I),ee===n.INT&&(fe=n.RGB32I)),A===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),ee===n.UNSIGNED_INT&&(fe=n.RGBA32UI),ee===n.BYTE&&(fe=n.RGBA8I),ee===n.SHORT&&(fe=n.RGBA16I),ee===n.INT&&(fe=n.RGBA32I)),A===n.RGB&&(ee===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.RGB16_EXT),ee===n.SHORT&&Fe&&(fe=Fe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),A===n.RGBA){const me=Ie?ua:Dt.getTransfer(de);ee===n.FLOAT&&(fe=n.RGBA32F),ee===n.HALF_FLOAT&&(fe=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(fe=me===$t?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Fe&&(fe=Fe.RGBA16_EXT),ee===n.SHORT&&Fe&&(fe=Fe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function R(G,A){let ee;return G?A===null||A===Ii||A===Xr?ee=n.DEPTH24_STENCIL8:A===Ci?ee=n.DEPTH32F_STENCIL8:A===$r&&(ee=n.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ii||A===Xr?ee=n.DEPTH_COMPONENT24:A===Ci?ee=n.DEPTH_COMPONENT32F:A===$r&&(ee=n.DEPTH_COMPONENT16),ee}function w(G,A){return p(G)===!0||G.isFramebufferTexture&&G.minFilter!==Pn&&G.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function O(G){const A=G.target;A.removeEventListener("dispose",O),v(A),A.isVideoTexture&&l.delete(A),A.isHTMLTexture&&h.delete(A)}function y(G){const A=G.target;A.removeEventListener("dispose",y),S(A)}function v(G){const A=i.get(G);if(A.__webglInit===void 0)return;const ee=G.source,ce=f.get(ee);if(ce){const de=ce[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&x(G),Object.keys(ce).length===0&&f.delete(ee)}i.remove(G)}function x(G){const A=i.get(G);n.deleteTexture(A.__webglTexture);const ee=G.source,ce=f.get(ee);delete ce[A.__cacheKey],o.memory.textures--}function S(G){const A=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let de=0;de<A.__webglFramebuffer[ce].length;de++)n.deleteFramebuffer(A.__webglFramebuffer[ce][de]);else n.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)n.deleteFramebuffer(A.__webglFramebuffer[ce]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ee=G.textures;for(let ce=0,de=ee.length;ce<de;ce++){const Ie=i.get(ee[ce]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(ee[ce])}i.remove(G)}let I=0;function F(){I=0}function k(){return I}function L(G){I=G}function B(){const G=I;return G>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,G}function C(G){const A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function U(G,A){const ee=i.get(G);if(G.isVideoTexture&&Q(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ee.__version!==G.version){const ce=G.image;if(ce===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(ee,G,A);return}}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+A)}function N(G,A){const ee=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){Se(ee,G,A);return}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+A)}function V(G,A){const ee=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){Se(ee,G,A);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+A)}function z(G,A){const ee=i.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&ee.__version!==G.version){Ke(ee,G,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+A)}const ie={[oa]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},re={[Pn]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[co]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},Le={[y0]:n.NEVER,[E0]:n.ALWAYS,[M0]:n.LESS,[ou]:n.LEQUAL,[b0]:n.EQUAL,[au]:n.GEQUAL,[S0]:n.GREATER,[w0]:n.NOTEQUAL};function De(G,A){if(A.type===Ci&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===ka||A.magFilter===co||A.magFilter===gs||A.minFilter===_n||A.minFilter===ka||A.minFilter===co||A.minFilter===gs)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,ie[A.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,ie[A.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,ie[A.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,re[A.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,re[A.minFilter]),A.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Le[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==co&&A.minFilter!==gs||A.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function $e(G,A){let ee=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",O));const ce=A.source;let de=f.get(ce);de===void 0&&(de={},f.set(ce,de));const Ie=C(A);if(Ie!==G.__cacheKey){de[Ie]===void 0&&(de[Ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),de[Ie].usedTimes++;const Fe=de[G.__cacheKey];Fe!==void 0&&(de[G.__cacheKey].usedTimes--,Fe.usedTimes===0&&x(A)),G.__cacheKey=Ie,G.__webglTexture=de[Ie].texture}return ee}function q(G,A,ee){return Math.floor(Math.floor(G/ee)/A)}function J(G,A,ee,ce){const Ie=G.updateRanges;if(Ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ee,ce,A.data);else{Ie.sort((Ye,ke)=>Ye.start-ke.start);let Fe=0;for(let Ye=1;Ye<Ie.length;Ye++){const ke=Ie[Fe],Ce=Ie[Ye],Ze=ke.start+ke.count,ut=q(Ce.start,A.width,4),yt=q(ke.start,A.width,4);Ce.start<=Ze+1&&ut===yt&&q(Ce.start+Ce.count-1,A.width,4)===ut?ke.count=Math.max(ke.count,Ce.start+Ce.count-ke.start):(++Fe,Ie[Fe]=Ce)}Ie.length=Fe+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ye=0,ke=Ie.length;Ye<ke;Ye++){const Ce=Ie[Ye],Ze=Math.floor(Ce.start/4),ut=Math.ceil(Ce.count/4),yt=Ze%A.width,Z=Math.floor(Ze/A.width),Be=ut,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,yt,Z,Be,pe,ee,ce,A.data)}G.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Se(G,A,ee){let ce=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=n.TEXTURE_3D);const de=$e(G,A),Ie=A.source;t.bindTexture(ce,G.__webglTexture,n.TEXTURE0+ee);const Fe=i.get(Ie);if(Ie.version!==Fe.__version||de===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const pe=Dt.getPrimaries(Dt.workingColorSpace),ze=A.colorSpace===ns?null:Dt.getPrimaries(A.colorSpace),Ge=A.colorSpace===ns||pe===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let me=m(A.image,!1,s.maxTextureSize);me=sn(A,me);const Ee=r.convert(A.format,A.colorSpace),Ye=r.convert(A.type);let ke=M(A.internalFormat,Ee,Ye,A.normalized,A.colorSpace,A.isVideoTexture);De(ce,A);let Ce;const Ze=A.mipmaps,ut=A.isVideoTexture!==!0,yt=Fe.__version===void 0||de===!0,Z=Ie.dataReady,Be=w(A,me);if(A.isDepthTexture)ke=R(A.format===vs,A.type),yt&&(ut?t.texStorage2D(n.TEXTURE_2D,1,ke,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ke,me.width,me.height,0,Ee,Ye,null));else if(A.isDataTexture)if(Ze.length>0){ut&&yt&&t.texStorage2D(n.TEXTURE_2D,Be,ke,Ze[0].width,Ze[0].height);for(let pe=0,ze=Ze.length;pe<ze;pe++)Ce=Ze[pe],ut?Z&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ee,Ye,Ce.data):t.texImage2D(n.TEXTURE_2D,pe,ke,Ce.width,Ce.height,0,Ee,Ye,Ce.data);A.generateMipmaps=!1}else ut?(yt&&t.texStorage2D(n.TEXTURE_2D,Be,ke,me.width,me.height),Z&&J(A,me,Ee,Ye)):t.texImage2D(n.TEXTURE_2D,0,ke,me.width,me.height,0,Ee,Ye,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ut&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,ke,Ze[0].width,Ze[0].height,me.depth);for(let pe=0,ze=Ze.length;pe<ze;pe++)if(Ce=Ze[pe],A.format!==vi)if(Ee!==null)if(ut){if(Z)if(A.layerUpdates.size>0){const Ge=Md(Ce.width,Ce.height,A.format,A.type);for(const be of A.layerUpdates){const ot=Ce.data.subarray(be*Ge/Ce.data.BYTES_PER_ELEMENT,(be+1)*Ge/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,be,Ce.width,Ce.height,1,Ee,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Ce.width,Ce.height,me.depth,Ee,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,ke,Ce.width,Ce.height,me.depth,0,Ce.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Ce.width,Ce.height,me.depth,Ee,Ye,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,ke,Ce.width,Ce.height,me.depth,0,Ee,Ye,Ce.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ut&&yt&&t.texStorage2D(n.TEXTURE_2D,Be,ke,Ze[0].width,Ze[0].height);for(let pe=0,ze=Ze.length;pe<ze;pe++)Ce=Ze[pe],A.format!==vi?Ee!==null?ut?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ee,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,ke,Ce.width,Ce.height,0,Ce.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Z&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ce.width,Ce.height,Ee,Ye,Ce.data):t.texImage2D(n.TEXTURE_2D,pe,ke,Ce.width,Ce.height,0,Ee,Ye,Ce.data)}else if(A.isDataArrayTexture)if(ut){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,ke,me.width,me.height,me.depth),Z)if(A.layerUpdates.size>0){const pe=Md(me.width,me.height,A.format,A.type);for(const ze of A.layerUpdates){const Ge=me.data.subarray(ze*pe/me.data.BYTES_PER_ELEMENT,(ze+1)*pe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,me.width,me.height,1,Ee,Ye,Ge)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ee,Ye,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,me.width,me.height,me.depth,0,Ee,Ye,me.data);else if(A.isData3DTexture)ut?(yt&&t.texStorage3D(n.TEXTURE_3D,Be,ke,me.width,me.height,me.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ee,Ye,me.data)):t.texImage3D(n.TEXTURE_3D,0,ke,me.width,me.height,me.depth,0,Ee,Ye,me.data);else if(A.isFramebufferTexture){if(yt)if(ut)t.texStorage2D(n.TEXTURE_2D,Be,ke,me.width,me.height);else{let pe=me.width,ze=me.height;for(let Ge=0;Ge<Be;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,ke,pe,ze,0,Ee,Ye,null),pe>>=1,ze>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),me.parentNode!==pe){pe.appendChild(me),h.add(A),pe.onpaint=ze=>{const Ge=ze.changedElements;for(const be of h)Ge.includes(be.image)&&(be.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{const Ge=n.RGBA,be=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,be,ot,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ze.length>0){if(ut&&yt){const pe=pt(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Be,ke,pe.width,pe.height)}for(let pe=0,ze=Ze.length;pe<ze;pe++)Ce=Ze[pe],ut?Z&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ee,Ye,Ce):t.texImage2D(n.TEXTURE_2D,pe,ke,Ee,Ye,Ce);A.generateMipmaps=!1}else if(ut){if(yt){const pe=pt(me);t.texStorage2D(n.TEXTURE_2D,Be,ke,pe.width,pe.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ye,me)}else t.texImage2D(n.TEXTURE_2D,0,ke,Ee,Ye,me);p(A)&&b(ce),Fe.__version=Ie.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Ke(G,A,ee){if(A.image.length!==6)return;const ce=$e(G,A),de=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ee);const Ie=i.get(de);if(de.version!==Ie.__version||ce===!0){t.activeTexture(n.TEXTURE0+ee);const Fe=Dt.getPrimaries(Dt.workingColorSpace),fe=A.colorSpace===ns?null:Dt.getPrimaries(A.colorSpace),me=A.colorSpace===ns||Fe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ee=A.isCompressedTexture||A.image[0].isCompressedTexture,Ye=A.image[0]&&A.image[0].isDataTexture,ke=[];for(let be=0;be<6;be++)!Ee&&!Ye?ke[be]=m(A.image[be],!0,s.maxCubemapSize):ke[be]=Ye?A.image[be].image:A.image[be],ke[be]=sn(A,ke[be]);const Ce=ke[0],Ze=r.convert(A.format,A.colorSpace),ut=r.convert(A.type),yt=M(A.internalFormat,Ze,ut,A.normalized,A.colorSpace),Z=A.isVideoTexture!==!0,Be=Ie.__version===void 0||ce===!0,pe=de.dataReady;let ze=w(A,Ce);De(n.TEXTURE_CUBE_MAP,A);let Ge;if(Ee){Z&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,yt,Ce.width,Ce.height);for(let be=0;be<6;be++){Ge=ke[be].mipmaps;for(let ot=0;ot<Ge.length;ot++){const Xe=Ge[ot];A.format!==vi?Ze!==null?Z?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,0,0,Xe.width,Xe.height,Ze,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,yt,Xe.width,Xe.height,0,Xe.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,0,0,Xe.width,Xe.height,Ze,ut,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot,yt,Xe.width,Xe.height,0,Ze,ut,Xe.data)}}}else{if(Ge=A.mipmaps,Z&&Be){Ge.length>0&&ze++;const be=pt(ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,yt,be.width,be.height)}for(let be=0;be<6;be++)if(Ye){Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ke[be].width,ke[be].height,Ze,ut,ke[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,yt,ke[be].width,ke[be].height,0,Ze,ut,ke[be].data);for(let ot=0;ot<Ge.length;ot++){const Ht=Ge[ot].image[be].image;Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,0,0,Ht.width,Ht.height,Ze,ut,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,yt,Ht.width,Ht.height,0,Ze,ut,Ht.data)}}else{Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ze,ut,ke[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,yt,Ze,ut,ke[be]);for(let ot=0;ot<Ge.length;ot++){const Xe=Ge[ot];Z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,0,0,Ze,ut,Xe.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot+1,yt,Ze,ut,Xe.image[be])}}}p(A)&&b(n.TEXTURE_CUBE_MAP),Ie.__version=de.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Ne(G,A,ee,ce,de,Ie){const Fe=r.convert(ee.format,ee.colorSpace),fe=r.convert(ee.type),me=M(ee.internalFormat,Fe,fe,ee.normalized,ee.colorSpace),Ee=i.get(A),Ye=i.get(ee);if(Ye.__renderTarget=A,!Ee.__hasExternalTextures){const ke=Math.max(1,A.width>>Ie),Ce=Math.max(1,A.height>>Ie);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Ie,me,ke,Ce,A.depth,0,Fe,fe,null):t.texImage2D(de,Ie,me,ke,Ce,0,Fe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,G),Kt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,de,Ye.__webglTexture,0,Bt(A)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,de,Ye.__webglTexture,Ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(G,A,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,G),A.depthBuffer){const ce=A.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,Ie=R(A.stencilBuffer,de),Fe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Kt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(A),Ie,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(A),Ie,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,G)}else{const ce=A.textures;for(let de=0;de<ce.length;de++){const Ie=ce[de],Fe=r.convert(Ie.format,Ie.colorSpace),fe=r.convert(Ie.type),me=M(Ie.internalFormat,Fe,fe,Ie.normalized,Ie.colorSpace);Kt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(A),me,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(A),me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,me,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(G,A,ee){const ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const de=i.get(A.depthTexture);if(de.__renderTarget=A,(!de.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce){if(de.__webglInit===void 0&&(de.__webglInit=!0,A.depthTexture.addEventListener("dispose",O)),de.__webglTexture===void 0){de.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),De(n.TEXTURE_CUBE_MAP,A.depthTexture);const Ee=r.convert(A.depthTexture.format),Ye=r.convert(A.depthTexture.type);let ke;A.depthTexture.format===$i?ke=n.DEPTH_COMPONENT24:A.depthTexture.format===vs&&(ke=n.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,A.width,A.height,0,Ee,Ye,null)}}else U(A.depthTexture,0);const Ie=de.__webglTexture,Fe=Bt(A),fe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,me=A.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===$i)Kt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,Ie,0,Fe):n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,Ie,0);else if(A.depthTexture.format===vs)Kt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,Ie,0,Fe):n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(G){const A=i.get(G),ee=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){const ce=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){const de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=ce}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let ce=0;ce<6;ce++)zt(A.__webglFramebuffer[ce],G,ce);else{const ce=G.texture.mipmaps;ce&&ce.length>0?zt(A.__webglFramebuffer[0],G,0):zt(A.__webglFramebuffer,G,0)}else if(ee){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=n.createRenderbuffer(),_t(A.__webglDepthbuffer[ce],G,!1);else{const de=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=A.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ie)}}else{const ce=G.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),_t(A.__webglDepthbuffer,G,!1);else{const de=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(G,A,ee){const ce=i.get(G);A!==void 0&&Ne(ce.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ft(G)}function Ft(G){const A=G.texture,ee=i.get(G),ce=i.get(A);G.addEventListener("dispose",y);const de=G.textures,Ie=G.isWebGLCubeRenderTarget===!0,Fe=de.length>1;if(Fe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=A.version,o.memory.textures++),Ie){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let me=0;me<A.mipmaps.length;me++)ee.__webglFramebuffer[fe][me]=n.createFramebuffer()}else ee.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let fe=0,me=de.length;fe<me;fe++){const Ee=i.get(de[fe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Kt(G)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<de.length;fe++){const me=de[fe];ee.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Ee=r.convert(me.format,me.colorSpace),Ye=r.convert(me.type),ke=M(me.internalFormat,Ee,Ye,me.normalized,me.colorSpace,G.isXRRenderTarget===!0),Ce=Bt(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ke,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(ee.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),De(n.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)Ne(ee.__webglFramebuffer[fe][me],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else Ne(ee.__webglFramebuffer[fe],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(A)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let fe=0,me=de.length;fe<me;fe++){const Ee=de[fe],Ye=i.get(Ee);let ke=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ke=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,Ye.__webglTexture),De(ke,Ee),Ne(ee.__webglFramebuffer,G,Ee,n.COLOR_ATTACHMENT0+fe,ke,0),p(Ee)&&b(ke)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(fe=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ce.__webglTexture),De(fe,A),A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)Ne(ee.__webglFramebuffer[me],G,A,n.COLOR_ATTACHMENT0,fe,me);else Ne(ee.__webglFramebuffer,G,A,n.COLOR_ATTACHMENT0,fe,0);p(A)&&b(fe),t.unbindTexture()}G.depthBuffer&&ft(G)}function xt(G){const A=G.textures;for(let ee=0,ce=A.length;ee<ce;ee++){const de=A[ee];if(p(de)){const Ie=P(G),Fe=i.get(de).__webglTexture;t.bindTexture(Ie,Fe),b(Ie),t.unbindTexture()}}}const Gt=[],rn=[];function Vt(G){if(G.samples>0){if(Kt(G)===!1){const A=G.textures,ee=G.width,ce=G.height;let de=n.COLOR_BUFFER_BIT;const Ie=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(G),fe=A.length>1;if(fe)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const me=G.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ee]);const Ye=i.get(A[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,ee,ce,0,0,ee,ce,de,n.NEAREST),c===!0&&(Gt.length=0,rn.length=0,Gt.push(n.COLOR_ATTACHMENT0+Ee),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(Gt.push(Ie),rn.push(Ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ee]);const Ye=i.get(A[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&c){const A=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Bt(G){return Math.min(s.maxSamples,G.samples)}function Kt(G){const A=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Q(G){const A=o.render.frame;l.get(G)!==A&&(l.set(G,A),G.update())}function sn(G,A){const ee=G.colorSpace,ce=G.format,de=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ee!==ca&&ee!==ns&&(Dt.getTransfer(ee)===$t?(ce!==vi||de!==ni)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",ee)),A}function pt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(u.width=G.naturalWidth||G.width,u.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(u.width=G.displayWidth,u.height=G.displayHeight):(u.width=G.width,u.height=G.height),u}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.getTextureUnits=k,this.setTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=ht,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Kt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Sx(n,e){function t(i,s=ns){let r;const o=Dt.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return n.BYTE;if(i===rf)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===eu)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===lf)return n.ALPHA;if(i===cf)return n.RGB;if(i===vi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===uf)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===su)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===Ko||i===Zo||i===Jo||i===jo)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===jl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===aa||i===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===nc)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sc)return r.COMPRESSED_R11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ac||i===lc||i===cc||i===uc||i===dc||i===hc||i===fc||i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ac)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===bc||i===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mc)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wc||i===Ec||i===la||i===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`;class Tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new xn({vertexShader:wx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ax extends ws{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,u=null,l=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Tx,p={},b=t.getContextAttributes();let P=null,M=null;const R=[],w=[],O=new tt;let y=null,v=null;const x=new Yn;x.viewport=new Jt;const S=new Yn;S.viewport=new Jt;const I=[x,S],F=new Rm;let k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=R[q];return J===void 0&&(J=new $a,R[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=R[q];return J===void 0&&(J=new $a,R[q]=J),J.getGripSpace()},this.getHand=function(q){let J=R[q];return J===void 0&&(J=new $a,R[q]=J),J.getHandSpace()};function B(q){const J=w.indexOf(q.inputSource);if(J===-1)return;const Se=R[J];Se!==void 0&&(Se.update(q.inputSource,q.frame,u||o),Se.dispatchEvent({type:q.type,data:q.inputSource}))}function C(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",U);for(let q=0;q<R.length;q++){const J=w[q];J!==null&&(w[q]=null,R[q].disconnect(J))}k=null,L=null,m.reset();for(const q in p)delete p[q];if(e.setRenderTarget(P),f=null,d=null,h=null,s=null,M=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(O.width,O.height,!1),v!==null){const q=v.camera;q.fov=v.fov,q.zoom=v.zoom,q.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",C),s.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(O),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ke=null,Ne=null;b.depth&&(Ne=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?vs:$i,Ke=b.stencil?Xr:Ii);const _t={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:vi,type:ni,depthTexture:new Kr(d.textureWidth,d.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Dn(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(q){for(let J=0;J<q.removed.length;J++){const Se=q.removed[J],Ke=w.indexOf(Se);Ke>=0&&(w[Ke]=null,R[Ke].disconnect(Se))}for(let J=0;J<q.added.length;J++){const Se=q.added[J];let Ke=w.indexOf(Se);if(Ke===-1){for(let _t=0;_t<R.length;_t++)if(_t>=w.length){w.push(Se),Ke=_t;break}else if(w[_t]===null){w[_t]=Se,Ke=_t;break}if(Ke===-1)break}const Ne=R[Ke];Ne&&Ne.connect(Se)}}const N=new $,V=new $;function z(q,J,Se){N.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(Se.matrixWorld);const Ke=N.distanceTo(V),Ne=J.projectionMatrix.elements,_t=Se.projectionMatrix.elements,zt=Ne[14]/(Ne[10]-1),ft=Ne[14]/(Ne[10]+1),ht=(Ne[9]+1)/Ne[5],Ft=(Ne[9]-1)/Ne[5],xt=(Ne[8]-1)/Ne[0],Gt=(_t[8]+1)/_t[0],rn=zt*xt,Vt=zt*Gt,Bt=Ke/(-xt+Gt),Kt=Bt*-xt;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Kt),q.translateZ(Bt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ne[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Q=zt+Bt,sn=ft+Bt,pt=rn-Kt,G=Vt+(Ke-Kt),A=ht*ft/sn*Q,ee=Ft*ft/sn*Q;q.projectionMatrix.makePerspective(pt,G,A,ee,Q,sn),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ie(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,Se=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),F.near=S.near=x.near=J,F.far=S.far=x.far=Se,(k!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,L=F.far),F.layers.mask=q.layers.mask|6,x.layers.mask=F.layers.mask&-5,S.layers.mask=F.layers.mask&-3;const Ke=q.parent,Ne=F.cameras;ie(F,Ke);for(let _t=0;_t<Ne.length;_t++)ie(Ne[_t],Ke);Ne.length===2?z(F,x,S):F.projectionMatrix.copy(x.projectionMatrix),v===null&&q.isPerspectiveCamera&&(v={camera:q,fov:q.fov,zoom:q.zoom}),re(q,F,Ke)};function re(q,J,Se){Se===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(Se.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let Le=null;function De(q,J){if(l=J.getViewerPose(u||o),g=J,l!==null){const Se=l.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ke=!1;Se.length!==F.cameras.length&&(F.cameras.length=0,Ke=!0);for(let ft=0;ft<Se.length;ft++){const ht=Se[ft];let Ft=null;if(f!==null)Ft=f.getViewport(ht);else{const Gt=h.getViewSubImage(d,ht);Ft=Gt.viewport,ft===0&&(e.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(M))}let xt=I[ft];xt===void 0&&(xt=new Yn,xt.layers.enable(ft),xt.viewport=new Jt,I[ft]=xt),xt.matrix.fromArray(ht.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(ht.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),ft===0&&(F.matrix.copy(xt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ke===!0&&F.cameras.push(xt)}const Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const ft=h.getDepthInformation(Se[0]);ft&&ft.isValid&&ft.texture&&m.init(ft,s.renderState)}if(Ne&&Ne.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let ft=0;ft<Se.length;ft++){const ht=Se[ft].camera;if(ht){let Ft=p[ht];Ft||(Ft=new Mf,p[ht]=Ft);const xt=h.getCameraImage(ht);Ft.sourceTexture=xt}}}}for(let Se=0;Se<R.length;Se++){const Ke=w[Se],Ne=R[Se];Ke!==null&&Ne!==void 0&&Ne.update(Ke,J,u||o)}Le&&Le(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const $e=new Af;$e.setAnimationLoop(De),this.setAnimationLoop=function(q){Le=q},this.dispose=function(){}}}const Cx=new en,Uf=new Mt;Uf.set(-1,0,0,0,1,0,0,0,1);function Rx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,P,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,P):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),P=b.envMap,M=b.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=P*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Px(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,R){const w=R.program;i.uniformBlockBinding(M,w)}function u(M,R){let w=s[M.id];w===void 0&&(m(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",b));const O=R.program;i.updateUBOMapping(M,O);const y=e.render.frame;r[M.id]!==y&&(d(M),r[M.id]=y)}function l(M){const R=h();M.__bindingPointIndex=R;const w=n.createBuffer(),O=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,O,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,w),w}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const R=s[M.id],w=M.uniforms,O=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let y=0,v=w.length;y<v;y++){const x=w[y];if(Array.isArray(x))for(let S=0,I=x.length;S<I;S++)f(x[S],y,S,O);else f(x,y,0,O)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,R,w,O){if(_(M,R,w,O)===!0){const y=M.__offset,v=M.value;if(Array.isArray(v)){let x=0;for(let S=0;S<v.length;S++){const I=v[S],F=p(I);g(I,M.__data,x),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(x+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function g(M,R,w){typeof M=="number"||typeof M=="boolean"?R[0]=M:M.isMatrix3?(R[0]=M.elements[0],R[1]=M.elements[1],R[2]=M.elements[2],R[3]=0,R[4]=M.elements[3],R[5]=M.elements[4],R[6]=M.elements[5],R[7]=0,R[8]=M.elements[6],R[9]=M.elements[7],R[10]=M.elements[8],R[11]=0):ArrayBuffer.isView(M)?R.set(new M.constructor(M.buffer,M.byteOffset,R.length)):M.toArray(R,w)}function _(M,R,w,O){const y=M.value,v=R+"_"+w;if(O[v]===void 0)return typeof y=="number"||typeof y=="boolean"?O[v]=y:ArrayBuffer.isView(y)?O[v]=y.slice():O[v]=y.clone(),!0;{const x=O[v];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return O[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(x.equals(y)===!1)return x.copy(y),!0}}return!1}function m(M){const R=M.uniforms;let w=0;const O=16;for(let v=0,x=R.length;v<x;v++){const S=Array.isArray(R[v])?R[v]:[R[v]];for(let I=0,F=S.length;I<F;I++){const k=S[I],L=Array.isArray(k.value)?k.value:[k.value];for(let B=0,C=L.length;B<C;B++){const U=L[B],N=p(U),V=w%O,z=V%N.boundary,ie=V+z;w+=z,ie!==0&&O-ie<N.storage&&(w+=O-ie),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=N.storage}}}const y=w%O;return y>0&&(w+=O-y),M.__size=w,M.__cache={},this}function p(M){const R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=48,R.storage=48):M.isMatrix4?(R.boundary=64,R.storage=64):M.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",M),R}function b(M){const R=M.target;R.removeEventListener("dispose",b);const w=o.indexOf(R.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function P(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:u,dispose:P}}const Lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function Dx(){return bi===null&&(bi=new fm(Lx,16,16,bs,On),bi.name="DFG_LUT",bi.minFilter=_n,bi.magFilter=_n,bi.wrapS=Gi,bi.wrapT=Gi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class Ix{constructor(e={}){const{canvas:t=A0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=f,m=new Set([ru,su,iu]),p=new Set([ni,Ii,$r,Xr,tu,nu]),b=new Uint32Array(4),P=new Int32Array(4),M=new $;let R=null,w=null;const O=[],y=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1,I=null,F=null,k=null,L=null;this._outputColorSpace=vn;let B=0,C=0,U=null,N=-1,V=null;const z=new Jt,ie=new Jt;let re=null;const Le=new Je(0);let De=0,$e=t.width,q=t.height,J=1,Se=null,Ke=null;const Ne=new Jt(0,0,$e,q),_t=new Jt(0,0,$e,q);let zt=!1;const ft=new du;let ht=!1,Ft=!1;const xt=new en,Gt=new $,rn=new Jt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function Kt(){return U===null?J:1}let Q=i;function sn(E,X){return t.getContext(E,X)}let pt,G,A,ee,ce,de,Ie,Fe,fe,me,Ee,Ye,ke,Ce,Ze,ut,yt,Z,Be,pe,ze,Ge,be;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qc}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",hn,!1),Q===null){const X="webgl2";if(Q=sn(X,E),Q===null)throw sn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(E){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",hn,!1),Ot("WebGLRenderer: "+E.message),E}function ot(){pt=new D_(Q),pt.init(),ze=new Sx(Q,pt),G=new b_(Q,pt,e,ze),A=new Mx(Q,pt),G.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),F=Q.createFramebuffer(),k=Q.createFramebuffer(),L=Q.createFramebuffer(),ee=new N_(Q),ce=new ax,de=new bx(Q,pt,A,ce,G,ze,ee),Ie=new L_(x),Fe=new Om(Q),Ge=new y_(Q,Fe),fe=new I_(Q,Fe,ee,Ge),me=new O_(Q,fe,Fe,Ge,ee),Z=new F_(Q,G,de),Ze=new S_(ce),Ee=new ox(x,Ie,pt,G,Ge,Ze),Ye=new Rx(x,ce),ke=new cx,Ce=new mx(pt),yt=new x_(x,Ie,A,me,g,c),ut=new yx(x,me,G),be=new Px(Q,ee,G,A),Be=new M_(Q,pt,ee),pe=new U_(Q,pt,ee),ee.programs=Ee.programs,x.capabilities=G,x.extensions=pt,x.properties=ce,x.renderLists=ke,x.shadowMap=ut,x.state=A,x.info=ee}_!==ni&&(v=new B_(_,t.width,t.height,a,s,r));const Xe=new Ax(x,Q);this.xr=Xe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize($e,q,!1))},this.getSize=function(E){return E.set($e,q)},this.setSize=function(E,X,se=!0){if(Xe.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=E,q=X,t.width=Math.floor(E*J),t.height=Math.floor(X*J),se===!0&&(t.style.width=E+"px",t.style.height=X+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set($e*J,q*J).floor()},this.setDrawingBufferSize=function(E,X,se){$e=E,q=X,J=se,t.width=Math.floor(E*se),t.height=Math.floor(X*se),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(_===ni){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(Ne)},this.setViewport=function(E,X,se,te){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,X,se,te),A.viewport(z.copy(Ne).multiplyScalar(J).round())},this.getScissor=function(E){return E.copy(_t)},this.setScissor=function(E,X,se,te){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,X,se,te),A.scissor(ie.copy(_t).multiplyScalar(J).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(E){A.setScissorTest(zt=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){Ke=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,se=!0){let te=0;if(E){let K=!1;if(U!==null){const xe=U.texture.format;K=m.has(xe)}if(K){const xe=U.texture.type,ue=p.has(xe),ye=yt.getClearColor(),Me=yt.getClearAlpha(),Pe=ye.r,lt=ye.g,it=ye.b;ue?(b[0]=Pe,b[1]=lt,b[2]=it,b[3]=Me,Q.clearBufferuiv(Q.COLOR,0,b)):(P[0]=Pe,P[1]=lt,P[2]=it,P[3]=Me,Q.clearBufferiv(Q.COLOR,0,P))}else te|=Q.COLOR_BUFFER_BIT}X&&(te|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(te|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Q.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",hn,!1),yt.dispose(),ke.dispose(),Ce.dispose(),ce.dispose(),Ie.dispose(),me.dispose(),Ge.dispose(),be.dispose(),Ee.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",ge),Xe.removeEventListener("sessionend",Oe),j.stop()};function Ht(E){E.preventDefault(),ha("WebGLRenderer: Context Lost."),S=!0}function Pt(){ha("WebGLRenderer: Context Restored."),S=!1;const E=ee.autoReset,X=ut.enabled,se=ut.autoUpdate,te=ut.needsUpdate,K=ut.type;ot(),ee.autoReset=E,ut.enabled=X,ut.autoUpdate=se,ut.needsUpdate=te,ut.type=K}function hn(E){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function En(E){const X=E.target;X.removeEventListener("dispose",En),qi(X)}function qi(E){rs(E),ce.remove(E)}function rs(E){const X=ce.get(E).programs;X!==void 0&&(X.forEach(function(se){Ee.releaseProgram(se)}),E.isShaderMaterial&&Ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,se,te,K,xe){X===null&&(X=Vt);const ue=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=Xt(E,X,se,te,K);A.setMaterial(te,ue);let Me=se.index,Pe=1;if(te.wireframe===!0){if(Me=fe.getWireframeAttribute(se),Me===void 0)return;Pe=2}const lt=se.drawRange,it=se.attributes.position;let ve=lt.start*Pe,et=(lt.start+lt.count)*Pe;xe!==null&&(ve=Math.max(ve,xe.start*Pe),et=Math.min(et,(xe.start+xe.count)*Pe)),Me!==null?(ve=Math.max(ve,0),et=Math.min(et,Me.count)):it!=null&&(ve=Math.max(ve,0),et=Math.min(et,it.count));const Et=et-ve;if(Et<0||Et===1/0)return;Ge.setup(K,te,ye,se,Me);let Ct,bt=Be;if(Me!==null&&(Ct=Fe.get(Me),bt=pe,bt.setIndex(Ct)),K.isMesh)te.wireframe===!0?(A.setLineWidth(te.wireframeLinewidth*Kt()),bt.setMode(Q.LINES)):bt.setMode(Q.TRIANGLES);else if(K.isLine){let qt=te.linewidth;qt===void 0&&(qt=1),A.setLineWidth(qt*Kt()),K.isLineSegments?bt.setMode(Q.LINES):K.isLineLoop?bt.setMode(Q.LINE_LOOP):bt.setMode(Q.LINE_STRIP)}else K.isPoints?bt.setMode(Q.POINTS):K.isSprite&&bt.setMode(Q.TRIANGLES);if(K.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const qt=K._multiDrawStarts,Ve=K._multiDrawCounts,tn=K._multiDrawCount,ct=Me?Fe.get(Me).bytesPerElement:1,Wt=ce.get(te).currentProgram.getUniforms();for(let fn=0;fn<tn;fn++)Wt.setValue(Q,"_gl_DrawID",fn),bt.render(qt[fn]/ct,Ve[fn])}else if(K.isInstancedMesh)bt.renderInstances(ve,Et,K.count);else if(se.isInstancedBufferGeometry){const qt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ve=Math.min(se.instanceCount,qt);bt.renderInstances(ve,Et,Ve)}else bt.render(ve,Et)};function jn(E,X,se,te){I!==null&&E.isNodeMaterial&&I.setObject(te,E),ht===!0&&Ze.setState(E,se,!1),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,je(E,X,te),E.side=ys,E.needsUpdate=!0,je(E,X,te),E.side=li):je(E,X,te)}this.compile=function(E,X,se=null){se===null&&(se=E),I!==null&&I.renderStart(E,X,se),w=Ce.get(se),w.init(X),y.push(w),se.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==se&&E.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ft=this.localClippingEnabled,ht=Ze.init(this.clippingPlanes,Ft),ht===!0&&Ze.setGlobalState(this.clippingPlanes,X),I!==null&&ut.render(w.state.shadowsArray,se,X);const te=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let ue=0;ue<xe.length;ue++){const ye=xe[ue];jn(ye,se,X,K),te.add(ye)}else jn(xe,se,X,K),te.add(xe)}),w=y.pop(),I!==null&&I.renderEnd(),te},this.compileAsync=function(E,X,se=null){const te=this.compile(E,X,se);return new Promise(K=>{function xe(){if(te.forEach(function(ue){const Me=ce.get(ue).currentProgram;(Me===void 0||Me.isReady())&&te.delete(ue)}),te.size===0){K(E);return}setTimeout(xe,10)}pt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let H=null;function le(E){H&&H(E)}function ge(){j.stop()}function Oe(){j.start()}const j=new Af;j.setAnimationLoop(le),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(E){H=E,Xe.setAnimationLoop(E),E===null?j.stop():j.start()},Xe.addEventListener("sessionstart",ge),Xe.addEventListener("sessionend",Oe),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;I!==null&&I.renderStart(E,X);const se=Xe.enabled===!0&&Xe.isPresenting===!0,te=v!==null&&(U===null||se)&&v.begin(x,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(X),X=Xe.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,X,U),w=Ce.get(E,y.length),w.init(X),w.state.textureUnits=de.getTextureUnits(),y.push(w),xt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ft.setFromProjectionMatrix(xt,Ri,X.reversedDepth),Ft=this.localClippingEnabled,ht=Ze.init(this.clippingPlanes,Ft),R=ke.get(E,O.length),R.init(),O.push(R),Xe.enabled===!0&&Xe.isPresenting===!0){const ue=x.xr.getDepthSensingMesh();ue!==null&&Te(ue,X,-1/0,x.sortObjects)}Te(E,X,0,x.sortObjects),R.finish(),I!==null&&I.updateLights(w.state.lightsArray),x.sortObjects===!0&&R.sort(Se,Ke),Bt=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Bt&&yt.addToRenderList(R,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ht===!0&&Ze.beginShadows();const K=w.state.shadowsArray;if(ut.render(K,E,X),ht===!0&&Ze.endShadows(),(te&&v.hasRenderPass())===!1){const ue=R.opaque,ye=R.transmissive;if(w.setupLights(),X.isArrayCamera){const Me=X.cameras;if(ye.length>0)for(let Pe=0,lt=Me.length;Pe<lt;Pe++){const it=Me[Pe];Ae(ue,ye,E,it)}Bt&&yt.render(E);for(let Pe=0,lt=Me.length;Pe<lt;Pe++){const it=Me[Pe];Re(R,E,it,it.viewport)}}else ye.length>0&&Ae(ue,ye,E,X),Bt&&yt.render(E),Re(R,E,X)}U!==null&&C===0&&(de.updateMultisampleRenderTarget(U),de.updateRenderTargetMipmap(U)),te&&v.end(x),E.isScene===!0&&E.onAfterRender(x,E,X),Ge.resetDefaultState(),N=-1,V=null,y.pop(),y.length>0?(w=y[y.length-1],de.setTextureUnits(w.state.textureUnits),ht===!0&&Ze.setGlobalState(x.clippingPlanes,w.state.camera)):w=null,O.pop(),O.length>0?R=O[O.length-1]:R=null,I!==null&&I.renderEnd()};function Te(E,X,se,te){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)se=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(ft)){te&&rn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);const ue=me.update(E),ye=E.material;ye.visible&&R.push(E,ue,ye,se,rn.z,null,X)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(ft))){const ue=me.update(E),ye=E.material;if(te&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),rn.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),rn.copy(ue.boundingSphere.center)),rn.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(ye)){const Me=ue.groups;for(let Pe=0,lt=Me.length;Pe<lt;Pe++){const it=Me[Pe],ve=ye[it.materialIndex];ve&&ve.visible&&R.push(E,ue,ve,se,rn.z,it,X)}}else ye.visible&&R.push(E,ue,ye,se,rn.z,null,X)}}const xe=E.children;for(let ue=0,ye=xe.length;ue<ye;ue++)Te(xe[ue],X,se,te)}function Re(E,X,se,te){const{opaque:K,transmissive:xe,transparent:ue}=E;w.setupLightsView(se),ht===!0&&Ze.setGlobalState(x.clippingPlanes,se),te&&A.viewport(z.copy(te)),K.length>0&&we(K,X,se),xe.length>0&&we(xe,X,se),ue.length>0&&we(ue,X,se),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Ae(E,X,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){const ve=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new Dn(1,1,{generateMipmaps:!0,type:ve?On:ni,minFilter:gs,samples:Math.max(4,G.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const xe=w.state.transmissionRenderTarget[te.id],ue=te.viewport||z;xe.setSize(ue.z*x.transmissionResolutionScale,ue.w*x.transmissionResolutionScale);const ye=x.getRenderTarget(),Me=x.getActiveCubeFace(),Pe=x.getActiveMipmapLevel();x.setRenderTarget(xe),x.getClearColor(Le),De=x.getClearAlpha(),De<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&yt.render(se);const lt=x.toneMapping;x.toneMapping=Di;const it=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),ht===!0&&Ze.setGlobalState(x.clippingPlanes,te),we(E,se,te),de.updateMultisampleRenderTarget(xe),de.updateRenderTargetMipmap(xe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let et=0,Et=X.length;et<Et;et++){const Ct=X[et],{object:bt,geometry:qt,material:Ve,group:tn}=Ct;if(Ve.side===li&&bt.layers.test(te.layers)){const ct=Ve.side;Ve.side=Jn,Ve.needsUpdate=!0,st(bt,se,te,qt,Ve,tn),Ve.side=ct,Ve.needsUpdate=!0,ve=!0}}ve===!0&&(de.updateMultisampleRenderTarget(xe),de.updateRenderTargetMipmap(xe))}x.setRenderTarget(ye,Me,Pe),x.setClearColor(Le,De),it!==void 0&&(te.viewport=it),x.toneMapping=lt}function we(E,X,se){const te=X.isScene===!0?X.overrideMaterial:null;for(let K=0,xe=E.length;K<xe;K++){const ue=E[K],{object:ye,geometry:Me,group:Pe}=ue;let lt=ue.material;lt.allowOverride===!0&&te!==null&&(lt=te),ye.layers.test(se.layers)&&st(ye,X,se,Me,lt,Pe)}}function st(E,X,se,te,K,xe){I!==null&&K.isNodeMaterial&&I.setObject(E,K),E.onBeforeRender(x,X,se,te,K,xe),E.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(x,X,se,te,E,xe),K.transparent===!0&&K.side===li&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,x.renderBufferDirect(se,X,te,K,E,xe),K.side=ys,K.needsUpdate=!0,x.renderBufferDirect(se,X,te,K,E,xe),K.side=li):x.renderBufferDirect(se,X,te,K,E,xe),E.onAfterRender(x,X,se,te,K,xe)}function je(E,X,se){X.isScene!==!0&&(X=Vt);const te=ce.get(E),K=w.state.lights,xe=w.state.shadowsArray,ue=K.state.version,ye=Ee.getParameters(E,K.state,xe,X,se,w.state.lightProbeGridArray),Me=Ee.getProgramCacheKey(ye);let Pe=te.programs;te.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,te.fog=X.fog;const lt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;te.envMap=Ie.get(E.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",En),Pe=new Map,te.programs=Pe);let it=Pe.get(Me);if(it!==void 0){if(te.currentProgram===it&&te.lightsStateVersion===ue)return mt(E,ye),it}else ye.uniforms=Ee.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,se,ye),E.onBeforeCompile(ye,x),it=Ee.acquireProgram(ye,Me),Pe.set(Me,it),te.uniforms=ye.uniforms;const ve=te.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ve.clippingPlanes=Ze.uniform),mt(E,ye),te.needsLights=on(E),te.lightsStateVersion=ue,te.needsLights&&(ve.ambientLightColor.value=K.state.ambient,ve.lightProbe.value=K.state.probe,ve.sunLights.value=K.state.sun,ve.sunLightShadows.value=K.state.sunShadow,ve.directionalLights.value=K.state.directional,ve.directionalLightShadows.value=K.state.directionalShadow,ve.spotLights.value=K.state.spot,ve.spotLightShadows.value=K.state.spotShadow,ve.rectAreaLights.value=K.state.rectArea,ve.ltc_1.value=K.state.rectAreaLTC1,ve.ltc_2.value=K.state.rectAreaLTC2,ve.pointLights.value=K.state.point,ve.pointLightShadows.value=K.state.pointShadow,ve.hemisphereLights.value=K.state.hemi,ve.sunShadowMatrix.value=K.state.sunShadowMatrix,ve.sunShadowCascade.value=K.state.sunShadowCascade,ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ve.spotLightMatrix.value=K.state.spotLightMatrix,ve.spotLightMap.value=K.state.spotLightMap,ve.pointShadowMatrix.value=K.state.pointShadowMatrix),te.lightProbeGrid=w.state.lightProbeGridArray.length>0,te.currentProgram=it,te.uniformsList=null,it}function nt(E){if(E.uniformsList===null){const X=E.currentProgram.getUniforms();E.uniformsList=Qo.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function mt(E,X){const se=ce.get(E);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function Lt(E,X){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;M.setFromMatrixPosition(X.matrixWorld);for(let se=0,te=E.length;se<te;se++){const K=E[se];if(K.texture!==null&&K.boundingBox.containsPoint(M))return K}return null}function Xt(E,X,se,te,K){X.isScene!==!0&&(X=Vt),de.resetTextureUnits();const xe=X.fog,ue=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?X.environment:null,ye=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Dt.workingColorSpace,Me=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Pe=Ie.get(te.envMap||ue,Me),lt=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,it=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ve=!!se.morphAttributes.position,et=!!se.morphAttributes.normal,Et=!!se.morphAttributes.color;let Ct=Di;te.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ct=x.toneMapping);const bt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,qt=bt!==void 0?bt.length:0,Ve=ce.get(te),tn=w.state.lights;if(ht===!0&&(Ft===!0||E!==V)){const It=E===V&&te.id===N;Ze.setState(te,E,It)}let ct=!1;te.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==tn.state.version||Ve.outputColorSpace!==ye||K.isBatchedMesh&&Ve.batching===!1||!K.isBatchedMesh&&Ve.batching===!0||K.isBatchedMesh&&Ve.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ve.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ve.instancing===!1||!K.isInstancedMesh&&Ve.instancing===!0||K.isSkinnedMesh&&Ve.skinning===!1||!K.isSkinnedMesh&&Ve.skinning===!0||K.isInstancedMesh&&Ve.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ve.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ve.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ve.instancingMorph===!1&&K.morphTexture!==null||Ve.envMap!==Pe||te.fog===!0&&Ve.fog!==xe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ze.numPlanes||Ve.numIntersection!==Ze.numIntersection)||Ve.vertexAlphas!==lt||Ve.vertexTangents!==it||Ve.morphTargets!==ve||Ve.morphNormals!==et||Ve.morphColors!==Et||Ve.toneMapping!==Ct||Ve.morphTargetsCount!==qt||!!Ve.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ct=!0):(ct=!0,Ve.__version=te.version);let Wt=Ve.currentProgram;ct===!0&&(Wt=je(te,X,K),I&&te.isNodeMaterial&&I.onUpdateProgram(te,Wt,Ve));let fn=!1,St=!1,Qt=!1;const At=Wt.getUniforms(),Zt=Ve.uniforms;if(A.useProgram(Wt.program)&&(fn=!0,St=!0,Qt=!0),te.id!==N&&(N=te.id,St=!0),Ve.needsLights){const It=Lt(w.state.lightProbeGridArray,K);Ve.lightProbeGrid!==It&&(Ve.lightProbeGrid=It,St=!0)}if(fn||V!==E){A.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),At.setValue(Q,"projectionMatrix",E.projectionMatrix),At.setValue(Q,"viewMatrix",E.matrixWorldInverse);const Bn=At.map.cameraPosition;Bn!==void 0&&Bn.setValue(Q,Gt.setFromMatrixPosition(E.matrixWorld)),G.logarithmicDepthBuffer&&At.setValue(Q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue(Q,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,St=!0,Qt=!0)}if(Ve.needsLights&&(tn.state.sunShadowMap.length>0&&At.setValue(Q,"sunShadowMap",tn.state.sunShadowMap,de),tn.state.directionalShadowMap.length>0&&At.setValue(Q,"directionalShadowMap",tn.state.directionalShadowMap,de),tn.state.spotShadowMap.length>0&&At.setValue(Q,"spotShadowMap",tn.state.spotShadowMap,de),tn.state.pointShadowMap.length>0&&At.setValue(Q,"pointShadowMap",tn.state.pointShadowMap,de)),K.isSkinnedMesh){At.setOptional(Q,K,"bindMatrix"),At.setOptional(Q,K,"bindMatrixInverse");const It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),At.setValue(Q,"boneTexture",It.boneTexture,de))}K.isBatchedMesh&&(At.setOptional(Q,K,"batchingTexture"),At.setValue(Q,"batchingTexture",K._matricesTexture,de),At.setOptional(Q,K,"batchingIdTexture"),At.setValue(Q,"batchingIdTexture",K._indirectTexture,de),At.setOptional(Q,K,"batchingColorTexture"),K._colorsTexture!==null&&At.setValue(Q,"batchingColorTexture",K._colorsTexture,de));const kn=se.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Z.update(K,se,Wt),(St||Ve.receiveShadow!==K.receiveShadow)&&(Ve.receiveShadow=K.receiveShadow,At.setValue(Q,"receiveShadow",K.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&X.environment!==null&&(Zt.envMapIntensity.value=X.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Dx()),St){if(At.setValue(Q,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&jt(Zt,Qt),xe&&te.fog===!0&&Ye.refreshFogUniforms(Zt,xe),Ye.refreshMaterialUniforms(Zt,te,J,q,w.state.transmissionRenderTarget[E.id]),Ve.needsLights&&Ve.lightProbeGrid){const It=Ve.lightProbeGrid;Zt.probesSH.value=It.texture,Zt.probesMin.value.copy(It.boundingBox.min),Zt.probesMax.value.copy(It.boundingBox.max),Zt.probesResolution.value.copy(It.resolution)}Qo.upload(Q,nt(Ve),Zt,de)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Qo.upload(Q,nt(Ve),Zt,de),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue(Q,"center",K.center),At.setValue(Q,"modelViewMatrix",K.modelViewMatrix),At.setValue(Q,"normalMatrix",K.normalMatrix),At.setValue(Q,"modelMatrix",K.matrixWorld),te.uniformsGroups!==void 0){const It=te.uniformsGroups;for(let Bn=0,yi=It.length;Bn<yi;Bn++){const jr=It[Bn];be.update(jr,Wt),be.bind(jr,Wt)}}return Wt}function jt(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function on(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,X,se){const te=ce.get(E);te.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ce.get(E.texture).__webglTexture=X,ce.get(E.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){const se=ce.get(E);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,se=0){U=E,B=X,C=se;let te=null,K=!1,xe=!1;if(E){const ye=ce.get(E);if(ye.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(Q.FRAMEBUFFER,ye.__webglFramebuffer),z.copy(E.viewport),ie.copy(E.scissor),re=E.scissorTest,A.viewport(z),A.scissor(ie),A.setScissorTest(re),N=-1;return}else if(ye.__webglFramebuffer===void 0)de.setupRenderTarget(E);else if(ye.__hasExternalTextures)de.rebindTextures(E,ce.get(E.texture).__webglTexture,ce.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const lt=E.depthTexture;if(ye.__boundDepthTexture!==lt){if(lt!==null&&ce.has(lt)&&(E.width!==lt.image.width||E.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(E)}}const Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(xe=!0);const Pe=ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[X])?te=Pe[X][se]:te=Pe[X],K=!0):E.samples>0&&de.useMultisampledRTT(E)===!1?te=ce.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?te=Pe[se]:te=Pe,z.copy(E.viewport),ie.copy(E.scissor),re=E.scissorTest}else z.copy(Ne).multiplyScalar(J).floor(),ie.copy(_t).multiplyScalar(J).floor(),re=zt;if(se!==0&&(te=F),A.bindFramebuffer(Q.FRAMEBUFFER,te)&&A.drawBuffers(E,te),A.viewport(z),A.scissor(ie),A.setScissorTest(re),K){const ye=ce.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye.__webglTexture,se)}else if(xe){const ye=X;for(let Me=0;Me<E.textures.length;Me++){const Pe=ce.get(E.textures[Me]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,se,ye)}}else if(E!==null&&se!==0){const ye=ce.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ye.__webglTexture,se)}N=-1};function ln(E){const X=ce.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=G.textureFormatReadable(E.format),X.__typeReadable=G.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,se,te,K,xe,ue,ye=0){if(!(E&&E.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(Me=Me[ue]),Me){A.bindFramebuffer(Q.FRAMEBUFFER,Me);try{const Pe=E.textures[ye],lt=Pe.format,it=Pe.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+ye);const ve=ln(Pe);if(ve.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-te&&se>=0&&se<=E.height-K&&Q.readPixels(X,se,te,K,ze.convert(lt),ze.convert(it),xe)}finally{const Pe=U!==null?ce.get(U).__webglFramebuffer:null;A.bindFramebuffer(Q.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,X,se,te,K,xe,ue,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(Me=Me[ue]),Me)if(X>=0&&X<=E.width-te&&se>=0&&se<=E.height-K){A.bindFramebuffer(Q.FRAMEBUFFER,Me);const Pe=E.textures[ye],lt=Pe.format,it=Pe.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+ye);const ve=ln(Pe);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,et),Q.bufferData(Q.PIXEL_PACK_BUFFER,xe.byteLength,Q.STREAM_READ),Q.readPixels(X,se,te,K,ze.convert(lt),ze.convert(it),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Et=U!==null?ce.get(U).__webglFramebuffer:null;A.bindFramebuffer(Q.FRAMEBUFFER,Et);const Ct=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await C0(Q,Ct,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,et),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,xe),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(et),Q.deleteSync(Ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,se=0){const te=Math.pow(2,-se),K=Math.floor(E.image.width*te),xe=Math.floor(E.image.height*te),ue=X!==null?X.x:0,ye=X!==null?X.y:0;de.setTexture2D(E,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,se,0,0,ue,ye,K,xe),A.unbindTexture()},this.copyTextureToTexture=function(E,X,se=null,te=null,K=0,xe=0){let ue,ye,Me,Pe,lt,it,ve,et,Et;const Ct=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(se!==null)ue=se.max.x-se.min.x,ye=se.max.y-se.min.y,Me=se.isBox3?se.max.z-se.min.z:1,Pe=se.min.x,lt=se.min.y,it=se.isBox3?se.min.z:0;else{const Zt=Math.pow(2,-K);ue=Math.floor(Ct.width*Zt),ye=Math.floor(Ct.height*Zt),E.isDataArrayTexture?Me=Ct.depth:E.isData3DTexture?Me=Math.floor(Ct.depth*Zt):Me=1,Pe=0,lt=0,it=0}te!==null?(ve=te.x,et=te.y,Et=te.z):(ve=0,et=0,Et=0);const bt=ze.convert(X.format),qt=ze.convert(X.type);let Ve;X.isData3DTexture?(de.setTexture3D(X,0),Ve=Q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(de.setTexture2DArray(X,0),Ve=Q.TEXTURE_2D_ARRAY):(de.setTexture2D(X,0),Ve=Q.TEXTURE_2D),A.activeTexture(Q.TEXTURE0),A.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(Q.UNPACK_ALIGNMENT,X.unpackAlignment);const tn=A.getParameter(Q.UNPACK_ROW_LENGTH),ct=A.getParameter(Q.UNPACK_IMAGE_HEIGHT),Wt=A.getParameter(Q.UNPACK_SKIP_PIXELS),fn=A.getParameter(Q.UNPACK_SKIP_ROWS),St=A.getParameter(Q.UNPACK_SKIP_IMAGES);A.pixelStorei(Q.UNPACK_ROW_LENGTH,Ct.width),A.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ct.height),A.pixelStorei(Q.UNPACK_SKIP_PIXELS,Pe),A.pixelStorei(Q.UNPACK_SKIP_ROWS,lt),A.pixelStorei(Q.UNPACK_SKIP_IMAGES,it);const Qt=E.isDataArrayTexture||E.isData3DTexture,At=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){const Zt=ce.get(E),kn=ce.get(X),It=ce.get(Zt.__renderTarget),Bn=ce.get(kn.__renderTarget);A.bindFramebuffer(Q.READ_FRAMEBUFFER,It.__webglFramebuffer),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let yi=0;yi<Me;yi++)Qt&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(E).__webglTexture,K,it+yi),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(X).__webglTexture,xe,Et+yi)),Q.blitFramebuffer(Pe,lt,ue,ye,ve,et,ue,ye,Q.DEPTH_BUFFER_BIT,Q.NEAREST);A.bindFramebuffer(Q.READ_FRAMEBUFFER,null),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||ce.has(E)){const Zt=ce.get(E),kn=ce.get(X);A.bindFramebuffer(Q.READ_FRAMEBUFFER,k),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,L);for(let It=0;It<Me;It++)Qt?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Zt.__webglTexture,K,it+It):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Zt.__webglTexture,K),At?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,kn.__webglTexture,xe,Et+It):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,kn.__webglTexture,xe),K!==0?Q.blitFramebuffer(Pe,lt,ue,ye,ve,et,ue,ye,Q.COLOR_BUFFER_BIT,Q.NEAREST):At?Q.copyTexSubImage3D(Ve,xe,ve,et,Et+It,Pe,lt,ue,ye):Q.copyTexSubImage2D(Ve,xe,ve,et,Pe,lt,ue,ye);A.bindFramebuffer(Q.READ_FRAMEBUFFER,null),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else At?E.isDataTexture||E.isData3DTexture?Q.texSubImage3D(Ve,xe,ve,et,Et,ue,ye,Me,bt,qt,Ct.data):X.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ve,xe,ve,et,Et,ue,ye,Me,bt,Ct.data):Q.texSubImage3D(Ve,xe,ve,et,Et,ue,ye,Me,bt,qt,Ct):E.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,xe,ve,et,ue,ye,bt,qt,Ct.data):E.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,xe,ve,et,Ct.width,Ct.height,bt,Ct.data):Q.texSubImage2D(Q.TEXTURE_2D,xe,ve,et,ue,ye,bt,qt,Ct);A.pixelStorei(Q.UNPACK_ROW_LENGTH,tn),A.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ct),A.pixelStorei(Q.UNPACK_SKIP_PIXELS,Wt),A.pixelStorei(Q.UNPACK_SKIP_ROWS,fn),A.pixelStorei(Q.UNPACK_SKIP_IMAGES,St),xe===0&&X.generateMipmaps&&Q.generateMipmap(Ve),A.unbindTexture()},this.initRenderTarget=function(E){ce.get(E).__webglFramebuffer===void 0&&de.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?de.setTextureCube(E,0):E.isData3DTexture?de.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?de.setTexture2DArray(E,0):de.setTexture2D(E,0),A.unbindTexture()},this.resetState=function(){B=0,C=0,U=null,A.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ur{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ux=new Sa(-1,1,1,-1,0,1);class Nx extends dn{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}}const Fx=new Nx;class Ta{constructor(e){this._mesh=new dt(Fx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ux)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ox extends ur{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ss.clone(e.uniforms),this.material=new xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ta(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wd extends ur{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class kx extends ur{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Bx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new tt);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ox(ea),this.copyPass.material.blending=Li,this.timer=new Pm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wd!==void 0&&(o instanceof Wd?i=!0:o instanceof kx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class zx extends ur{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Hx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rr extends ur{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new tt(e.x,e.y):new tt(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const h=new Dn(r,o,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+l,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Dn(r,o,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Hx;this.highPassUniforms=Ss.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ss.clone(ea.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader,premultipliedAlpha:!0,blending:ra,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new Ta(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=rr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=rr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,u=a+c;s.push((o*a+(o+1)*c)/u),r.push(u)}return new xn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}rr.BlurDirectionX=new tt(1,0);rr.BlurDirectionY=new tt(0,1);const Fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Gx extends ur{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ss.clone(Fo.uniforms),this.material=new Sf({name:Fo.name,uniforms:this.uniforms,vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader}),this._fsQuad=new Ta(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===$t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const br=new $;function ai(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;br.copy(e),br[i]=0,br.normalize();const u=.5*o/(o+a),l=1-br.angleTo(n)/c;return Math.sign(br[t])===1?l*u:a/(o+a)+u+u*(1-l)}class _u extends $n{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new $,u=new $,l=new $(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new $,m=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(c.fromArray(h,p),u.copy(c),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),h[p+0]=l.x*Math.sign(c.x)+u.x*r,h[p+1]=l.y*Math.sign(c.y)+u.y*r,h[p+2]=l.z*Math.sign(c.z)+u.z*r,d[p+0]=u.x,d[p+1]=u.y,d[p+2]=u.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[b+0]=ai(_,u,"z","y",r,i),f[b+1]=1-ai(_,u,"y","z",r,t);break;case 1:_.set(-1,0,0),f[b+0]=1-ai(_,u,"z","y",r,i),f[b+1]=1-ai(_,u,"y","z",r,t);break;case 2:_.set(0,1,0),f[b+0]=1-ai(_,u,"x","z",r,e),f[b+1]=ai(_,u,"z","x",r,i);break;case 3:_.set(0,-1,0),f[b+0]=1-ai(_,u,"x","z",r,e),f[b+1]=1-ai(_,u,"z","x",r,i);break;case 4:_.set(0,0,1),f[b+0]=1-ai(_,u,"x","y",r,e),f[b+1]=1-ai(_,u,"y","x",r,t);break;case 5:_.set(0,0,-1),f[b+0]=ai(_,u,"x","y",r,e),f[b+1]=1-ai(_,u,"y","x",r,t);break}}static fromJSON(e){return new _u(e.width,e.height,e.depth,e.segments,e.radius)}}const $d=new Map,xu=new WeakSet,Vx=n=>xu.has(n);function oe(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:r=1}={}){const o=[n,e,t,i,s,r].join("|");let a=$d.get(o);return a||(a=new xi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new Je(i),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),xu.add(a),$d.set(o,a)),a}function ae(n,e,t,i,{r:s=.02}={}){const r=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),o=r>.002?new _u(n,e,t,2,r):new $n(n,e,t);return o.translate(0,e/2,0),new dt(o,i)}function rt(n,e,t,i,s=28){const r=new Xn(n,e,t,s);return r.translate(0,t/2,0),new dt(r,i)}function W(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function or(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Xd=2.4;function Aa(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new Es(t);return i.wrapS=i.wrapT=oa,i.colorSpace=vn,i.anisotropy=8,i}function Ca(n,e){const t=new Je(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function qd(n){return Aa(1024,(e,t)=>{const i=or(n.length*97+n.charCodeAt(3)),s=16,r=t/s;for(let o=0;o<s;o++){let a=-i()*t*.5;for(;a<t;){const c=t*(.35+i()*.35);e.fillStyle=Ca(n,(i()-.5)*.09),e.fillRect(a,o*r,c,r),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,o*r,1.5,r),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const l=o*r+i()*r;e.beginPath(),e.moveTo(a,l),e.lineTo(a+c,l+(i()-.5)*3),e.stroke()}a+=c}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,o*r,t,1.5)}})}function Yd(n,e,t){return Aa(512,(i,s)=>{const r=or(e*31+n.charCodeAt(2)),o=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let c=0;c<e;c++)i.fillStyle=Ca(n,(r()-.5)*.05),i.fillRect(a*o+2,c*o+2,o-4,o-4)})}function Wx(){return Aa(512,(n,e)=>{const t=or(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,r=e/i;for(let o=0;o<i;o++){const a=o%2?s/2:0;for(let c=-s;c<e+s;c+=s)n.fillStyle=Ca("#9b958c",(t()-.5)*.08),n.fillRect(c+a+1.5,o*r+1.5,s-3,r-3)}})}function $x(){return Aa(512,(n,e)=>{const t=or(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Ca("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}const Kd={paving:Wx,grass:$x,oak:()=>qd("#c7a47c"),walnut:()=>qd("#94705a"),tile:()=>Yd("#d5dade",4,"#aab0b8"),stone:()=>Yd("#a2a7ae",3,"#7c828b")},Oo=new Map;function Xx(n){const e=Kd[n]?n:"oak";return Oo.has(e)||(Oo.set(e,new xi({map:Kd[e](),roughness:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"?.95:.75})),xu.add(Oo.get(e))),Oo.get(e)}function qx(n,e){const t=new Ui(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let o=0;o<i.count;o++)s.setXY(o,i.getX(o)/Xd,i.getZ(o)/Xd);const r=new dt(t,Xx(e));return r.receiveShadow=!0,r}const Js=.2,Nf=.1,Zd=.14,qs=1e-4,Jd=.15,jd=.05,Yx=.28,Sr=n=>Math.round(n*1e3);function Kx(n){const e=new Map,t=(a,c)=>{const u=`${a}:${Sr(c)}`;return e.has(u)||e.set(u,{axis:a,c,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const c=a.from[1]===a.to[1],u=c?`x:${Sr(a.from[1])}`:`z:${Sr(a.from[0])}`,l=e.get(u);if(!l)continue;const h=c?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];l.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of e.values()){const c=[...new Set([...a.edges,...a.openings].flatMap(l=>[Sr(l.a),Sr(l.b)]))].sort((l,h)=>l-h).map(l=>l/1e3),u=[];for(let l=0;l<c.length-1;l++){const h=(c[l]+c[l+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:c[l],b:c[l+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},g=u[u.length-1];g&&Math.abs(g.b-f.a)<qs&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:u.push(f)}u.forEach((l,h)=>{l.freeA=!(u[h-1]&&Math.abs(u[h-1].b-l.a)<qs),l.freeB=!(u[h+1]&&Math.abs(u[h+1].a-l.b)<qs)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",r=a=>(a.kind==="exterior"?Js:Nf)/2,o=(a,c)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-c)<qs&&u.a-qs<=a.c&&a.c<=u.b+qs);for(const a of i)a.extA=a.freeA?Math.max(0,...o(a,a.a).map(r)):0,a.extB=a.freeB?Math.max(0,...o(a,a.b).map(r)):0;return i}function Zx(n){const e=[];for(const{x:i,z:s,w:r,d:o}of n){const a=[[i,s,i+r,s,"h",-1],[i,s+o,i+r,s+o,"h",1],[i,s,i,s+o,"v",-1],[i+r,s,i+r,s+o,"v",1]];for(const[c,u,l,h,d,f]of a){const g=d==="h"?u:c;let _=[[d==="h"?c:u,d==="h"?l:h]];for(const m of n){if(!(d==="h"?f<0?Math.abs(m.z+m.d-g)<1e-6:Math.abs(m.z-g)<1e-6:f<0?Math.abs(m.x+m.w-g)<1e-6:Math.abs(m.x-g)<1e-6))continue;const[b,P]=d==="h"?[m.x,m.x+m.w]:[m.z,m.z+m.d];_=_.flatMap(([M,R])=>[[M,Math.min(R,b)],[Math.max(M,P),R]].filter(([w,O])=>O-w>1e-6))}for(const[m,p]of _)e.push(d==="h"?[m,g,p,g]:[g,m,g,p])}}return e}function Jx(n,e=n.levels[0]){const t=new kt,i=[],s=e.wallHeight,r=Math.min(n.interiorWallHeight,s),o=n.roomParts.filter(x=>x.level===e.id),a=n.openings.filter(x=>x.level===e.id),{minX:c,minZ:u,maxX:l,maxZ:h}=e.bounds;if(e.elevation===0){const x=ae(l-c+.7,.3,h-u+.7,oe("#141927",{rough:.9}),{r:.12});W(x,(c+l)/2,-.305,(u+h)/2),x.receiveShadow=!0,t.add(x)}else{const x=oe("#1d2232",{rough:.9});for(const S of o){const I=ae(S.w+Js,sa-.01,S.d+Js,x,{r:0});W(I,S.x+S.w/2,-sa,S.z+S.d/2),I.receiveShadow=!0,t.add(I)}}for(const x of o){const S=qx(x,x.floor);S.userData={kind:"room",id:x.id},i.push(S),t.add(S)}const d=new ui({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:li}),f=r+.06;for(const x of new Set(o.filter(S=>S.active===!1).map(S=>S.id))){const S=o.filter(I=>I.id===x);for(const I of S){const F=new dt(new Ui(I.w,I.d),d);F.rotation.x=-Math.PI/2,F.position.set(I.x+I.w/2,f+.002,I.z+I.d/2),F.renderOrder=5,t.add(F)}for(const[I,F,k,L]of Zx(S)){const B=Math.hypot(k-I,L-F),C=new dt(new Ui(B,f),d);C.position.set((I+k)/2,f/2+.002,(F+L)/2),F===L?C.rotation.y=0:C.rotation.y=Math.PI/2,C.renderOrder=5,t.add(C)}}const g=oe("#e7e3db",{rough:.95}),_=oe("#262b3a",{rough:.8}),m=[g,g,_,g,g,g],p=new ui({colorWrite:!1,depthWrite:!1}),b=new xi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),P=oe("#2c3142",{rough:.6}),M=(x,S,I,F,k,L,B=m,C=t)=>{const U=I-S,N=x.axis==="x"?new $n(U,k-F,L):new $n(L,k-F,U),V=new dt(N,B),z=(S+I)/2;return V.position.set(x.axis==="x"?z:x.c,(F+k)/2,x.axis==="x"?x.c:z),V.castShadow=V.receiveShadow=!0,C.add(V),V},R=new Map,w=(x,S)=>{const I=`${x},${S}`;if(!R.has(I)){const F={nx:x,nz:S,tall:new kt,curb:new kt,near:null,up:1};t.add(F.tall,F.curb),R.set(I,F)}return R.get(I)},O=o.filter(x=>!x.outdoor);for(const x of Kx({roomParts:O,openings:a})){const S=x.kind==="exterior",I=S?Js:Nf,F=x.a-x.extA,k=x.b+x.extB,L=x.opening?.type;let B=t;if(S&&L!=="open"){const U=(N,V)=>{const z=M(x,F,k,N,V,I+.02,p,t);z.receiveShadow=!1};L==="window"?(U(0,x.opening.sill),U(Math.min(x.opening.head,s),s+.05)):U(0,s+.05)}if(S){const U=w(x.axis==="z"?-x.inside:0,x.axis==="x"?-x.inside:0);L!=="door"&&M(x,F,k,0,Zd,I,m,U.curb),B=U.tall}if(L==="door"||L==="open")continue;const C=S?s:r;if(L==="window"&&S){const{sill:U,head:N}=x.opening;M(x,F,k,0,U,I,m,B),M(x,F,k,Math.min(N,s),s,I,m,B);const V=M(x,F,k,U,N,.03,b,B);V.castShadow=!1;const z=.05,ie=[[F,F+z,U,N],[k-z,k,U,N],[F,k,U,U+z],[F,k,N-z,N]];k-F>1.2&&ie.push([(F+k)/2-z/2,(F+k)/2+z/2,U,N]);for(const[re,Le,De,$e]of ie)M(x,re,Le,De,$e,.07,P,B);continue}L!=="window"&&(M(x,F,k,0,C,I,m,B),!S&&r<s&&(M(x,F,k,r,s,.04,p).receiveShadow=!1))}for(const x of O){const S=new dt(new $n(x.w+Js,.06,x.d+Js),p);S.position.set(x.x+x.w/2,s+.03,x.z+x.d/2),S.castShadow=!0,t.add(S)}const y=Zd/s,v=x=>{const S=x.up===0;x.curb.visible=S,x.tall.visible=!S,x.tall.scale.y=y+(1-y)*x.up*x.up*(3-2*x.up)};return{group:t,floors:i,glass:b,view(x,S){for(const I of R.values()){const F=I.nx*x+I.nz*S;I.near===null?(I.near=F>Jd,I.up=I.near?0:1,v(I)):I.near=F>Jd+(I.near?-jd:jd)}},update(x){let S=!1,I=!1;for(const F of R.values()){const k=F.near?0:1;if(F.up===k)continue;const L=x/Yx;F.up=k>F.up?Math.min(k,F.up+L):Math.max(k,F.up-L),v(F),F.up===k?I=!0:S=!0}return S?"moving":I?"stopped":null}}}const ds="#a98459",Ys="#5a4334",es="#eceae5",wn="#1b1c21",wr="#9a9fa8",cn=(...n)=>{const e=new kt;return e.add(...n.flat().filter(Boolean)),e};function ta(n,e=.75){return`#${new Je(n).multiplyScalar(e).getHexString()}`}function Ei(n,e,t,i,s=.06,r=.022){const o=[];for(const a of[-1,1])for(const c of[-1,1])o.push(W(rt(r,r*.8,t,i,10),a*(n/2-s),0,c*(e/2-s)));return o}function Qd(n,e,t,i){const s=oe(t,{rough:1}),r=oe(ta(t,.82),{rough:1}),o=.2,a=n-o*2,c=[...Ei(n,e,.1,oe(wn,{rough:.5}),.08),W(ae(n,.2,e,r,{r:.05}),0,.1,0),W(ae(a,.52,.24,r,{r:.09}),0,.3,-e/2+.12)];for(const l of[-1,1])c.push(W(ae(o,.36,e,r,{r:.08}),l*(n/2-o/2),.3,0));const u=a/i;for(let l=0;l<i;l++){const h=-a/2+u*(l+.5);c.push(W(ae(u-.02,.17,e-.3,s,{r:.06}),h,.3,.1));const d=W(ae(u-.04,.36,.16,s,{r:.07}),h,.46,-e/2+.3);d.rotation.x=-.14,c.push(d)}return cn(c)}function eh(n=wn){const e=oe(n,{rough:.7}),t=W(ae(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,cn(...Ei(.42,.42,.44,e,.04,.015),W(ae(.44,.05,.44,e,{r:.02}),0,.42,0),t)}function hs(n,e,t,i,s,r){const o=[];for(let a=1;a<s;a++)o.push(W(ae(.008,e,.006,r,{r:0}),-n/2+n/s*a,t,i));return o}const Ff={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=cn(W(ae(n[0],.016,n[1],oe(e,{rough:1}),{r:.006}),0,0,0),W(ae(n[0]-.24,.018,n[1]-.24,oe(ta(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Qd(n,.95,e,n>2?3:2),i=W(ae(.36,.36,.12,oe("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Qd(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=oe(ds,{rough:.6});return cn(W(ae(n,.04,.58,e,{r:.015}),0,.36,0),W(ae(n-.16,.02,.44,oe(wn,{rough:.5}),{r:.008}),0,.14,0),...Ei(n,.58,.36,oe(wn,{rough:.5}),.07,.015),W(ae(.24,.035,.17,oe("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),W(rt(.05,.04,.09,oe(es,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new xi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return cn(W(ae(n,.36,.4,oe(Ys,{rough:.6}),{r:.015}),0,.1,0),...Ei(n,.4,.1,oe(wn),.08,.015),...hs(n,.3,.13,.2,3,oe(wn)),W(ae(e+.03,t+.03,.035,oe(wn,{rough:.4}),{r:.008}),0,.72,-.15),W(ae(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),W(ae(.5,.07,.09,oe("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return cn(W(ae(n,.36,.4,oe(Ys,{rough:.6}),{r:.015}),0,.1,0),...Ei(n,.4,.1,oe(wn),.08,.015),...hs(n,.3,.13,.2,3,oe(wn)))},sideboard({width:n=1.6}){return cn(...Ei(n,.42,.16,oe(wn),.07,.015),W(ae(n,.6,.42,oe(ds,{rough:.6}),{r:.015}),0,.16,0),...hs(n,.54,.19,.21,4,oe(Ys)),W(rt(.07,.05,.26,oe("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),W(ae(.3,.05,.2,oe("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=oe("#b48d63",{rough:.55}),s=cn(W(ae(n,.05,.95,i,{r:.02}),0,.71,0),...Ei(n,.95,.71,oe(wn,{rough:.5}),.1,.028),W(rt(.16,.1,.07,oe(es,{rough:.4})),0,.76,0)),r=Math.ceil(e/2);for(let o=0;o<e;o++){const a=o<r?1:-1,c=o<r?o:o-r,u=o<r?r:e-r,l=eh("#2b2e37");l.position.set(-n/2+n/u*(c+.5),0,a*(.95/2+.12)),l.rotation.y=a>0?Math.PI:0,s.add(l)}return s},island({width:n=2,stools:e=3}){const t=cn(W(ae(n-.12,.88,.62,oe("#39424f",{rough:.7}),{r:.015}),0,0,-.04),W(ae(n,.05,.86,oe("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(cn(W(rt(.16,.16,.012,oe(wn,{rough:.4})),s,0,.62),W(rt(.015,.015,.64,oe(wr,{rough:.3,metal:.8}),10),s,0,.62),W(rt(.17,.15,.05,oe("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=oe("#e4e1da",{rough:.6}),i=oe("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),r=cn(W(ae(n,.86,.6,t,{r:.008}),0,0,0),...hs(n,.78,.06,.3,s,i),W(ae(n+.02,.04,.63,oe("#33363d",{rough:.35}),{r:.008}),0,.86,.005),W(ae(.58,.012,.5,oe("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),W(ae(.5,.012,.38,oe(wr,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),W(rt(.015,.015,.24,oe(wr,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&r.add(W(ae(n,.72,.35,t,{r:.008}),0,1.48,-.125),...hs(n,.66,1.51,.05,s,i),W(ae(.7,.1,.42,oe("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),r},fridge(){const n=oe("#c5c9d0",{rough:.35,metal:.5});return cn(W(ae(.7,1.92,.68,n,{r:.025}),0,0,0),W(ae(.66,.008,.005,oe("#7c8088"),{r:0}),0,1.25,.34),W(ae(.02,.5,.03,oe("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),W(ae(.02,.4,.03,oe("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=oe("#f1efea",{rough:1}),s=cn(W(ae(n+.1,.26,2.1+.04,oe(Ys,{rough:.7}),{r:.03}),0,.04,0),W(ae(n+.16,1.02,.1,oe(ta(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),W(ae(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),W(ae(n+.05,.13,2.1*.63,oe(e,{rough:1}),{r:.06}),0,.4,2.1*.17),W(ae(n+.06,.05,.3,oe(ta(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const r of[-1,1]){const o=W(ae(n/2-.14,.13,.42,i,{r:.06}),r*n/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return cn(W(ae(.46,.44,.4,oe(ds,{rough:.6}),{r:.015}),0,.06,0),...Ei(.46,.4,.06,oe(wn),.06,.014),W(ae(.4,.006,.005,oe(Ys),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=cn(...Ei(n,.45,.1,oe(wn),.06,.015),W(ae(n,.74,.45,oe(es,{rough:.6}),{r:.015}),0,.1,0),W(rt(.09,.07,.18,oe("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(W(ae(n-.06,.006,.005,oe("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=or(Math.round(n*1e3)),t=[oe("#3f7d52",{rough:.9}),oe("#4f9462",{rough:.9}),oe("#35694a",{rough:.9})],i=cn(W(rt(.17,.12,.3,oe("#d7d0c4",{rough:.8})),0,0,0),W(rt(.15,.15,.02,oe("#3a2c22",{rough:1})),0,.285,0),W(rt(.015,.02,n*.55,oe("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let r=0;r<s;r++){const o=r/(s-1),a=.5+o*(n-.62),c=.28*Math.sin(Math.PI*(.25+o*.7)),u=e()*Math.PI*2,l=new dt(new pu(.13+e()*.1,1),t[r%3]);l.position.set(Math.cos(u)*c*e(),a,Math.sin(u)*c*e()),l.scale.y=.75+e()*.3,i.add(l)}return i},vanity({width:n=1}){const e=new xi({color:"#b9c7dc",roughness:.12,metalness:.9});return cn(W(ae(n,.62,.48,oe(ds,{rough:.6}),{r:.012}),0,.2,0),...hs(n,.56,.23,.24,2,oe(Ys)),W(ae(n+.03,.04,.5,oe(es,{rough:.25}),{r:.012}),0,.82,0),W(rt(.19,.15,.1,oe(es,{rough:.2})),0,.86,.02),W(rt(.012,.012,.2,oe(wr,{rough:.2,metal:.9}),10),0,.86,-.18),W(ae(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return cn(W(ae(1.7,.56,.78,oe(es,{rough:.25}),{r:.1}),0,0,0),W(ae(1.5,.02,.58,oe("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),W(rt(.014,.014,.2,oe(wr,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=oe(es,{rough:.25}),e=W(rt(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=W(rt(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,cn(W(ae(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4}){const e=eh("#2b2e37");return e.position.z=.5,e.rotation.y=Math.PI,cn(W(ae(n,.04,.65,oe(ds,{rough:.55}),{r:.012}),0,.72,0),...Ei(n,.65,.72,oe(wn),.06,.02),W(ae(.56,.34,.025,oe(wn,{rough:.3}),{r:.008}),0,.86,-.18),W(ae(.2,.1,.12,oe(wn),{r:.008}),0,.76,-.18),e)},wardrobe({width:n=1.6,height:e=2.1}){return cn(W(ae(n,e,.6,oe(es,{rough:.6}),{r:.015}),0,0,0),...hs(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),oe("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=or(Math.round(n*100+e*7)),i=oe(ds,{rough:.6}),s=cn(W(ae(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(W(ae(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const r=Math.round(e/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){const c=(e-.03)*(a/r);if(s.add(W(ae(n,.03,.32,i,{r:0}),0,c,0)),a===r)break;let u=-n/2+.06;for(;u<n/2-.12;){const l=.03+t()*.04,h=.2+t()*.1;s.add(W(ae(l,h,.2,oe(o[Math.floor(t()*o.length)],{rough:.9}),{r:0}),u+l/2,c+.03,0)),u+=l+.004,t()<.12&&(u+=.12)}}return s},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,r=e/i,o=oe("#d9d4cb",{rough:.9}),a=oe(ds,{rough:.6}),c=new kt;for(let f=0;f<i;f++){const g=e/2-r*(f+.5);c.add(W(ae(n,s*f+s-.03,r,o,{r:0}),0,0,g)),c.add(W(ae(n+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const u=oe(wn,{rough:.5}),l=Math.atan2(t,e),h=Math.hypot(t,e),d=W(ae(.04,.04,h,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=l,c.add(d);for(const f of[.1,.5,.9])c.add(W(ae(.025,.9,.025,u,{r:0}),n/2-.03,t*f,e/2-e*f));return c}},pa=Object.keys(Ff);function jx(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];default:return[.6,.6]}}function Qx(n){const e=new kt;for(const t of n){const i=Ff[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=Xi.degToRad(t.rot||0);const r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),e.add(s)}return e}const ml=n=>n==null?[]:Array.isArray(n)?n:[n],gl=n=>n.split(".")[1]||"",ey=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),ty={s:1,sec:1,min:60,h:3600};function th(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function ny(n){const e=un(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},r=new Map;for(const[m,p]of Object.entries(s))p?.device_id&&r.set(p.device_id,[...r.get(p.device_id)||[],m]);const o=m=>s[m]?.device_id?r.get(s[m].device_id)||[]:[],a=m=>s[m]?.translation_key,c=new Map,u=Object.keys(i).filter(m=>m.startsWith("automation.")),l=await Promise.all(u.map(m=>e.callWS?.({type:"automation/config",entity_id:m}).then(p=>[m,p?.config],()=>[m,null])));let h=null;if(l.some(([,m])=>m&&JSON.stringify(m).includes('"device_id"')))try{h=new Map((await e.callWS({type:"config/entity_registry/list"})).map(m=>[m.id,m.entity_id]))}catch{h=new Map}const f=m=>typeof m!="string"?null:m.includes(".")?m:h?.get(m)||null,g=m=>ml(m).map(f).filter(Boolean),_=(m,p)=>{const b=m.action??m.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...g(m.target?.entity_id),...g(m.entity_id),...g(m.data?.entity_id)].includes(p):m.type==="turn_off"&&f(m.entity_id)===p};for(const[m,p]of l){if(!p)continue;const b=ml(p.actions??p.action).filter(P=>P&&P.enabled!==!1);for(const P of ml(p.triggers??p.trigger)){if(!P||P.enabled===!1)continue;const M=P.trigger??P.platform;if(M==="state"&&String(P.to)==="on"||M==="device"&&P.type==="turned_on")for(const w of g(P.entity_id)){const O=b.findIndex(x=>_(x,w));if(O<0)continue;const y=th(P.for);let v=null;if(y)v={mode:"for",delay:y};else{const x=b.slice(0,O).filter(S=>S.delay!=null).reduce((S,I)=>S+(th(I.delay)??NaN),0);x>0&&(v={mode:"delay",delay:x})}v&&c.set(w,[...c.get(w)||[],{...v,automation:m,name:i[m]?.attributes?.friendly_name||p.alias||m}])}}}for(const m of n.lights){const p=m.link?.service==="homeassistant"?m.link.id:null;if(!p)continue;const b=o(p),P=gl(p),M=(x,S)=>b.find(I=>a(I)===x)||(i[S]?S:null),R={entity:p,autos:c.get(p)||[]},w=M("auto_off_at",`sensor.${P}_auto_off_at`);w&&(R.tplink={at:w,enabled:M("auto_off_enabled",`switch.${P}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${P}_turn_off_in`)});const O=b.filter(x=>x.startsWith("number.")&&/timer|countdown/i.test(`${x} ${s[x]?.name||""}`)),y=(x,S)=>{let I=0;for(;I<x.length&&x[I]===S[I];)I++;return I},v=O.sort((x,S)=>y(gl(S),P)-y(gl(x),P))[0];v&&(R.countdown=v),(R.tplink||R.countdown||R.autos.length)&&t.set(m.id,R)}return t}function iy(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!ey(s))return null;const r=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const c=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);c>t&&r.push({ends:c,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const c=e[n.countdown],u=Number(c?.state)*(ty[c?.attributes?.unit_of_measurement]||1);if(u>0){const l=Date.parse(c.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),l>t&&r.push({ends:l,total:d,how:"Timer"})}}for(const c of n.autos){const u=e[c.automation];if(!u||u.state!=="on")continue;let l=null;if(c.mode==="for")l=Date.parse(s.last_changed)+c.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(l=h+c.delay*1e3)}l>t&&r.push({ends:l,total:c.delay,how:c.name})}if(!r.length)return null;const o=r.sort((c,u)=>c.ends-u.ends)[0],a=(o.ends-t)/1e3;return{left:a,total:Math.max(o.total,a),how:o.how}}function Of(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function sy(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=r=>String(r).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function vl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function ry(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const r=new Map;let o=!1;const a=async()=>{try{s=await ny(n)}catch{s=new Map}o||e?.(s)};a();const c=setInterval(a,600*1e3),u=setInterval(()=>{const l=un()?.states;if(!l||!s.size)return;const h=new Map;for(const[d,f]of s){const g=iy(f,l,Date.now(),r);g&&h.set(d,g)}t?.(h)},i);return()=>{o=!0,clearInterval(u),clearInterval(c)}}const ko=128,oy=.024;function ay(){const n=document.createElement("canvas");n.width=n.height=ko;const e=n.getContext("2d"),t=new Es(n);t.colorSpace=vn;const i=new fa(new Yr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(oy),i.renderOrder=11,i.visible=!1;let s="";function r(o){const a=Math.max(0,Math.min(1,o.left/(o.total||o.left||1))),c=Of(o.left),u=o.left<60,l=`${c}|${Math.round(a*240)}|${u}`;if(l===s)return!1;s=l;const h=ko/2;return e.clearRect(0,0,ko,ko),e.beginPath(),e.arc(h,h,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(h,h,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${c.length>3?30:36}px system-ui, sans-serif`,e.fillText(c,h,h-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",h,h+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:r}}const ly=new URL("media/tv-film.mp4",document.baseURI).href;class cy{constructor(){const e=document.createElement("video");e.src=ly,e.muted=!0,e.loop=!0,e.playsInline=!0,e.preload="auto",e.crossOrigin="anonymous",this.video=e,this.texture=new mm(e),this.texture.colorSpace=vn,this.color=new Je("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const t=()=>{this.fresh=!0,this.playing&&(this.cb=e.requestVideoFrameCallback?.(t))};this.onFrame=t}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const e=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||e-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=e,e>this.sampleAt&&this.video.readyState>=2){this.sampleAt=e+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,r=0,o=0;for(let c=0;c<i.length;c+=4)s+=i[c],r+=i[c+1],o+=i[c+2];const a=i.length/4;this.color.setRGB(s/a/255,r/a/255,o/a/255,vn).multiplyScalar(1.6)}catch{}}return!0}}const Er=[[2200,new Je("#ff9438")],[3e3,new Je("#ffbd7a")],[4200,new Je("#ffe2c2")],[6500,new Je("#dfe9ff")]];function uy(n,e=new Je){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<Er.length-1;i++){const[s,r]=Er[i],[o,a]=Er[i+1];if(t<=o)return e.copy(r).lerp(a,(t-s)/(o-s))}return e.copy(Er[Er.length-1][1])}function na(n,e=new Je){return n.color?e.set(n.color):uy(n.temp,e)}const zi="#23262e";function Ut(){return new xi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ks(n,e){const t=new Ef(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function gn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:r=0}={}){const o=new ba(16777215,0,i,2);return o.position.set(s,e,r),t&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=n,o.userData.canShadow=o.castShadow,o}const dy={ceiling(n,e){const t=n.y??e-.14;return{parts:[W(rt(.012,.012,e-t-.05,oe(zi),8),0,t+.05,0)],glow:[W(rt(.27,.27,.055,Ut(),40),0,t,0)],lights:[Ks(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new dt(new is(.17,32,20),Ut());return i.position.set(0,t,0),{parts:[W(rt(.006,.006,e-t-.15,oe(zi),6),0,t+.15,0),W(rt(.04,.05,.05,oe(zi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[Ks(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>W(rt(.055,.045,.1,Ut(),20),s,t-.05,0));return{parts:[W(ae(.95,.03,.05,oe(zi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[Ks(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=rt(.14,.19,.3,Ut(),32);return{parts:[W(rt(.15,.16,.025,oe(zi,{rough:.4,metal:.5})),0,0,0),W(rt(.011,.011,1.3,oe(zi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[W(e,0,1.28,0)],lights:[gn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[W(rt(.065,.075,.02,oe(zi,{rough:.4,metal:.5})),0,e,0),W(rt(.01,.01,.18,oe(zi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[W(rt(.085,.125,.17,Ut(),28),0,e+.18,0)],lights:[gn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(gn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[W(ae(t,.022,.022,Ut(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=oe("#c9a25a",{rough:.28,metal:.85}),s=Ut(),r=[W(rt(.008,.008,e-t-.12,i,8),0,t+.12,0),W(rt(.07,.03,.06,i,20),0,e-.06,0),W(new dt(new is(.075,24,16),i),0,t+.05,0),W(rt(.02,.05,.12,i,16),0,t-.1,0)],o=new dt(new mi(.4,.008,8,64),i);o.rotation.x=Math.PI/2,r.push(W(o,0,t-.02,0));const a=[],c=6;for(let u=0;u<c;u++){const l=u/c*Math.PI*2,h=Math.cos(l)*.4,d=Math.sin(l)*.4,f=ae(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-l,r.push(W(f,0,t+.03,0)),r.push(W(rt(.028,.02,.05,i,14),h,t+.03,d));const g=new dt(new is(.038,16,12),s);g.scale.y=1.35,a.push(W(g,h,t+.12,d))}for(let u=0;u<12;u++){const l=(u+.5)/12*Math.PI*2,h=new dt(new mu(.022),s);h.scale.y=1.8,a.push(W(h,Math.cos(l)*.4,t-.09,Math.sin(l)*.4))}return{parts:r,glow:a,lights:[gn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=oe("#b8925a",{rough:.35,metal:.75});return{parts:[W(ae(.07,.16,.02,t,{r:.006}),0,e-.08,.11),W(ae(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[W(rt(.05,.05,.2,Ut(),24),0,e-.1,.2)],lights:[gn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),gn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(gn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:o,z:.35}))}return{parts:[W(ae(t,.045,.04,oe("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[W(ae(t-.02,.014,.012,Ut(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=oe("#1d1f24",{rough:.45,metal:.4}),r=Math.max(2,Math.round(i/.55)),o=[W(ae(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let l=0;l<r;l++){const h=-i/2+i/r*(l+.5);o.push(W(rt(.008,.008,.05,s,8),h,t-.085,0)),o.push(W(rt(.035,.04,.12,s,18),h,t-.2,0)),a.push(W(rt(.03,.03,.006,Ut(),18),h,t-.206,0))}const c=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let l=0;l<c;l++){const h=-i/2+i/c*(l+.5),d=Ks((n.intensity??18)/c,t-.22);d.position.x=h,d.target.position.x=h,l>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:o,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(gn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[W(ae(i,.02,.07,oe("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[W(ae(i-.02,.008,.05,Ut(),{r:.002}),0,t-.026,0)],lights:r,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(gn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[W(ae(i,.1,.035,oe("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),W(ae(i,.02,.16,oe("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[W(ae(i-.04,.012,.012,Ut(),{r:.003}),0,t+.03,-.02)],lights:r,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=oe("#2b2e33",{rough:.55,metal:.35});return{parts:[W(rt(.05,.06,.5,t,20),0,e,0),W(rt(.075,.075,.025,t,24),0,e+.58,0)],glow:[W(rt(.052,.052,.08,Ut(),20),0,e+.5,0)],lights:[gn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[W(rt(.065,.065,.012,oe("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[W(rt(.047,.047,.006,Ut(),24),0,t-.017,0)],lights:[Ks(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=oe("#b8925a",{rough:.3,metal:.8}),s=ae(.02,.02,.14,i,{r:.006});return{parts:[W(ae(.06,.08,.015,i,{r:.006}),0,e-.04,.11),W(s,0,e-.01,.18),W(ae(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[W(ae(t-.04,.006,.03,Ut(),{r:.002}),0,e-.021,.255)],lights:[gn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[W(ae(.12,.07,.015,oe("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[W(ae(.09,.012,.01,Ut(),{r:.003}),0,e-.026,.118)],lights:[gn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[W(rt(.075,.075,.012,oe("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[W(rt(.055,.055,.014,Ut(),24),0,e+.001,0)],lights:[gn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=oe("#1f2125",{rough:.5,metal:.4}),i=rt(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[W(ae(.06,.16,.02,t,{r:.006}),0,e-.08,.11),W(ae(.03,.03,.1,t,{r:.006}),0,e+.02,.16),W(ae(.17,.02,.17,t,{r:.004}),0,e-.3,.27),W(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,r])=>W(ae(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+r*.078))],glow:[W(ae(.13,.22,.13,Ut(),{r:.01}),0,e-.27,.27)],lights:[gn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=oe("#1d1f24",{rough:.5}),s=[W(rt(.12,.12,.025,i,28),0,e-.025,0)],r=[],o=Ut(),a=[0,.18,.08,.26,.12];return a.forEach((c,u)=>{const l=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(l)*h,f=Math.sin(l)*h,g=t+.15-c;s.push(W(rt(.004,.004,e-g-.07,i,6),d,g+.07,f)),r.push(W(new dt(new is(.075,24,16),o),d,g,f))}),{parts:s,glow:r,lights:[gn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new dt(new mi(i,.022,12,96),Ut());s.rotation.x=Math.PI/2;const r=[];for(let o=0;o<3;o++){const a=o/3*Math.PI*2;r.push(W(rt(.003,.003,e-t,oe("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:r,glow:[W(s,0,t,0)],lights:[gn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=oe("#2a2c30",{rough:.45,metal:.5}),i=new kt;i.add(W(ae(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(W(ae(.2,.13,.01,Ut(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],r=Ks(n.intensity??14,e-.1);return r.position.z=.3,r.target.position.set(0,0,3.2),{parts:[W(ae(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[r],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=oe("#eceef0",{rough:.35}),i=oe("#18191d",{rough:.6}),s=new dt(new mi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const r=new dt(new mi(.045,.008,8,40),Ut());return{parts:[W(ae(.24,.36,.1,t,{r:.03}),0,e-.18,.16),W(ae(.19,.3,.004,i,{r:.02}),0,e-.15,.211),W(s,.17,e-.06,.16),W(ae(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[W(r,0,e+.02,.215)],lights:[gn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){const e=oe(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=oe("#1b2633",{rough:.08,metal:.4}),i=oe("#141518",{rough:.8}),s=oe("#b9bdc3",{rough:.3,metal:.85}),r=[W(ae(1.86,.5,4.6,e,{r:.16}),0,.2,0),W(ae(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),W(ae(1.5,.06,2,e,{r:.03}),0,1.11,-.3),W(ae(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),W(ae(1.66,.12,.04,oe("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),W(ae(1.66,.06,.04,oe("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const c of[-1,1]){for(const u of[-1,1]){const l=rt(.34,.34,.24,i,28);l.geometry.translate(0,-.12,0),l.rotation.z=Math.PI/2,r.push(W(l,c*.82,.34,u*1.45));const h=rt(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,r.push(W(h,c*.95,.34,u*1.45))}r.push(W(ae(.08,.06,.2,e,{r:.02}),c*.95,.78,.55))}const o=ae(.02,.09,.14,Ut(),{r:.01}),a=ae(1.2,.015,.02,Ut(),{r:.006});return{parts:r,glow:[W(o,-.935,.66,-1.5),W(a,0,.74,.7)],lights:[gn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=oe(n.color||"#d8cbb8",{rough:.95}),r=rt(.014,.014,t+.2,oe("#2a2b2f",{rough:.4,metal:.6}),10);r.geometry.translate(0,-(t+.2)/2,0),r.rotation.z=Math.PI/2;const o=u=>{const l=new kt,h=8,d=t/2/h;for(let f=0;f<h;f++){const g=(f+.5)*d*-u;l.add(W(ae(d*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return l.position.x=u*t/2,l.userData.anim=!0,l},a=o(-1),c=o(1);return{parts:[W(r,0,i+.02,.2),a,c],glow:[],lights:[],cover:u=>{const l=1-.82*u;a.scale.x=l,c.scale.x=l},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=oe("#e6e4df",{rough:.5}),r=oe("#d9d7d1",{rough:.55}),o=.06,a=Math.max(1,Math.round(i/o)),c=new kt;c.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=W(ae(e,o-.008,.02,r,{r:.006}),0,t-.18-(h+1)*o,.2);u.push(d),c.add(d)}const l=W(ae(e,.035,.03,s,{r:.008}),0,0,.2);return c.add(l),{parts:[W(ae(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),W(ae(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),W(ae(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),c],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,g)=>{f.visible=g<d}),l.position.y=t-.18-d*o-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[W(ae(.085,.125,.012,oe("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[W(ae(.032,.062,.014,Ut(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=oe("#3a3d44",{rough:.6});return{parts:[W(ae(.075,.12,.012,oe("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),W(ae(.03,.028,.004,t,{r:.003}),0,e+.014,.118),W(ae(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[W(ae(.012,.012,.006,Ut(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=oe("#9aa0a8",{rough:.35,metal:.7}),s=new kt;for(let r=0;r<4;r++){const o=W(ae(.62,.012,.13,oe("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new kt;a.add(o),a.rotation.y=r*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[W(rt(.012,.012,e-t-.12,i,8),0,t+.12,0),W(rt(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[W(new dt(new is(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ut()),0,t+.04,0)],lights:n.hasLight===!1?[]:[gn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=oe("#1c1e22",{rough:.55}),r=oe("#2c3036",{rough:.45,metal:.3}),o=(_,m,p,b,P)=>{const M=new dt(_,m);return M.position.set(p,b,P),M},a=(_,m,p,b=r)=>o(new mi(_,m,6,48),b,0,t,p),c=o(new Xn(i,i,.11,48,1,!0),s,0,t,0);c.rotation.x=Math.PI/2,c.material=s.clone(),c.material.side=li;const u=_=>Array.from({length:8},(m,p)=>{const b=o(new Xn(.0025,.0025,i*2-.01,4),r,0,t,_);return b.rotation.z=p*Math.PI/8,b}),l=o(new Xn(.065,.075,.07,28),s,0,t,-.085);l.rotation.x=Math.PI/2;const h=o(new Xn(.035,.035,.008,24),oe("#3a3e46",{rough:.4,metal:.4}),0,t,.06);h.rotation.x=Math.PI/2;const d=new kt;for(let _=0;_<3;_++){const m=new kt;m.add(W(ae(.12,.075,.006,oe("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),m.rotation.z=_*Math.PI*2/3,d.add(m)}d.position.set(0,t,.012);const f=_=>W(ae(.022,t-e+.01,.035,s,{r:.008}),_,e+.02,0),g=_=>{const m=o(new Xn(.026,.026,.02,20),r,_,t,0);return m.rotation.z=Math.PI/2,m};return{parts:[W(ae(.38,.035,.2,s,{r:.016}),0,e,-.01),W(rt(.022,.022,.014,r,20),.12,e+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),c,l,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=oe(zi,{rough:.5,metal:.3}),t=new kt;for(let i=0;i<3;i++){const s=new kt;s.add(W(ae(.16,.06,.01,oe("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[W(rt(.16,.18,.03,e,24),0,0,0),W(rt(.015,.015,.97,e,8),0,.03,0),W(rt(.07,.07,.12,e,20),0,1,0),W(new dt(new mi(.2,.008,6,40),e),0,1.05,.09),t],glow:[W(ae(.02,.02,.01,Ut()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new xi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new cy;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[W(ae(t+.03,t*.58,.04,oe("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[W(ae(.3,.02,.18,oe("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),W(ae(.06,.03,.03,oe("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[W(ae(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[gn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[W(ae(t,.065,.12,oe("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),W(ae(t-.04,.045,.004,oe("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[W(ae(.05,.008,.004,Ut(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=oe("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[W(rt(.11,.12,.02,t,20),0,0,0),W(rt(.012,.012,e-.1,t,8),0,.02,0)],W(ae(.14,.2,.13,t,{r:.015}),0,e-.1,0),W(rt(.045,.045,.006,oe("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),W(rt(.018,.018,.006,oe("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[W(ae(.012,.012,.004,Ut()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return nh(n,"#9cc8ff")},fridge(){const n=oe("#c5c9d0",{rough:.35,metal:.5}),e=oe("#70747c",{metal:.7,rough:.3});return{parts:[W(ae(.7,1.92,.68,n,{r:.025}),0,0,0),W(ae(.66,.008,.005,oe("#7c8088"),{r:0}),0,1.25,.34),W(ae(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),W(ae(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[W(ae(.06,.02,.006,Ut(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return nh(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[W(ae(.07,.05,.025,oe("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[W(ae(.012,.012,.004,Ut(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=oe("#2b3038",{rough:.35,metal:.6}),e=oe("#15171b",{rough:.8}),t=oe("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,r=.57,o=(w,O,y=.022,v=n)=>{const x=new $(0,w[0],w[1]),S=new $(0,O[0],O[1]),I=new dt(new Xn(y,y,x.distanceTo(S),12),v);return I.position.copy(x).add(S).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new $(0,1,0),S.clone().sub(x).normalize()),I},a=w=>{const O=[],y=new dt(new mi(i,.03,10,48),e),v=new dt(new mi(i-.035,.011,8,48),t);for(const S of[y,v])S.rotation.y=Math.PI/2,S.position.set(0,s,w),O.push(S);for(let S=0;S<8;S++){const I=new dt(new Xn(.003,.003,(i-.04)*2,4),t);I.rotation.x=S*Math.PI/8,I.position.set(0,s,w),O.push(I)}const x=new dt(new Xn(.03,.03,.1,16),t);return x.rotation.z=Math.PI/2,x.position.set(0,s,w),O.push(x),O},c=[.3,-.05],u=[.8,-.2],l=[.9,.4],h=[.7,.46],d=new dt(new Xn(.075,.075,.07,24),oe("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-r);const f=new dt(new Xn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,c[0],c[1]);const g=o([c[0]+.16,c[1]+.03],[c[0]-.16,c[1]-.03],.012,t);g.position.x=.07;const _=Math.atan2(h[1]-c[1],h[0]-c[0]),m=[(c[0]+h[0])/2,(c[1]+h[1])/2],p=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new dt(new $n(.09,.4,.085),oe("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,m[0]+p[0]*.9,m[1]+p[1]*.9);const P=new dt(new $n(.094,.16,.012),Ut());P.rotation.x=_,P.position.set(0,m[0]+p[0]*1.55,m[1]+p[1]*1.55);const M=W(ae(.15,.05,.26,e,{r:.02}),0,.93,-.28),R=new dt(new Xn(.014,.014,.62,12),e);return R.rotation.z=Math.PI/2,R.position.set(0,1.02,.34),{parts:[...a(-r),...a(r),d,f,g,b,M,R,o(c,h,.03),o(c,u,.024),o(u,l,.022),o(h,l,.03),o(c,[s,-r],.015),o([u[0]-.03,u[1]-.01],[s,-r],.014),o(h,[s,r],.018),o(u,[.93,-.25],.014,t),o(l,[1.02,.34],.016)],glow:[P],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[W(ae(e,e,e,oe("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[W(ae(.03,.03,.006,Ut()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function nh(n,e){const r=oe("#eef0f2",{rough:.45}),o=oe("#b9bec7",{rough:.25,metal:.8}),a=oe("#2a2e36",{rough:.5}),c=new kt,u=new xi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),l=W(new dt(new fu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=W(ae(.025,.1,.01,oe("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new kt;g.add(f),g.rotation.z=d*Math.PI*2/3,c.add(g)}c.position.set(0,.4,.6/2+.012);const h=new dt(new mi(.17,.022,10,40),o);return h.position.set(0,.4,.6/2+.012),{parts:[W(ae(.6,.85,.6,r,{r:.03}),0,0,0),W(ae(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),W(rt(.03,.03,.02,o,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,c],glow:[l,W(ae(.03,.012,.006,Ut(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:c,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Tr=null;function hy(){if(Tr)return Tr;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Tr=new Es(n),Tr.userData.shared=!0,Tr}const ih=new Je,sh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class fy{constructor(e,t){this.cfg=e,this.id=e.id;const i=dy[e.type](e,t);this.group=new kt,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=Xi.degToRad(e.rot||0),this.model=new kt,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const c of[...i.parts,...i.glow])c.parent||(c.position.y-=this.pivotY,c.castShadow=!1,c.receiveShadow=!1,this.model.add(c));this.group.add(this.model),this.glow=i.glow.map(c=>c.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const c of this.glow)c.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new fa(new Yr({map:hy(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],sh[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,sh[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const c of this.lights)this.group.add(c),c.target&&this.group.add(c.target);const[s,r,o,a]=i.hit;this.hit=new dt(new $n(s,r,o),new ui),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Je("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,na(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=ay(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(ih.set("#5b6b93")),s.color.copy(ih.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}const rh=new _i,Bo=new $;class kf extends Am{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Nt(e,3)),this.setAttribute("uv",new Nt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Cc(t,6,1);return this.setAttribute("instanceStart",new Pi(i,3,0)),this.setAttribute("instanceEnd",new Pi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Cc(t,6,1);return this.setAttribute("instanceColorStart",new Pi(i,3,0)),this.setAttribute("instanceColorEnd",new Pi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new vm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),rh.setFromBufferAttribute(t),this.boundingBox.union(rh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Bo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bo)),Bo.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}He.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new tt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Kn.line={uniforms:Ss.merge([He.common,He.fog,He.line]),vertexShader:`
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
		`};class Bf extends xn{constructor(e){super({type:"LineMaterial",uniforms:Ss.clone(Kn.line.uniforms),vertexShader:Kn.line.vertexShader,fragmentShader:Kn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const _l=new Jt,oh=new $,ah=new $,An=new Jt,Cn=new Jt,Si=new Jt,xl=new $,yl=new en,Rn=new Nm,lh=new $,zo=new _i,Ho=new Jr,wi=new Jt;let Ai,_s;function ch(n,e,t){return wi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),wi.multiplyScalar(1/wi.w),wi.x=_s/t.width,wi.y=_s/t.height,wi.applyMatrix4(n.projectionMatrixInverse),wi.multiplyScalar(1/wi.w),Math.abs(Math.max(wi.x,wi.y))}function py(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Rn.start.fromBufferAttribute(s,a),Rn.end.fromBufferAttribute(r,a),Rn.applyMatrix4(t);const u=new $,l=new $;Ai.distanceSqToSegment(Rn.start,Rn.end,l,u),l.distanceTo(u)<_s*.5&&e.push({point:l,pointOnLine:u,distance:Ai.origin.distanceTo(l),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function my(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,u=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),h=-e.near;Ai.at(1,Si),Si.w=1,Si.applyMatrix4(e.matrixWorldInverse),Si.applyMatrix4(i),Si.multiplyScalar(1/Si.w),Si.x*=r.x/2,Si.y*=r.y/2,Si.z=0,xl.copy(Si),yl.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,f=l;d<f;d++){if(An.fromBufferAttribute(c,d),Cn.fromBufferAttribute(u,d),An.w=1,Cn.w=1,An.applyMatrix4(yl),Cn.applyMatrix4(yl),An.z>h&&Cn.z>h)continue;if(An.z>h){const P=An.z-Cn.z,M=(An.z-h)/P;An.lerp(Cn,M)}else if(Cn.z>h){const P=Cn.z-An.z,M=(Cn.z-h)/P;Cn.lerp(An,M)}An.applyMatrix4(i),Cn.applyMatrix4(i),An.multiplyScalar(1/An.w),Cn.multiplyScalar(1/Cn.w),An.x*=r.x/2,An.y*=r.y/2,Cn.x*=r.x/2,Cn.y*=r.y/2,Rn.start.copy(An),Rn.start.z=0,Rn.end.copy(Cn),Rn.end.z=0;const _=Rn.closestPointToPointParameter(xl,!0);Rn.at(_,lh);const m=Xi.lerp(An.z,Cn.z,_),p=m>=-1&&m<=1,b=xl.distanceTo(lh)<_s*.5;if(p&&b){Rn.start.fromBufferAttribute(c,d),Rn.end.fromBufferAttribute(u,d),Rn.start.applyMatrix4(o),Rn.end.applyMatrix4(o);const P=new $,M=new $;Ai.distanceSqToSegment(Rn.start,Rn.end,M,P),t.push({point:M,pointOnLine:P,distance:Ai.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class uh extends dt{constructor(e=new kf,t=new Bf({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)oh.fromBufferAttribute(t,o),ah.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+oh.distanceTo(ah);const r=new Cc(s,2,1);return e.setAttribute("instanceDistanceStart",new Pi(r,1,0)),e.setAttribute("instanceDistanceEnd",new Pi(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ai=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;_s=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ho.copy(a.boundingSphere).applyMatrix4(o);let u;if(i)u=_s*.5;else{const h=Math.max(s.near,Ho.distanceToPoint(Ai.origin));u=ch(s,h,c.resolution)}if(Ho.radius+=u,Ai.intersectsSphere(Ho)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),zo.copy(a.boundingBox).applyMatrix4(o);let l;if(i)l=_s*.5;else{const h=Math.max(s.near,zo.distanceToPoint(Ai.origin));l=ch(s,h,c.resolution)}zo.expandByScalar(l),Ai.intersectsBox(zo)!==!1&&(i?py(this,t):my(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(_l),this.material.uniforms.resolution.value.set(_l.z,_l.w))}}const Vn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Ml={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},gy={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},zf={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Go=72,vy=2.5,dh=.02;class _y{constructor(e){this.cfg=e,this.id=e.id,this.group=new kt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=zf[e.wall];const t=new kt;t.position.z=.1+.105;const i=oe("#f3f4f6",{rough:.35});this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=ae(.8,.012,.075,oe("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new kt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Es(this.canvas),this.tex.colorSpace=vn;const s=oe("#fbfbfc",{rough:.18}),r=oe("#d9dce1",{rough:.5}),o=[];for(let u=0;u<7;u++)o.push(W(ae(.84,.004,.008,r,{r:0}),0,.145,-.075+u*.022));this.screen=new dt(new Ui(.1,.0375),new ui({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(W(ae(.94,.29,.21,i,{r:.05}),0,-.145,0),W(ae(.9,.2,.012,s,{r:.006}),0,-.075,.104),W(ae(.82,.03,.09,oe("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),W(ae(.94,.006,.012,oe("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...o,W(ae(.115,.05,.004,oe("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),W(this.screen,.3,.005,.1135),W(ae(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:r}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new ba(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const c=new kf;if(c.setPositions(new Float32Array(Go*6)),c.setColors(new Float32Array(Go*6)),this.flowPos=c.attributes.instanceStart.data,this.flowCol=c.attributes.instanceColorStart.data,this.flowPos.setUsage($u),this.flowCol.setUsage($u),this.flow=new uh(c,new Bf({linewidth:2.4,vertexColors:!0,blending:ra,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=dh-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const l=new kt;l.rotation.y=u*Math.PI/2;const h=new uh(c,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,l.add(h),this.group.add(l),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=dh-(e.y+this.flow.position.y),this.seeds=Array.from({length:Go},(u,l)=>({phase:l*.618034%1,u:l*.381966%1*2-1,speed:.8+l*.7548%1*.5,wobble:l*2.399%(Math.PI*2)})),this.hit=new dt(new $n(1.2,.6,.6),new ui),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Je(Vn.cool),this.goalColor=this.color.clone(),this.speed=Ml.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:r}){const o=oe("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(W(ae(.64,.035,.64,s,{r:.012}),0,-.035,0),W(ae(.38,.004,.38,r,{r:.004}),0,-.038,0),W(this.screen,.2,-.039,.2),W(ae(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const c=ae(.46,.006,.05,o,{r:.004}),u=new kt;u.rotation.y=a*Math.PI/2,u.add(W(c,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(W(ae(1.2,.02,.16,s,{r:.006}),0,-.02,0),W(ae(1.12,.004,.1,o,{r:.002}),0,-.022,0),W(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(W(ae(1.1,.006,.006,r,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(W(ae(.52,1.76,.3,i,{r:.05}),0,0,0),W(ae(.48,1.3,.012,s,{r:.01}),0,.08,.15),W(ae(.42,.2,.012,o,{r:.01}),0,1.42,.152),W(this.screen,0,1.2,.158),W(ae(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new Je(Vn[e.mode]||Vn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Vn[e.mode]||Vn.cool),this.speed=Ml[e.fan]??Ml.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:gy[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=Xi.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=Xi.degToRad(this.angle),s=Math.sin(i),r=Math.cos(i),{r:o,g:a,b:c}=this.color,u=(l,h,d,f)=>{const g=vy*h,_=.36+.5*h,m=Math.sin(this.clock*1.6+l.wobble+h*5)*.035*h,p=-s*g-.35*h*h,b=Math.max(0,this.floorY-p);d[f]=l.u*(_+b*.5)+m,d[f+1]=p+b,d[f+2]=r*g+b*.6};for(let l=0;l<Go;l++){const h=this.seeds[l],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,e.array,l*6),u(h,f,e.array,l*6+3);const g=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[l*6]=o*g,t.array[l*6+1]=a*g,t.array[l*6+2]=c*g,t.array[l*6+3]=o*g*.1,t.array[l*6+4]=a*g*.1,t.array[l*6+5]=c*g*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class xy{constructor(e){this.cfg=e,this.id=e.id,this.group=new kt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=zf[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Es(this.canvas),this.tex.colorSpace=vn;const t=new kt;t.position.z=.11,this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(W(ae(.11,.14,.022,oe("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),W(new dt(new Ui(.084,.105),new ui({map:this.tex,toneMapped:!1})),0,.008,.0125),W(ae(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new ba(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new dt(new $n(.45,.45,.4),new ui),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Je(Vn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new Je(Vn[e.mode]||Vn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Vn[e.mode]||Vn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const yy=n=>n.type==="thermostat"?new xy(n):new _y(n),ma=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Nn=.04,My=1/0,by=.45,hh=.6;function fh(n,e,t,i){const s=2*i+1;let r=Float32Array.from(n);const o=new Float32Array(e*t);for(let a=0;a<3;a++){for(let c=0;c<t;c++){const u=c*e;let l=0;for(let h=0;h<=i&&h<e;h++)l+=r[u+h];for(let h=0;h<e;h++)o[u+h]=l/s,h+i+1<e&&(l+=r[u+h+i+1]),h-i>=0&&(l-=r[u+h-i])}for(let c=0;c<e;c++){let u=0;for(let l=0;l<=i&&l<t;l++)u+=o[l*e+c];for(let l=0;l<t;l++)r[l*e+c]=u/s,l+i+1<t&&(u+=o[(l+i+1)*e+c]),l-i>=0&&(u-=o[(l-i)*e+c])}}return r}const ph=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Sy(n,e,t){const i=new kt,s=new Map,{minX:r,minZ:o,maxX:a,maxZ:c}=t.bounds,u=Math.max(1,Math.ceil((a-r)/Nn)),l=Math.max(1,Math.ceil((c-o)/Nn)),h=n.roomParts.filter(R=>R.level===t.id),d=[...new Set(h.map(R=>R.id))],f=new Int16Array(u*l).fill(-1);for(const R of h){const w=d.indexOf(R.id),O=Math.max(0,Math.floor((R.x-r)/Nn)),y=Math.min(u,Math.ceil((R.x+R.w-r)/Nn)),v=Math.max(0,Math.floor((R.z-o)/Nn)),x=Math.min(l,Math.ceil((R.z+R.d-o)/Nn));for(let S=v;S<x;S++)f.fill(w,S*u+O,S*u+y)}const g=new Set(e.flatMap(R=>R.members)),_=n.lights.filter(R=>R.level===t.id&&!R.plate&&(g.has(R.id)||!R.dumb&&!R.device));if(!_.length)return{group:i,meshes:s};const m=_.map(R=>d.indexOf(R.room)),p=d.map((R,w)=>_.map((O,y)=>y).filter(O=>m[O]===w)),b=new Int16Array(u*l).fill(-1),P=new Float32Array(u*l).fill(1/0);for(let R=0;R<l;R++){const w=o+(R+.5)*Nn;for(let O=0;O<u;O++){const y=f[R*u+O];if(y<0)continue;const v=r+(O+.5)*Nn;let x=1/0,S=-1;for(const I of p[y]){const F=v-_[I].pos[0],k=w-_[I].pos[1],L=F*F+k*k;L<x&&(x=L,S=I)}b[R*u+O]=S,P[R*u+O]=Math.sqrt(x)}}const M=Math.max(1,Math.round(by/Nn));return e.forEach((R,w)=>{const O=new Set(_.map((q,J)=>R.members.includes(q.id)?J:-1).filter(q=>q>=0));if(!O.size)return;const y=new Set([...O].map(q=>d.indexOf(_[q].room)));let v=0;const x=[...O];for(let q=0;q<x.length;q++)for(let J=q+1;J<x.length;J++)v=Math.max(v,Math.hypot(_[x[q]].pos[0]-_[x[J]].pos[0],_[x[q]].pos[1]-_[x[J]].pos[1]));const S=Math.max(hh+.3,Math.min(My,1.05*v/2)),I=new Float32Array(u*l);for(let q=0;q<u*l;q++)O.has(b[q])&&P[q]<S&&y.has(f[q])&&(I[q]=1);for(const q of O){const[J,Se]=_[q].pos,Ke=Math.ceil(hh/Nn),Ne=Math.round((J-r)/Nn),_t=Math.round((Se-o)/Nn);for(let zt=Math.max(0,_t-Ke);zt<Math.min(l,_t+Ke+1);zt++)for(let ft=Math.max(0,Ne-Ke);ft<Math.min(u,Ne+Ke+1);ft++)(ft-Ne)**2+(zt-_t)**2<=Ke*Ke&&y.has(f[zt*u+ft])&&(I[zt*u+ft]=1)}const F=new Float32Array(u*l);for(let q=0;q<u*l;q++)y.has(f[q])&&(F[q]=1);const k=fh(I,u,l,M),L=fh(F,u,l,M),B=new Float32Array(u*l);for(let q=0;q<u*l;q++)B[q]=F[q]&&L[q]>.001?k[q]/L[q]:0;const C=document.createElement("canvas");C.width=u,C.height=l;const U=C.getContext("2d"),N=U.createImageData(u,l),V=new Je(R.color||ma[w%ma.length]),[z,ie,re]=[V.r*255,V.g*255,V.b*255];for(let q=0;q<u*l;q++){const J=B[q],Se=ph(.4,.5,J),Ke=Se*(1-ph(.5,.62,J)),Ne=Se*.32+Ke*.68;N.data[q*4]=z,N.data[q*4+1]=ie,N.data[q*4+2]=re,N.data[q*4+3]=Math.round(Ne*255)}U.putImageData(N,0,0);const Le=new Es(C);Le.colorSpace=vn;const De=new dt(new Ui(u*Nn,l*Nn),new ui({map:Le,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));De.rotation.x=-Math.PI/2,De.position.set(r+u*Nn/2,.008+(e.length-w)*.002,o+l*Nn/2),De.renderOrder=2+e.length-w;const $e=new Uint8Array(u*l);for(let q=0;q<u*l;q++)$e[q]=B[q]>.45?1:0;De.userData={kind:"zone",id:R.id,level:0,goal:0,mask:$e,W:u,H:l},i.add(De),s.set(R.id,De)}),{group:i,meshes:s}}const wy=4;function Ey(){const n=new xi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new dt(new hu(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new dt(new is(.12,20,14),n);t.position.y=1.08+.12;const i=new kt;i.add(e,t);const s=new dt(new gu(.22,.3,40),new ui({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:li}));s.rotation.x=-Math.PI/2,s.position.y=.01;const r=new kt;return r.add(i,s),r.visible=!1,{g:r,person:i,mat:n,ring:s}}function Ty(n,e){const t=new Map,i=n.furniture.filter(c=>c.type==="bed"&&Array.isArray(c.pos)),s=c=>n.roomParts.filter(u=>u.id===c),r=new Set(n.rooms.filter(c=>c.showHuman===!1).map(c=>c.id)),o=(c,u,l)=>c.find(h=>u>=h.x&&u<=h.x+h.w&&l>=h.z&&l<=h.z+h.d);for(const c of n.lights.filter(u=>u.type==="presence")){const u=Ey();e(c.level)?.add(u.g),t.set(c.id,{cfg:c,...u,state:null,level:0,goal:0,clock:0,target:new $,lying:!1})}function a(c,u){const{cfg:l}=c,h=s(l.room);if(u.inBed){const m=i.filter(p=>o(h,p.pos[0],p.pos[1])).sort((p,b)=>Math.hypot(p.pos[0]-l.pos[0],p.pos[1]-l.pos[1])-Math.hypot(b.pos[0]-l.pos[0],b.pos[1]-l.pos[1]))[0];if(m)return c.lying=!0,c.target.set(m.pos[0],.5,m.pos[1]),c.yaw=Xi.degToRad(m.rot||0),!0}c.lying=!1;const d=Xi.degToRad(l.rot||0);let f,g;if(Number.isFinite(u.distance)&&u.distance>0)f=l.pos[0]+Math.sin(d)*u.distance,g=l.pos[1]+Math.cos(d)*u.distance;else{const m=h[0];f=m?m.x+m.w/2:l.pos[0],g=m?m.z+m.d/2:l.pos[1]}let _=null;for(const m of h){const p=Math.min(Math.max(f,m.x+.3),m.x+m.w-.3),b=Math.min(Math.max(g,m.z+.3),m.z+m.d-.3),P=Math.hypot(p-f,b-g);(!_||P<_.d)&&(_={d:P,cx:p,cz:b})}return _&&(f=_.cx,g=_.cz),c.target.set(f,0,g),c.yaw=Math.atan2(l.pos[0]-f,l.pos[1]-g),!0}return{figures:t,set(c,u){const l=t.get(c);if(!l)return;l.state=u;const h=!r.has(l.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(l,u);l.goal=h?1:0,h&&l.level<.01&&l.g.position.copy(l.target)},update(c){let u=!1;for(const l of t.values()){const h=1-Math.exp(-c*wy);if(Math.abs(l.goal-l.level)>.003?(l.level+=(l.goal-l.level)*h,u=!0):l.level=l.goal,l.g.visible=l.level>.01,!l.g.visible)continue;l.mat.opacity=.85*l.level,l.ring.material.opacity=(l.lying?0:.55)*l.level;const d=l.target.clone().sub(l.g.position);d.length()>.005&&(l.g.position.addScaledVector(d,1-Math.exp(-c*3)),u=!0),l.g.rotation.y=l.yaw||0,l.person.rotation.x=l.lying?-Math.PI/2:0,l.person.position.set(0,l.lying?.18:0,l.lying?.66:0),l.state?.moving&&!l.lying?(l.clock+=c,l.person.rotation.z=Math.sin(l.clock*3.2)*.06,l.person.position.y=Math.abs(Math.sin(l.clock*3.2))*.03,u=!0):l.person.rotation.z=0}return u}}}const Hf=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],Ay=n=>Hf.some(e=>n[e]),Cy=n=>n.userData?.live===!0;function Gf(n){return!Cy(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function Ry(n){return Gf(n)?["bake",n.type,...Hf.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function bl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(d,f)=>{for(let g=d;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},r=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&r.push(d)});const o=new Map,a=[],c=[],u=new en;for(const d of r){if(e(d)||t(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const g=d.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();c.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const m=u.determinant()<0,p=_.attributes.position.count,b=[].concat(d.material),P=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:p,materialIndex:0}];let M=!1;for(const R of P){const w=b[R.materialIndex];if(!w)continue;const O=Math.min(R.count,p-R.start);if(O<=0)continue;const y=`${Ry(w)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;o.has(f)||o.set(f,new Map);const v=o.get(f);v.has(y)||v.set(y,{mat:w,bake:Gf(w),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),v.get(y).parts.push({g:_,start:R.start,count:O,color:w.color,vc:w.vertexColors,flip:m}),M=!0}M&&a.push(d)}const l=[],h=[];for(const[d,f]of o)for(const g of f.values()){const _=g.parts.reduce((v,x)=>v+x.count,0),m=Ay(g.mat),p=new Float32Array(_*3),b=new Float32Array(_*3),P=m?new Float32Array(_*2):null,M=g.bake?new Float32Array(_*3):null;let R=0;for(const v of g.parts){const x=v.g.attributes.position,S=v.g.attributes.normal,I=v.g.attributes.uv,F=v.g.attributes.color;for(let k=0;k<v.count;k++){let L=v.start+k;if(v.flip){const C=k%3;C&&(L+=C===1?1:-1)}const B=R+k;if(p[B*3]=x.getX(L),p[B*3+1]=x.getY(L),p[B*3+2]=x.getZ(L),b[B*3]=S.getX(L),b[B*3+1]=S.getY(L),b[B*3+2]=S.getZ(L),P&&(P[B*2]=I?I.getX(L):0,P[B*2+1]=I?I.getY(L):0),M){let C=v.color.r,U=v.color.g,N=v.color.b;v.vc&&F&&(C*=F.getX(L),U*=F.getY(L),N*=F.getZ(L)),M[B*3]=C,M[B*3+1]=U,M[B*3+2]=N}}R+=v.count}const w=new dn;w.setAttribute("position",new Zn(p,3)),w.setAttribute("normal",new Zn(b,3)),P&&w.setAttribute("uv",new Zn(P,2)),M&&w.setAttribute("color",new Zn(M,3)),w.computeBoundingSphere(),w.computeBoundingBox(),h.push(w);let O=g.mat;g.bake&&(O=g.mat.clone(),O.vertexColors=!0,O.color.setRGB(1,1,1),h.push(O));const y=new dt(w,O);y.castShadow=g.cast,y.receiveShadow=g.recv,y.renderOrder=g.order,y.layers.mask=g.layers,y.userData.batched=!0,g.mat.colorWrite===!1&&(y.userData.blocker=!0),y.matrixAutoUpdate=!1,d.add(y),l.push(y)}for(const d of c)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:l,originals:a,dispose(){for(const d of l)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();l.length=0}}}const Sl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Py=`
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
}`,Ly=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,Dy=`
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
}`,Vo=(n,e,t={})=>new Dn(Math.max(1,n),Math.max(1,e),{type:On,minFilter:_n,magFilter:_n,depthBuffer:!1,...t});class Iy{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:r=0}={}){this.renderer=e,this.samples=r,this.sceneA=Vo(4,4,{depthBuffer:!0,samples:r}),this.sceneB=Vo(4,4,{depthBuffer:!0,samples:r}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Vo(4,4),b:Vo(4,4)})),this.down=new xn({uniforms:{tex:{value:null},texel:{value:new tt},threshold:{value:i},knee:{value:s}},vertexShader:Sl,fragmentShader:Py,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new xn({uniforms:{tex:{value:null},dir:{value:new tt}},vertexShader:Sl,fragmentShader:Ly,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new xn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Sl,fragmentShader:Dy,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Ta(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),r=Math.ceil(t/4);for(const o of this.levels)o.a.setSize(s,r),o.b.setSize(s,r),s=Math.max(1,Math.ceil(s/2)),r=Math.max(1,Math.ceil(r/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const r=this.down.uniforms,o=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const l=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;r.tex.value=h.texture,r.texel.value.set(1/h.width,1/h.height),r.threshold.value=u===0?this.threshold:0,this.pass(this.down,l.a),o.tex.value=l.a.texture,o.dir.value.set(1/l.a.width,0),this.pass(this.blur,l.b),o.tex.value=l.b.texture,o.dir.value.set(0,1/l.b.height),this.pass(this.blur,l.a)}const a=this.comp.uniforms;let c=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:c=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=c,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Dc=null;const Ic={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},mh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function Uy(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const r=n.indexOf("#pragma unroll_loop_end",s),o=n.indexOf(t,s),a=n.indexOf(mh,o);if(r<0||o<0||o>r||a<0||a>r)return null;const c=o+t.length,u=a+mh.length;return`${n.slice(0,c)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(c,u)}
		} /* house3d */${n.slice(u)}`}function Ny({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Dc)return;Dc={lightCull:n,oneTapLampShadows:e};const t=Tt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[r,o,a,c]of s){const u=Uy(i,o,a,c);u?(i=u,Ic[r]=!0):console.warn(`[house3d] lightCull: ${r} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),r=s<0?-1:i.indexOf("float getPointShadow(",s+10),o=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=o<0?-1:i.indexOf(") * 0.2;",o);o>0&&a>o&&(r<0||a<r)?(t.shadowmap_pars_fragment=`${i.slice(0,o)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Ic.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const Fy=()=>Dc,Uc="house3d.quality",Oy=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function ky(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function By(){try{const n=localStorage.getItem(Uc);return n==="low"||n==="high"?n:null}catch{return null}}function zy(n){try{n==="low"||n==="high"?localStorage.setItem(Uc,n):localStorage.removeItem(Uc)}catch{}}function Hy(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&zy(n==="auto"?null:n);const e=ky(),t=By();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:Oy.test(e)||i,source:"auto",gpu:e}}const xs=Hy();console.info(`[house3d] quality: ${xs.low?"low":"high"} (${xs.source}; GPU: ${xs.gpu||"unknown"})`);const Vf="house3d:layout",yu="house3d.gfx",Wf=n=>{try{return localStorage.getItem(n)}catch{return null}},Mu=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function $f(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=Wf(Vf);return e==="split"||e==="stack"?e:null}function Gy(n){Mu(Vf,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Xf={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},qf={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},Vy=xs.low?{...Xf}:{...qf},gh={low:{...Xf},full:{...qf}};function bu(){try{return JSON.parse(Wf(yu)||"{}")||{}}catch{return{}}}const ti=()=>({...Vy,...bu()});function vh(n){return Mu(yu,JSON.stringify({...bu(),...n})),ti()}function Wy(){return Mu(yu,null),ti()}const $y=()=>Object.keys(bu()).length>0;function Nc(){document.documentElement.classList.toggle("lowpower",!!ti().flatUI)}const Xy="#0a0e1a",Hn=Xi.degToRad,Wo=Xi.clamp,qy=6,Yy=89,Ky=.3,Zy=1.2,$o=1,Jy=.35;function Yf(n,e,t,{onHover:i,onPick:s,onHold:r=null,onAmbiguous:o=null,onLevel:a=()=>{},onView:c=()=>{},level:u,background:l=Xy,renderer:h=null,graphics:d=null}){const f={...ti(),...d};Ny({lightCull:!!f.lightCull,oneTapLampShadows:!!f.fastShaders});const g=Fy(),_=h||new Ix({canvas:n,antialias:f.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,p=(D,Y,ne={})=>n.addEventListener(D,Y,{...ne,signal:m.signal});_.setPixelRatio(Math.min(window.devicePixelRatio||1,f.pixelRatio)),_.toneMapping=_a,_.toneMappingExposure=1.05,_.shadowMap.enabled=!0,_.shadowMap.type=Fr,_.shadowMap.autoUpdate=!1;const b=new rm;b.background=new Je(l);const P=new Yn(24,1,.5,120),{minX:M,minZ:R,maxX:w,maxZ:O}=e.bounds,y=new $((M+w)/2,0,(R+O)/2),v=Math.max(w-M,O-R),x=new Map(e.levels.map(D=>[D.id,D]));let S=x.get(u)||e.levels[0];const I=e.camera.azimuth,F=e.camera.elevation,k=[];let L=null,B=3,C=!1;const U=new Map,N=new Map;let V=null;const z=.15;for(const D of e.levels){const Y=new kt;Y.position.y=D.elevation;const ne=Jx(e,D),he=Qx(e.furniture.filter(_e=>_e.level===D.id));Y.add(ne.group,he),b.add(Y),U.set(D.id,{group:Y,house:ne}),f.batch&&(k.push(bl(ne.group,{isScope:_e=>_e.parent===ne.group&&_e.isGroup})),k.push(bl(he)))}const ie=k.flatMap(D=>D.made.filter(Y=>Y.userData.blocker));for(const D of ie)D.visible=!1;const re=new Map,Le=Ty(e,D=>U.get(D)?.group),De=[],$e=[];for(const D of e.lights){const Y=new fy(D,x.get(D.level).wallHeight);re.set(D.id,Y),U.get(D.level).group.add(Y.group);for(const ne of Y.lights)ne.userData.canShadow&&(ne.shadow.autoUpdate=!1,De.push(ne.shadow),$e.push(ne))}const q=[...re.values()].filter(D=>D.movie),J={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Se=Math.max(1,Math.min(8,_.capabilities.maxTextures-7)),Ke=()=>f.lampShadows?Math.max(0,Math.min(Se,f.lampShadowCap??Se)):0,Ne=D=>D.lights.some(Y=>Y.intensity>0);function _t(D){if(f.shadowMix!==!1)return null;if(L?.castShadow)return"SpotLight";for(const Y of D){const ne=Y.lights.find(he=>he.userData.canShadow);if(ne)return ne.type}return null}const zt=(D,Y)=>D.lights.some(ne=>ne.userData.canShadow&&(!Y||ne.type===Y));function ft(){const D=[...re.values()].filter(_e=>_e.cfg.level===S.id).sort((_e,qe)=>(f.lightBudget?Ne(qe)-Ne(_e):0)||(J[_e.cfg.type]??9)-(J[qe.cfg.type]??9)),Y=_t(D),ne=[],he=new Set;for(const _e of D){if(ne.length>=Ke())break;zt(_e,Y)&&!he.has(_e.cfg.room)&&(ne.push(_e),he.add(_e.cfg.room))}for(const _e of D){if(ne.length>=Ke())break;zt(_e,Y)&&!ne.includes(_e)&&ne.push(_e)}for(const _e of re.values()){const qe=ne.includes(_e);for(const We of _e.lights)We.userData.canShadow&&(We.castShadow=qe&&(!Y||We.type===Y))}}const ht=new Map;for(const D of e.acs){const Y=yy(D);ht.set(D.id,Y),U.get(D.level).group.add(Y.group)}if(f.batch){const D=Y=>Y.userData?.anim===!0;for(const Y of[...re.values(),...ht.values()])k.push(bl(Y.group,{isScope:D}))}let Ft=[];function xt(){for(const[D,{group:Y}]of U)Y.visible=x.get(D).elevation<=S.elevation;for(const D of[...re.values(),...ht.values()])D.group.visible=D.cfg.level===S.id;Ft=[...[...re.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...ht.values()].filter(D=>D.group.visible).map(D=>D.hit),...U.get(S.id).house.floors],ft(),Vt.target.position.set(y.x,S.elevation,y.z),V?.(),B=3}function Gt(D){const Y=Hn(I),ne=Math.sin(Y)*3.2+1.5,he=Math.cos(Y)*3.2-1.5,_e=Hn(D-I),qe=Math.cos(_e),We=Math.sin(_e);Vt.position.set(y.x+ne*qe+he*We,S.elevation+10,y.z+he*qe-ne*We)}const rn=new Sm(9348863,724503,.42);b.add(rn);const Vt=new vd(11124991,.6);Vt.castShadow=!1,Vt.shadow.mapSize.set(2048,2048);const Bt=Vt.shadow.camera;Bt.left=Bt.bottom=-v*.85,Bt.right=Bt.top=v*.85,Bt.near=1,Bt.far=30,xt(),Vt.shadow.bias=-8e-4,Vt.shadow.normalBias=.04,Vt.shadow.radius=4,b.add(Vt,Vt.target);const Kt=Hn(e.north||0),Q=new $(Math.sin(Kt),0,-Math.cos(Kt)),sn=new $(Math.cos(Kt),0,Math.sin(Kt)),pt=new vd(16771010,0);pt.castShadow=!0,L=pt,pt.shadow.mapSize.setScalar(f.sunDetail),Object.assign(pt.shadow.camera,{left:-v*.85,bottom:-v*.85,right:v*.85,top:v*.85,near:1,far:40}),pt.shadow.bias=-8e-4,pt.shadow.normalBias=.04,pt.shadow.radius=3,b.add(pt,pt.target);const G=new Map;for(const D of e.openings){if(D.type!=="window")continue;const Y=D.from[1]===D.to[1],ne=Math.abs(Y?D.to[0]-D.from[0]:D.to[1]-D.from[1]),he=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],_e=(qe,We)=>e.roomParts.find(Qe=>Qe.level===D.level&&qe>Qe.x&&qe<Qe.x+Qe.w&&We>Qe.z&&We<Qe.z+Qe.d);for(const qe of[1,-1]){const We=Y?0:qe,Qe=Y?qe:0,at=_e(he[0]-We*.15,he[1]-Qe*.15);!at||_e(he[0]+We*.15,he[1]+Qe*.15)||(G.has(at.id)||G.set(at.id,[]),G.get(at.id).push({nx:We,nz:Qe,area:ne*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:he,len:ne,sill:D.sill??.85,head:D.head??2.1}))}}const A=[];for(const[D,Y]of G){const ne=e.roomParts.filter(Rt=>Rt.id===D),he=Math.min(...ne.map(Rt=>Rt.x)),_e=Math.max(...ne.map(Rt=>Rt.x+Rt.w)),qe=Math.min(...ne.map(Rt=>Rt.z)),We=Math.max(...ne.map(Rt=>Rt.z+Rt.d)),Qe=x.get(ne[0].level),at=new ba(16773596,0,Math.max(_e-he,We-qe)*1.3,1.4);at.position.set((he+_e)/2,Qe.elevation+Qe.wallHeight*.75,(qe+We)/2),b.add(at),A.push({light:at,wins:Y,level:Qe.id})}const ee=[];for(const D of G.values())for(const Y of D){const ne=x.get(Y.level),he=ne.elevation+(Y.sill+Y.head)/2,_e=new Ef(14674687,0,7,1.05,1,1.6);_e.position.set(Y.mid[0]+Y.nx*.25,he,Y.mid[1]+Y.nz*.25),_e.target.position.set(Y.mid[0]-Y.nx*2.4,ne.elevation,Y.mid[1]-Y.nz*2.4),_e.castShadow=!1,_e.visible=f.windowLight,b.add(_e,_e.target),ee.push({beam:_e,w:Y,level:ne.id})}const ce=(D,Y=null)=>{const ne=document.createElement("canvas");ne.width=ne.height=128;const he=ne.getContext("2d");if(Y)he.fillStyle="rgba(10,14,24,.75)",he.beginPath(),he.arc(64,64,46,0,Math.PI*2),he.fill(),he.fillStyle=D,he.font="bold 64px system-ui, sans-serif",he.textAlign="center",he.textBaseline="middle",he.fillText(Y,64,68);else{const qe=he.createRadialGradient(64,64,0,64,64,64);qe.addColorStop(0,D),qe.addColorStop(.25,D),qe.addColorStop(1,"rgba(255,200,120,0)"),he.fillStyle=qe,he.fillRect(0,0,128,128)}const _e=new Es(ne);return _e.colorSpace=vn,_e},de=new fa(new Yr({map:ce("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));de.scale.setScalar(v*.16),de.visible=!1,b.add(de);const Ie=new fa(new Yr({map:ce("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Ie.scale.setScalar(.9),b.add(Ie);let Fe=null;function fe(){const D=new $(y.x,S.elevation,y.z);Ie.position.copy(D).addScaledVector(Q,v*.5+.45).setY(S.elevation+.35);const Y=Fe?Hn(Fe.elevation):-1,ne=Math.max(0,Math.sin(Y)),he=Math.min(1,Math.max(0,Fe?Fe.elevation/25:0)),_e=Fe?Hn(Fe.azimuth):0,qe=Q.clone().multiplyScalar(Math.cos(_e)).addScaledVector(sn,Math.sin(_e)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();pt.position.copy(D).addScaledVector(qe,18),pt.target.position.copy(D),pt.intensity=ne>0?.6+2.6*he:0;for(const We of A){let Qe=0,at=0;for(const Rt of We.wins)Qe+=Rt.area,at+=Rt.area*Math.max(0,Rt.nx*qe.x+Rt.nz*qe.z);We.light.intensity=ne>0&&We.level===S.id?he*(.2*Qe+.8*at):0,We.light.color.set("#dfe9ff").lerp(new Je("#ffe2b8"),Math.min(1,at/Math.max(Qe,.01)))}pt.color.set("#ff9a52").lerp(new Je("#fff3dc"),he),Vt.intensity=.6*(1-he),rn.intensity=.42+.3*he;for(const{beam:We,w:Qe,level:at}of ee){const Rt=Math.max(0,Qe.nx*qe.x+Qe.nz*qe.z)*Math.cos(Y);We.intensity=ne>0&&at===S.id?he*Qe.area*(2.2+9*Rt):0,We.color.set("#dfeaff").lerp(new Je("#ffd7a0"),Math.min(1,Rt*1.5))}for(const We of U.values()){const Qe=We.house.glass;Qe&&(Qe.emissive.set("#3d5fae").lerp(new Je("#e6f0ff"),he),Qe.emissiveIntensity=.5+1.1*he,Qe.opacity=.22+.25*he)}rn.color.set("#8ea6ff").lerp(new Je("#bcd4ff"),he),de.visible=ne>0,de.position.copy(D).addScaledVector(qe,v*1.15),de.material.color.set("#ffb36b").lerp(new Je("#ffffff"),he)}fe(),V=fe;let me=null,Ee=null;function Ye(){if(Ee){for(const D of Ee.passes)D.dispose?.();Ee.dispose(),me?.dispose(),Ee=null,me=null}}function ke(){Ee||(me=new Dn(4,4,{type:On,samples:4}),Ee=new Bx(_,me),Ee.addPass(new zx(b,P)),Ee.addPass(new rr(new tt(4,4),.34,.5,1)),Ee.addPass(new Gx),Ee.setPixelRatio(_.getPixelRatio()),Ae&&we&&Ee.setSize(Ae,we))}let Ce=null;const Ze=new tt;function ut(){Ce||(Ce=new Iy(_,{samples:f.glowSamples??0}),_.getDrawingBufferSize(Ze),Ce.setSize(Ze.x,Ze.y))}const yt={PointLight:3,SpotLight:2},Z={PointLight:0,SpotLight:0},Be=new Set(ee.map(D=>D.beam));let pe=null,ze=!1,Ge="";const be=D=>{for(let Y=D.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function ot(){if(pe||(pe=[],b.traverse(D=>{(D.isPointLight||D.isSpotLight)&&pe.push(D)})),!f.lightBudget){if(ze){for(const D of pe)D.visible=Be.has(D)?f.windowLight:!0;ze=!1}return}if(ze=!0,f.shadowMix===!1&&L){const D=!!f.sunShadows&&L.intensity>0;L.castShadow!==D&&(L.castShadow=D,_.shadowMap.needsUpdate=!0)}if(f.lampShadows){const D=[...re.values()].filter(Y=>Y.cfg.level===S.id&&Ne(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!L?.castShadow}`;if(D!==Ge){Ge=D;const Y=new Map($e.map(he=>[he,he.castShadow]));ft();let ne=!1;for(const[he,_e]of Y)he.castShadow!==_e&&(he.shadow.needsUpdate=!0,ne=!0);ne&&(_.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Y=[],ne=[];for(const _e of pe)if(_e.type===D){if(Be.has(_e)&&!f.windowLight){_e.visible=!1;continue}be(_e)&&(_e.intensity>0||_e.castShadow?Y:ne).push(_e)}Z[D]=Math.max(Z[D],yt[D],Y.length);let he=Z[D]-Y.length;for(const _e of Y)_e.visible=!0;for(const _e of ne)_e.visible=he>0,he--}}let Xe=null,Ht=[];const Pt={calls:0,tris:0},hn=_.getContext();let En=0,qi=0,rs=null;function jn(){b.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),_.shadowMap.needsUpdate=!0,B=3}function H(D){if(D<En)return;En=D+2e3;const Y=hn.getError();for(let ne=0;ne<8&&hn.getError()!==hn.NO_ERROR;ne++);if(Y!==hn.INVALID_OPERATION&&Y!==hn.OUT_OF_MEMORY){qi=0;return}qi++,qi===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),f.glowLite&&Ee&&Ye(),jn()):qi===4&&f.lampShadows&&(rs=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${rs}`),f.lampShadows=!1,Ge="",ft(),jn())}const le=D=>{const Y=Xe?performance.now():0;Xe&&Ht.push(Y),Xe&&_.info.reset(),ge(D),H(performance.now()),Xe&&(Xe.push(performance.now()-Y),Pt.calls=_.info.render.calls,Pt.tris=_.info.render.triangles)},ge=D=>{ot();const Y=ie.length>0&&_.shadowMap.needsUpdate;if(Y)for(const ne of ie)ne.visible=!0;if(f.glow?f.glowLite?(ut(),Ce.render(b,P)):(ke(),Ee.render(D)):_.render(b,P),Y)for(const ne of ie)ne.visible=!1};let Oe=0;const j={az:I,el:F,dist:30,target:y.clone(),goal:{az:I,el:F,dist:30,target:y.clone()},zoom:1,focus:null,pan:new $,framed:y.clone()},Te={az:I,el:F,zoom:1,pan:new $},Re=(D,Y)=>Y+((D-Y)%360+540)%360-180;let Ae=1,we=1,st=0,je=0,nt=0;const mt=new $,Lt=new $,Xt=new $,jt=new $;function on(D,Y){const ne=Hn(D),he=Hn(Y);jt.set(-Math.sin(ne)*Math.cos(he),-Math.sin(he),-Math.cos(ne)*Math.cos(he)),Lt.set(Math.cos(ne),0,-Math.sin(ne)),Xt.crossVectors(Lt,jt)}function ln(D,Y,ne,he){on(Y,ne);const _e=D.getCenter(new $),qe=Math.max(.3,(we-st-je)/we),We=Math.tan(Hn(P.fov/2))*he*qe,Qe=Math.max(.4,(Ae-nt)/Ae),at=Math.tan(Hn(P.fov/2))*P.aspect*he*Qe;let Rt=0;for(let Tn=0;Tn<8;Tn++){mt.set(Tn&1?D.max.x:D.min.x,Tn&2?D.max.y:D.min.y,Tn&4?D.max.z:D.min.z).sub(_e);const so=mt.dot(jt);Rt=Math.max(Rt,Math.abs(mt.dot(Lt))/at-so,Math.abs(mt.dot(Xt))/We-so)}return{dist:Rt,center:_e}}function E(){const D=j.focus;let Y,ne=.96;const he=S.elevation,_e=S.wallHeight;if(D?.kind==="room"){const at=e.rooms.find(Rt=>Rt.id===D.id);Y=new _i(new $(at.x,he,at.z),new $(at.x+at.w,he+_e*.75,at.z+at.d)),ne=.84}else if(D?.kind==="ac"){const at=ht.get(D.id),Rt=at.group.getWorldPosition(new $),Tn=new $(0,0,1).applyQuaternion(at.group.quaternion);Y=new _i().setFromCenterAndSize(new $(Rt.x+Tn.x*1.3,he+1.25,Rt.z+Tn.z*1.3),new $(3.6,2.6,3.6)),ne=.92}else{const at=S.bounds;Y=new _i(new $(at.minX,he,at.minZ),new $(at.maxX,he+_e*.8,at.maxZ))}const{dist:qe,center:We}=ln(Y,j.goal.az,j.goal.el,ne);j.goal.dist=qe*j.zoom,j.framed.copy(We);const Qe=S.bounds;j.goal.target.copy(We).add(j.pan),j.goal.target.x=Wo(j.goal.target.x,Qe.minX-$o,Qe.maxX+$o),j.goal.target.z=Wo(j.goal.target.z,Qe.minZ-$o,Qe.maxZ+$o),j.pan.subVectors(j.goal.target,We)}function X(D,Y,ne){const he=Hn(j.goal.az),_e=2*ne*Math.tan(Hn(P.fov/2))/we,qe=-Y*_e/Math.max(Jy,Math.sin(Hn(j.goal.el)));return{x:Math.cos(he)*D*_e-Math.sin(he)*qe,z:-Math.sin(he)*D*_e-Math.cos(he)*qe}}let se=!1;function te(){const D=Math.abs(Re(j.goal.az,I)-I)>1||Math.abs(j.goal.el-F)>1||Math.abs(j.zoom-1)>.01||j.pan.lengthSq()>.01;D!==se&&(se=D,c(D))}function K(){j.focus?.kind!=="ac"&&(Te.az=j.goal.az,Te.el=j.goal.el),j.focus||(Te.zoom=j.zoom,Te.pan.copy(j.pan)),te()}function xe(D,Y=!1){const ne=Wt||fn||performance.now()<At,he=Y?1:1-Math.exp(-D*(ne?28:5.5)),_e=j.goal,qe=Math.abs(_e.az-j.az)+Math.abs(_e.el-j.el)+Math.abs(_e.dist-j.dist)*2+j.target.distanceTo(_e.target)*4,We=we/(2*Math.tan(Hn(P.fov)/2)),Qe=v*.5;Oe=(Hn(Math.abs(_e.az-j.az)+Math.abs(_e.el-j.el))*he*Qe/j.dist+Math.abs(_e.dist-j.dist)*he/j.dist*(Qe/j.dist)+j.target.distanceTo(_e.target)*he/j.dist)*We,j.az+=(_e.az-j.az)*he,j.el+=(_e.el-j.el)*he,j.dist+=(_e.dist-j.dist)*he,j.target.lerp(_e.target,he),on(j.az,j.el),P.position.copy(j.target).addScaledVector(jt,-j.dist),P.up.set(0,1,0),P.lookAt(j.target);const at=Hn(j.az);for(const{house:Rt}of U.values())Rt.view(Math.sin(at),Math.cos(at));return Gt(j.az),qe>.002}function ue(D){let Y=!1;for(const{house:ne}of U.values()){const he=ne.update(D);he&&(Y=!0),he==="stopped"&&(C=!0)}return Y}function ye(D={}){let Y=0;for(const[ne,he]of re)he.apply(t.state.lights[ne],{...D,delay:D.stagger?.25+Y++*.06:0});for(const[ne,he]of ht)he.apply(t.state.acs[ne],D);nn()}const Me=t.on(D=>{D.type!=="tick"&&(D.type==="light"?re.get(D.id).apply(t.state.lights[D.id]):D.type==="ac"?ht.get(D.id).apply(t.state.acs[D.id]):ye(),nn())}),Pe=new Dm,lt=new tt;let it=null,ve=null;function et(D,{zones:Y=!1}={}){const ne=n.getBoundingClientRect();lt.set((D.clientX-ne.left)/ne.width*2-1,-((D.clientY-ne.top)/ne.height)*2+1),Pe.setFromCamera(lt,P);const he=Pe.intersectObjects(Ft,!1),_e=he.find(qe=>qe.object.userData.kind!=="room");if(_e)return _e.object.userData;if(Y){const qe=[...N].filter(([Qe])=>Qe.startsWith(`${S.id}|`)).map(([,Qe])=>Qe);let We=null;for(const Qe of Pe.intersectObjects(qe,!1)){const at=Qe.object.userData;if(!at.mask||!Qe.uv)continue;const Rt=Math.min(at.W-1,Math.floor(Qe.uv.x*at.W)),Tn=Math.min(at.H-1,Math.floor((1-Qe.uv.y)*at.H));at.mask[Rt+Tn*at.W]&&(!We||Qe.object.renderOrder>We.renderOrder)&&(We=Qe.object)}if(We)return{kind:"group",id:We.userData.id,x:D.clientX-ne.left,y:D.clientY-ne.top}}return he.length?he[0].object.userData:null}const Et=36;function Ct(D){const Y=n.getBoundingClientRect(),ne=D.clientX-Y.left,he=D.clientY-Y.top;lt.set(ne/Y.width*2-1,-(he/Y.height)*2+1),Pe.setFromCamera(lt,P);const _e=new Map;for(const qe of Pe.intersectObjects(Ft,!1)){const We=qe.object.userData;We.kind!=="room"&&_e.set(`${We.kind}|${We.id}`,{kind:We.kind,id:We.id,d:0})}for(const qe of[...re.values(),...ht.values()]){if(!qe.group.visible||(qe.anchor(mt).project(P),mt.z>1))continue;const We=Math.hypot((mt.x*.5+.5)*Ae-ne,(-mt.y*.5+.5)*we-he),Qe=qe.hit.userData,at=`${Qe.kind}|${Qe.id}`;We<Et&&(!_e.has(at)||_e.get(at).d>We)&&_e.set(at,{kind:Qe.kind,id:Qe.id,d:We})}return[..._e.values()].sort((qe,We)=>qe.d-We.d)}function bt(D){return D?.kind==="light"?re.get(D.id):D?.kind==="ac"?ht.get(D.id):null}function qt(D){const Y=bt(D);return Y?(Y.anchor(mt).project(P),{x:(mt.x*.5+.5)*Ae,y:(-mt.y*.5+.5)*we}):null}function Ve(D,Y){for(const[ne,he]of N)ne.endsWith(`|${D}`)&&(he.userData.goal=Y?1:z)}function tn(D){if(it?.kind===D?.kind&&it?.id===D?.id)return;const ne=bt(it);ne&&(ne.hoverGoal=0),it?.kind==="group"&&Ve(it.id,!1),it=D&&D.kind!=="room"?D:null;const he=bt(it);he&&(he.hoverGoal=1),it?.kind==="group"&&Ve(it.id,!0),n.style.cursor=it?"pointer":ve?.moved?"grabbing":"grab",i(it?{...it,...qt(it)}:null),nn()}const ct=new Map;let Wt=null,fn=null,St=null,Qt=0,At=0;const Zt=()=>{const[D,Y=D]=ct.values();return[D,Y]},kn=()=>{const[D,Y]=Zt();return Math.max(1,Math.hypot(D.x-Y.x,D.y-Y.y))},It=(D,Y)=>{const ne=n.getBoundingClientRect();return{x:D-ne.left-Ae/2+nt/2,y:Y-ne.top-we/2-(st-je)/2}},Bn=()=>{const[D,Y]=Zt();return It((D.x+Y.x)/2,(D.y+Y.y)/2)},yi=D=>{const Y=X(D.x,D.y,j.goal.dist);return{x:j.goal.target.x+Y.x,z:j.goal.target.z+Y.z}};function jr(D,Y){const ne=X(Y.x,Y.y,j.goal.dist);j.pan.set(D.x-ne.x-j.framed.x,0,D.z-ne.z-j.framed.z),E(),K(),nn()}function Ra(D,Y,ne){j.zoom=Wo(D,Ky,Zy),E(),jr(Y,ne)}function Pa(){Wt={fingers:Math.min(2,ct.size),spread:kn(),zoom:j.zoom,spot:yi(Bn())}}const rp=()=>Ra(Wt.zoom*Wt.spread/kn(),Wt.spot,Bn());p("pointerdown",D=>{n.setPointerCapture(D.pointerId),ct.set(D.pointerId,{x:D.clientX,y:D.clientY});const Y=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(ct.size===2||Y){Pa(),ve=null,tn(null),Y&&(n.style.cursor="grabbing");return}if(ct.size>2)return;ve={x:D.clientX,y:D.clientY,az:j.goal.az,el:j.goal.el,moved:!1};const ne=r?et(D,{zones:!0}):null,he=o?Ct(D):[];if(ne&&ne.kind!=="room"||he.length>1){const _e=ve,qe={x:D.clientX,y:D.clientY};_e.hold=setTimeout(()=>{ve!==_e||_e.moved||(_e.held=!0,he.length>1?o(he,qe,"hold"):(bt(ne)?.bump?.(),r(ne)),nn())},450)}}),p("pointermove",D=>{if(ct.has(D.pointerId)&&ct.set(D.pointerId,{x:D.clientX,y:D.clientY}),Wt){ct.size>=Wt.fingers&&rp();return}if(ve){const Y=D.clientX-ve.x,ne=D.clientY-ve.y;!ve.moved&&Math.hypot(Y,ne)>5&&(ve.moved=!0,clearTimeout(ve.hold),tn(null),n.style.cursor="grabbing"),ve.moved&&(j.goal.az=ve.az-Y*.35,j.goal.el=Wo(ve.el+ne*.3,qy,Yy),E(),K(),nn());return}tn(et(D,{zones:!0}))}),p("pointerup",D=>{if(ct.delete(D.pointerId),Wt){ct.size?ct.size>=2&&Pa():(Wt=null,n.style.cursor="grab");return}if(!ve)return;const Y=ve.moved||ve.held;if(clearTimeout(ve.hold),ve=null,n.style.cursor="grab",Y)return;if(o){const he=Ct(D);if(he.length>1){o(he,{x:D.clientX,y:D.clientY},"tap"),nn();return}}const ne=et(D);if(!ne){s(null);return}ne.kind==="light"&&re.get(ne.id).bump(),s(ne),nn()}),p("pointercancel",D=>{ct.delete(D.pointerId),ct.size?Wt&&ct.size>=2&&Pa():(Wt=null,n.style.cursor="grab"),ve&&clearTimeout(ve.hold),ve=null}),p("contextmenu",D=>D.preventDefault()),p("pointerleave",()=>{ve||tn(null)}),p("wheel",D=>{D.preventDefault();const Y=D.ctrlKey||D.metaKey,ne=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Qt>160&&(St=ne?"zoom":"pan"),Qt=D.timeStamp,At=performance.now()+200;const he=D.deltaMode===1?16:1;if(Y||St==="zoom"){const qe=It(D.clientX,D.clientY);Ra(j.zoom*Math.exp(D.deltaY*he*(Y?.0075:.0015)),yi(qe),qe);return}const _e=X(D.deltaX*he,D.deltaY*he,j.goal.dist);j.pan.x+=_e.x,j.pan.z+=_e.z,E(),K(),nn()},{passive:!1}),p("gesturestart",D=>{if(ct.size)return;D.preventDefault();const Y=It(D.clientX,D.clientY);fn={zoom:j.zoom,spot:yi(Y),m:Y}}),p("gesturechange",D=>{fn&&(D.preventDefault(),Ra(fn.zoom/D.scale,fn.spot,fn.m))}),p("gestureend",()=>{fn=null}),n.style.cursor="grab";let di=0,La=0,Ts=0,dr=!1,Cu=I;function nn(D=2){Ts=Math.max(Ts,D),dr&&!di&&(La=performance.now(),eo=0,di=requestAnimationFrame(Ia))}let Qr=0,eo=0;function op(D){if(!(f.maxFps>0))return!1;const Y=1e3/f.maxFps;return Qr+=eo?D-eo:Y,eo=D,Qr<Y-1.5?!0:(Qr=Math.min(Qr-Y,Y),!1)}const Da=.08,ap=.5,hr=()=>Math.min(window.devicePixelRatio||1,f.pixelRatio),Ru=()=>f.motionPixelRatio>0?Math.min(hr(),f.motionPixelRatio):hr();let to=Da,As=0;function Pu(D,Y=!1,ne=!1){return!Y&&D===As?!1:(As=D,_.setPixelRatio(D),_.setSize(Ae,we,!1),Ee?.setPixelRatio(D),Ee?.setSize(Ae,we),Ce&&(_.getDrawingBufferSize(Ze),Ce.setSize(Ze.x,Ze.y,ne)),!0)}function Ia(D){if(di=0,op(D)){dr&&(di=requestAnimationFrame(Ia));return}const Y=Math.min(.05,(D-La)/1e3);La=D;let ne=xe(Y);to=ne&&Oe>=ap||ve?0:to+Y;const he=q.some(We=>We.movie.playing),_e=to<Da||he?Ru():hr(),qe=_e>As&&As>0&&f.sharpFade>0&&!!Ce&&f.glow&&f.glowLite;Pu(_e,!1,qe)&&(ne=!0,qe&&Ce.startFade(f.sharpFade)),Ce?.fading&&(ne=!0),ne=ue(Y)||ne;for(const We of re.values())ne=We.update(Y)||ne;for(const We of ht.values())ne=We.update(Y)||ne;ne=Le.update(Y)||ne;for(const We of N.values()){const Qe=We.material.opacity,at=We.userData.goal;Math.abs(Qe-at)>.005?(We.material.opacity=Qe+(at-Qe)*(1-Math.exp(-Y*8)),ne=!0):Qe!==at&&(We.material.opacity=at,ne=!0)}if(B>0||!ne&&(C||Math.abs(j.az-Cu)>1)){if(B>0||C)for(const We of De)We.needsUpdate=!0;_.shadowMap.needsUpdate=!0,B=Math.max(0,B-1),C=!1,Cu=j.az,ne=!0}(ne||Ts>0)&&(le(Y),Ts=Math.max(0,Ts-1),it&&ne&&i({...it,...qt(it)})),dr&&(ne||Ts>0||As!==hr()&&!q.some(We=>We.movie.playing))&&(di=requestAnimationFrame(Ia))}function no(){const D=n.getBoundingClientRect();!D.width||!D.height||(Ae=D.width,we=D.height,Pu(to<Da?Ru():hr(),!0),P.aspect=Ae/we,P.setViewOffset(Ae,we,nt/2,-(st-je)/2,Ae,we),P.updateProjectionMatrix(),E(),nn(3))}const io={lights:re,acs:ht,zoneMeshes:N,setInsets(D,Y,ne=0){st=D,je=Y,nt=ne,no()},resize:no,get level(){return S.id},setLevel(D){const Y=x.get(D);!Y||Y===S||(S=Y,xt(),j.focus&&Du(j.focus)!==S.id&&(j.focus=null),Gt(j.az),E(),K(),nn(4),a(S.id))},focus(D){const Y=D&&Du(D);Y&&Y!==S.id&&io.setLevel(Y),j.focus=D,j.zoom=D?1:Te.zoom,D?j.pan.set(0,0,0):j.pan.copy(Te.pan),j.goal.az=Re(D?.kind==="ac"?Lu(ht.get(D.id).cfg):Te.az,j.goal.az),j.goal.el=D?.kind==="ac"?30:Te.el,E(),te(),nn()},setTimers(D){let Y=!1;for(const[ne,he]of re)Y=he.setTimer(D.get(ne)||null)||Y;Y&&nn(2)},setPresence(D,Y){Le.set(D,Y),re.get(D)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),nn(3)},setGraphics(D){const Y=f.batch;if(Object.assign(f,D),("pixelRatio"in D||"motionPixelRatio"in D)&&no(),("glow"in D||"glowLite"in D)&&f.glow&&(f.glowLite?ut():ke()),"glowSamples"in D&&Ce&&(Ce.dispose(),Ce=null),f.glowLite&&Ee&&Ye(),"shadowMix"in D&&f.shadowMix!==!1&&(pt.castShadow=f.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){Ge="",ft();for(const ne of De)ne.needsUpdate=!0}if("sunShadows"in D&&(pt.castShadow=f.sunShadows),"sunDetail"in D&&(pt.shadow.mapSize.setScalar(f.sunDetail),pt.shadow.map?.dispose(),pt.shadow.map=null),"windowLight"in D)for(const{beam:ne}of ee)ne.visible=f.windowLight;return B=3,_.shadowMap.needsUpdate=!0,nn(4),"antialias"in D&&D.antialias!==_.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Y||"fastShaders"in D&&!!D.fastShaders!==g.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==g.lightCull},get graphics(){return{...f,drawnPixelRatio:_.getPixelRatio(),size:[Math.round(Ae),Math.round(we)],fault:rs}},measure(D=3){return new Promise(Y=>{const ne=j.goal.az;let he=0;const _e=performance.now(),qe=We=>{he++,j.goal.az=ne+(We-_e)/1e3*40,E(),nn(2),We-_e<D*1e3?requestAnimationFrame(qe):(j.goal.az=ne,E(),nn(3),Y(Math.round(he/(We-_e)*1e4)/10))};requestAnimationFrame(qe)})},bench(D=4){return new Promise(Y=>{const ne=j.goal.az;Xe=[],Ht=[],_.info.autoReset=!1;const he=performance.now(),_e=(We,Qe)=>{const at=[...We].sort((Rt,Tn)=>Rt-Tn);return at.length?Math.round(at[Math.min(at.length-1,Math.floor(at.length*Qe))]*10)/10:null},qe=We=>{if(j.goal.az=ne+(We-he)/1e3*40,E(),nn(2),We-he<D*1e3){requestAnimationFrame(qe);return}const Qe=Xe,at=Ht,Rt=at.slice(1).map((Tn,so)=>Tn-at[so]);Xe=null,_.info.autoReset=!0,j.goal.az=ne,E(),nn(3),Y({fps:Math.round(at.length/((We-he)/1e3)*10)/10,frameMed:_e(Rt,.5),frameP90:_e(Rt,.9),frameP99:_e(Rt,.99),maxFps:f.maxFps||0,cpuMed:_e(Qe,.5),cpuP90:_e(Qe,.9),calls:Pt.calls,tris:Pt.tris,programs:_.info.programs?.length,lights:pe?.filter(Tn=>Tn.visible&&be(Tn)).length??null,fastShaders:{...Ic},renderPixelRatio:As,graphics:io.graphics})};requestAnimationFrame(qe)})},setSun(D){Fe=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,fe(),B=2,nn(3)},setGroups(D){for(const Y of N.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();N.clear();for(const Y of e.levels){const{group:ne,meshes:he}=Sy(e,D,Y);U.get(Y.id).group.add(ne);for(const[_e,qe]of he)qe.userData.goal=z,qe.material.opacity=z,N.set(`${Y.id}|${_e}`,qe)}nn(3)},showGroup(D,Y){for(const[ne,he]of N)ne.endsWith(`|${D}`)&&(he.userData.goal=Y?1:z);nn()},highlight(D,Y){const ne=re.get(D);return ne?(ne.cfg.level!==S.id&&io.setLevel(ne.cfg.level),ne.highlight(Y),nn(),!0):!1},resetView(){Te.az=I,Te.el=F,Te.zoom=1,Te.pan.set(0,0,0),j.zoom=1,j.pan.set(0,0,0),j.goal.az=Re(j.focus?.kind==="ac"?Lu(ht.get(j.focus.id).cfg):I,j.goal.az),j.goal.el=j.focus?.kind==="ac"?30:F,E(),te(),nn()},intro(){ye({instant:!0});for(const D of re.values())D.level=0,D.write();for(const D of ht.values())D.power=0;ye({stagger:!0}),E(),j.az=j.goal.az-16,j.el=j.goal.el+9,j.dist=j.goal.dist*1.28,j.target.copy(j.goal.target),nn(4)},setRunning(D){dr=D,D?nn(4):di&&(cancelAnimationFrame(di),di=0)},renderer:_,dispose({keepRenderer:D=!1}={}){Me(),m.abort(),dr=!1,di&&cancelAnimationFrame(di),di=0,Ye(),me?.dispose(),Ce?.dispose();for(const he of k)he.dispose();if(!D){_.dispose(),_.forceContextLoss();return}const Y=new Set,ne=he=>{he&&!Y.has(he)&&(Y.add(he),he.dispose())};b.traverse(he=>{ne(he.geometry);for(const _e of[].concat(he.material||[]))if(!Vx(_e)){for(const qe of Object.values(_e))qe?.isTexture&&!qe.userData.shared&&ne(qe);ne(_e)}he.isLight&&he.shadow?.map&&he.shadow.dispose()}),b.environment?.isTexture&&ne(b.environment),b.background?.isTexture&&ne(b.background)},settle(D=6){for(let Y=0;Y<D;Y+=.05){xe(.05),ue(.05);for(const ne of re.values())ne.update(.05);for(const ne of ht.values())ne.update(.05)}for(const Y of De)Y.needsUpdate=!0;_.shadowMap.needsUpdate=!0,le(0)}},Lu=D=>I+(jy[D.wall]??0);function Du(D){return D.kind==="room"?e.rooms.find(Y=>Y.id===D.id)?.level:(D.kind==="ac"?ht:re).get(D.id)?.cfg.level}return ye({instant:!0}),no(),xe(0,!0),io}const jy={north:-14,west:14,south:0,east:0};function T(n,e,...t){const[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[o,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")Object.assign(r.style,a);else if(o==="vars")for(const[c,u]of Object.entries(a))r.style.setProperty(c,u);else r.setAttribute(o,a===!0?"":a);for(const o of t.flat(1/0))o==null||o===!1||r.append(o instanceof Node?o:document.createTextNode(String(o)));return r}const Wn=(n,e,t)=>Math.min(t,Math.max(e,n));function Ur({min:n,max:e,step:t=1,value:i,gradient:s,compact:r=!1,labels:o,onInput:a,detent:c=t}){const u=T("div.slider-fill"),l=T("div.slider-thumb"),h=T("div.slider-track",{vars:{"--gradient":s}},u,l),d=T(`div.slider${r?".compact":""}`,h,o?T("div.slider-scale",T("span",o[0]),T("span",o[1])):null);let f=i;const g=b=>{f=b,_(),a(f)},_=()=>{d.style.setProperty("--p",String(Wn((f-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const m=b=>{const P=h.getBoundingClientRect(),M=P.height,R=Wn((b.clientX-P.left-M/2)/(P.width-M),0,1),w=n+R*(e-n);return Wn(Math.round(w/t)*t,n,e)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),d.classList.add("dragging");const P=m(b);P!==f&&g(P)}),h.addEventListener("pointermove",b=>{if(!d.classList.contains("dragging"))return;const P=m(b);P!==f&&g(P)});const p=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),_(),{el:d,set(b){b!==f&&!d.classList.contains("dragging")&&(f=b,_())}}}function Qy(n,e,t,{onClose:i}={}){const s=T("div.menu");let r=!1;const o=()=>{r||(r=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",c,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=m=>{s.contains(m.target)||(e.contains(m.target)&&m.stopPropagation(),o())},c=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};for(const m of t){if(m==="-"){s.append(T("hr"));continue}s.append(T(`button${m.selected?".selected":""}`,{onclick:()=>{o(),m.action()}},T("span",m.label),m.icon))}n.append(s);const u=n.getBoundingClientRect(),l=e.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=l.top-u.top<d+16,g=Wn(l.right-u.left-h,10,u.width-h-10);s.style.left=`${g}px`,s.style.top=f?`${l.bottom-u.top+8}px`:`${l.top-u.top-d-8}px`;const _=Wn((l.left+l.width/2-u.left-g)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",c,!0)},0),o}function eM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,r=Math.max(t,i,s),o=r-Math.min(t,i,s);let a=0;return o>0&&(r===t?a=(i-s)/o%6:r===i?a=(s-t)/o+2:a=(t-i)/o+4,a=(a*60+360)%360),{h:a,s:r===0?0:o/r,v:r}}function wl(n,e,t=1){const i=s=>{const r=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(r,4-r,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const El=.12;function tM({value:n,onInput:e}){const t=T("div.pad-thumb"),i=T("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const r=(u,l,h)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${l*100}%`,t.style.background=h},o=u=>{const l=u&&eM(u);if(!l){i.classList.add("empty");return}r(l.h/360,Wn((1-l.s)/(1-El),0,1),wl(l.h,l.s,1))},a=u=>{const l=i.getBoundingClientRect(),h=Wn((u.clientX-l.left)/l.width,0,1),d=Wn((u.clientY-l.top)/l.height,0,1),f=wl(Math.min(359.9,h*360),1-d*(1-El),1);r(h,d,f),e(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const c=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",c),i.addEventListener("pointercancel",c),i.addEventListener("keydown",u=>{const l={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!l)return;u.preventDefault();const h=Wn((parseFloat(t.style.left)||0)/100+l[0],0,1),d=Wn((parseFloat(t.style.top)||0)/100+l[1],0,1),f=wl(Math.min(359.9,h*360),1-d*(1-El),1);r(h,d,f),e(f)}),o(n),{el:i,set(u){s||o(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const r=Kf(s);i.appendChild(r)}),i},iM=(n,e={})=>{const i={...nM,...e};return Kf(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Al=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Eh={power:gb,sun:Sh,sofa:Lb,film:UM,moon:lb,door:PM,ceiling:$M,pendant:ZM,spots:_h,floor:qM,table:XM,strip:bh,chandelier:zM,sconce:KM,track:Ib,linear:xh,cove:db,mirror:vb,garden:FM,downlight:EM,pictureLight:BM,stepLight:kM,uplight:Bb,lantern:YM,cluster:oM,ring:Vb,flood:Sh,utensils:Yb,pencil:fb,wand:Jb,car:gM,evCharger:IM,curtain:ub,shutter:fM,cool:Pb,heat:NM,dry:DM,fan:Al,auto:xb,wind:jb,leaf:QM,down:_M,back:xM,plus:mb,minus:xh,thermo:Hb,sliders:Cb,check:vM,home:GM,settings:wb,ac:rM,folder:OM,plug:yh,dim:kb,bright:Ob,tv:$b,bed:dM,palette:cb,sparkles:bh,close:Qb,shield:Eb,link:eb,copy:CM,chat:ob,book:pM,terminal:zb,rotate:yb,globe:HM,laptop:JM,clock:TM,box:Tl,download:LM,undo:Xb,activity:sM,key:WM,external:cM,camera:mM,stop:Fb,homeassistant:VM,phone:Rb,radar:Mh,ok:wM,alert:SM,next:yM,unlink:qb,spinner:nb,bridge:bb,bulb:_h,list:tb,trash:Wb,fit:Sb,redo:_b,map:sb,opening:RM,furniture:lM,layers:jM,stairs:bM,rotateCw:Mb,zoomIn:eS,zoomOut:tS,split:Nb,duplicate:AM,window:aM,room:Ub,switch:Gb,outlet:yh,ceilingFan:Al,speaker:Db,soundbar:uM,appliance:Tl,washer:wh,dryer:wh,fridge:Tl,maximize:rb,minimize:ab,lock:ib,presence:Mh,bike:hM,floorFan:Al,volume:Kb,muted:Zb,play:pb,pause:hb,skipBack:Tb,skipFwd:Ab,up:MM};function Ue(n,e=18,t=1.8){const i=iM(Eh[n]||Eh.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const Fc="house3d:kiosk",Oc="house3d-kiosk",nS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,iS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Zf(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function Th(n,e){if(!n||n.getElementById(Oc))return!!n;const t=document.createElement("style");return t.id=Oc,t.textContent=e,n.appendChild(t),!0}function Ah(n){n?.getElementById(Oc)?.remove()}const Su=()=>{try{return localStorage.getItem(Fc)==="1"}catch{return!1}};function Jf(){const{main:n,root:e}=Zf(),t=Th(n,nS),i=Th(e,iS);return t&&i}function jf(){const{main:n,root:e}=Zf();Ah(n),Ah(e)}function sS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function rS(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function oS(){const n=!Su();try{n?localStorage.setItem(Fc,"1"):localStorage.removeItem(Fc)}catch{}return n?(sS(),{on:n,ok:Jf()}):(jf(),rS(),{on:n,ok:!0})}function aS(){if(Su()){let n=0;const e=setInterval(()=>{(Jf()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",jf)}const Ch=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Cl="house3d_auto_",wu=["light","switch","cover","fan","climate","media_player","scene","script","input_boolean","lock"],Eu=["light","switch","cover","binary_sensor","input_boolean","media_player","climate","lock","person","device_tracker"],Tu=["sensor"],Rh=n=>String(n).padStart(2,"0"),lS=n=>`${n<0?"-":""}${Rh(Math.floor(Math.abs(n)/60))}:${Rh(Math.abs(n)%60)}:00`;function si(n){const e=un();if(!e)return[];const t=i=>{const s=e.entities?.[i],r=s?.area_id||e.devices?.[s?.device_id]?.area_id;return r&&e.areas?.[r]?.name||""};return Object.values(e.states).filter(i=>n.includes(i.entity_id.split(".")[0])&&!e.entities?.[i.entity_id]?.hidden).map(i=>({id:i.entity_id,name:i.attributes.friendly_name||i.entity_id,area:t(i.entity_id),domain:i.entity_id.split(".")[0],dc:i.attributes.device_class||"",unit:i.attributes.unit_of_measurement||""})).sort((i,s)=>(i.area+i.name).localeCompare(s.area+s.name))}const Zr=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"",Au=(n,e)=>n.find(t=>t.id===e);function Ar(n,e,t,{multi:i=!1,placeholder:s="Search a device…"}={}){let r=i?[...e||[]]:e||null;const o=T("input.rt-input",{type:"search",placeholder:s}),a=T("div.au-menu"),c=T("div.au-chips"),u=T("div.au-picker",c,o,a),l=()=>{c.replaceChildren(...(i?r:r?[r]:[]).map(d=>T("span.au-chip",Zr(Au(n,d))||d,T("button",{"aria-label":"Remove",onclick:()=>{r=i?r.filter(f=>f!==d):null,l(),t(r)}},"×")))),o.hidden=!i&&!!r},h=()=>{const d=o.value.trim().toLowerCase();if(!d){a.replaceChildren();return}const f=n.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(d)).slice(0,8);a.replaceChildren(...f.map(g=>T("button.au-opt",{onclick:()=>{r=i?[...new Set([...r,g.id])]:g.id,o.value="",a.replaceChildren(),l(),t(r)}},T("b",g.name),T("small",`${g.area||g.domain}`))))};return o.addEventListener("input",h),l(),u}const fs=(n,e,t)=>{const i=T("div.disp-seg"),s=()=>i.replaceChildren(...n.map(([r,o])=>T(`button.pill${e()===r?".on":""}`,{onclick:()=>{t(r),s()}},o)));return s(),i},Cr=(n,e,{min:t=0,max:i=999,step:s=1,width:r=80}={})=>T("input.rt-input",{type:"number",min:t,max:i,step:s,value:n,style:{width:`${r}px`},oninput:o=>e(Number(o.target.value))});function cS(n){const e=n.triggers.map(s=>s.type==="time"?{trigger:"time",at:`${s.at}:00`}:s.type==="sun"?{trigger:"sun",event:s.event,...s.offset?{offset:lS(s.offset)}:{}}:s.type==="state"?{trigger:"state",entity_id:s.entity,to:s.to,...s.for?{for:{minutes:s.for}}:{}}:s.type==="above"||s.type==="below"?{trigger:"numeric_state",entity_id:s.entity,[s.type]:s.value}:null).filter(Boolean),t=n.conditions.map(s=>s.type==="days"?{condition:"time",weekday:s.days}:s.type==="between"?{condition:"time",after:`${s.after}:00`,before:`${s.before}:00`}:s.type==="dark"?{condition:"state",entity_id:"sun.sun",state:"below_horizon"}:s.type==="state"?{condition:"state",entity_id:s.entity,state:s.is}:null).filter(Boolean),i=n.actions.flatMap(s=>{if(s.type==="on"||s.type==="off"||s.type==="toggle"){if(!s.entities?.length)return[];const r=s.entities.filter(o=>o.startsWith("light."));if(s.type==="on"&&s.brightness&&r.length){const o=s.entities.filter(a=>!a.startsWith("light."));return[{action:"light.turn_on",target:{entity_id:r},data:{brightness_pct:s.brightness}},...o.length?[{action:"homeassistant.turn_on",target:{entity_id:o}}]:[]]}return[{action:`homeassistant.turn_${s.type==="toggle"?"toggle":s.type}`.replace("turn_toggle","toggle"),target:{entity_id:s.entities}}]}if(s.type==="scene"&&s.entity)return[{action:"scene.turn_on",target:{entity_id:s.entity}}];if(s.type==="wait")return[{delay:{minutes:s.minutes||1}}];if(s.type==="notify"){const r={title:s.title||"Home",message:s.message||""};return s.target==="persistent"?[{action:"persistent_notification.create",data:r}]:[{action:`notify.${s.target}`,data:r}]}return[]});return{id:n.id,alias:n.name,description:`Made in House 3D. ${uS(n)}`,mode:"restart",triggers:e,conditions:t,actions:i}}function uS(n){const e=[...si(Eu),...si(wu),...si(Tu)],t=r=>Zr(Au(e,r))||r,i=n.triggers.map(r=>r.type==="time"?`at ${r.at}`:r.type==="sun"?`${r.event}${r.offset?` ${r.offset>0?"+":""}${r.offset}m`:""}`:r.type==="state"?`${t(r.entity)} → ${r.to}${r.for?` for ${r.for}m`:""}`:`${t(r.entity)} ${r.type} ${r.value}`).join(" or "),s=n.actions.map(r=>r.type==="wait"?`wait ${r.minutes}m`:r.type==="notify"?"notify":r.type==="scene"?`scene ${t(r.entity)}`:`${r.type} ${(r.entities||[]).length} device${(r.entities||[]).length===1?"":"s"}`).join(", then ");return`When ${i||"…"}: ${s||"…"}`}function Qf(n){const e=o=>o==null?[]:Array.isArray(o)?o:[o],t=o=>{if(o==null)return 0;if(typeof o=="object")return(o.hours||0)*60+(o.minutes||0);const[a,c]=String(o).replace("-","").split(":").map(Number);return(String(o).startsWith("-")?-1:1)*((a||0)*60+(c||0))},i=e(n.triggers||n.trigger).map(o=>{const a=o.trigger||o.platform;return a==="time"?{type:"time",at:String(o.at||"22:00").slice(0,5)}:a==="sun"?{type:"sun",event:o.event||"sunset",offset:t(o.offset)}:a==="state"?{type:"state",entity:e(o.entity_id)[0],to:o.to||"on",for:t(o.for)}:a==="numeric_state"?{type:o.above!=null?"above":"below",entity:e(o.entity_id)[0],value:o.above??o.below}:null}).filter(Boolean),s=e(n.conditions||n.condition).map(o=>o.condition==="time"&&o.weekday?{type:"days",days:e(o.weekday)}:o.condition==="time"?{type:"between",after:String(o.after||"18:00").slice(0,5),before:String(o.before||"23:00").slice(0,5)}:o.condition==="state"&&o.entity_id==="sun.sun"?{type:"dark"}:o.condition==="sun"?{type:"dark"}:o.condition==="state"?{type:"state",entity:e(o.entity_id)[0],is:o.state||"on"}:null).filter(Boolean),r=e(n.actions||n.action).map(o=>{const a=o.action||o.service||"",c=e(o.target?.entity_id||o.entity_id||o.data?.entity_id);return o.delay!=null?{type:"wait",minutes:Math.max(1,t(o.delay))}:/scene\.turn_on/.test(a)?{type:"scene",entity:c[0]}:/notify\./.test(a)?{type:"notify",target:a.split(".")[1],title:o.data?.title||"",message:o.data?.message||""}:/persistent_notification\.create/.test(a)?{type:"notify",target:"persistent",title:o.data?.title||"",message:o.data?.message||""}:/toggle$/.test(a)?{type:"toggle",entities:c}:/turn_off$|close_cover$/.test(a)?{type:"off",entities:c}:/turn_on$|open_cover$/.test(a)?{type:"on",entities:c,brightness:o.data?.brightness_pct||null}:null}).filter(Boolean);return{id:n.id,name:n.alias||"Automation",triggers:i,conditions:s,actions:r}}function dS(){const n=si(["light"]),e=si(["binary_sensor"]).find(o=>o.dc==="motion"||o.dc==="occupancy"),t=si(["cover"]),i=Object.keys(un()?.services?.notify||{}).find(o=>o.startsWith("mobile_app_"))||"persistent",s=n.filter(o=>/outdoor|garden|facade|entrance|gate/i.test(`${o.area} ${o.name}`)).map(o=>o.id).slice(0,6),r=n[0]?.id;return[r&&{title:`Tell me when ${Zr(n[0])} turns on`,a:{name:`${n[0].name} on → notify`,triggers:[{type:"state",entity:r,to:"on"}],conditions:[],actions:[{type:"notify",target:i,title:"Home",message:`${Zr(n[0])} turned on`}]}},s.length&&{title:"Outdoor lights on at sunset, off at midnight",a:{name:"Outdoor lights",triggers:[{type:"sun",event:"sunset",offset:0}],conditions:[],actions:[{type:"on",entities:s},{type:"wait",minutes:300},{type:"off",entities:s}]}},e&&r&&{title:`Motion at ${e.area||e.name} at night → light on for 3 min`,a:{name:"Night motion light",triggers:[{type:"state",entity:e.id,to:"on"}],conditions:[{type:"dark"}],actions:[{type:"on",entities:[n.find(o=>o.area&&o.area===e.area)?.id||r],brightness:40},{type:"wait",minutes:3},{type:"off",entities:[n.find(o=>o.area&&o.area===e.area)?.id||r]}]}},t.length&&{title:"Close all curtains / shutters at sunset",a:{name:"Close covers at sunset",triggers:[{type:"sun",event:"sunset",offset:15}],conditions:[],actions:[{type:"off",entities:t.map(o=>o.id)}]}},n.length&&{title:"Everything off at 1:00 on weekdays",a:{name:"Lights off at night",triggers:[{type:"time",at:"01:00"}],conditions:[{type:"days",days:["sun","mon","tue","wed","thu"]}],actions:[{type:"off",entities:n.map(o=>o.id)}]}}].filter(Boolean)}function ep(){const n=un();return Object.keys(n?.states||{}).find(e=>e.startsWith("ai_task."))||null}async function hS(n){const e=un(),t=ep();if(!t)throw new Error("no-ai");const i=[...si(wu),...si(Eu),...si(Tu)].filter((u,l,h)=>h.findIndex(d=>d.id===u.id)===l).map(u=>`${u.id} | ${Zr(u)}${u.dc?` | ${u.dc}`:""}${u.unit?` | ${u.unit}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(u=>u.startsWith("mobile_app_")),r=`You write Home Assistant automations. The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences, in Home Assistant's automation format:
{"alias": "...", "triggers": [...], "conditions": [...], "actions": [...]}
Use only: triggers "time" (at HH:MM:SS), "sun" (event sunset|sunrise, offset "+/-HH:MM:SS"), "state" (entity_id, to, optional for {minutes}), "numeric_state" (entity_id, above|below);
conditions "time" (weekday list of mon..sun, or after/before), "state" (entity_id, state; use sun.sun below_horizon for "at night");
actions "homeassistant.turn_on|turn_off|toggle" or "light.turn_on" (data brightness_pct) with target.entity_id list, "scene.turn_on", {"delay": {"minutes": N}},
"notify.<service>" with data title/message (phones: ${s.join(", ")||"none"}), "persistent_notification.create".
Pick entity ids ONLY from this list (id | area · name | class | unit):
${i}`,o=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:r,entity_id:t},return_response:!0}),a=o?.response?.data??o?.response,c=typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a;return Qf(c)}function fS(n,e){const t=un(),i=si(Eu),s=si(wu),r=si(Tu),o=si(["scene"]),a=Object.keys(t?.services?.notify||{}).filter(h=>h.startsWith("mobile_app_"));async function c(){e.headSlot.replaceChildren();const h=Object.values(t?.states||{}).filter(p=>p.entity_id.startsWith("automation.")&&String(p.attributes.id||"").startsWith(Cl)),d=Object.values(t?.states||{}).filter(p=>p.entity_id.startsWith("automation.")&&!String(p.attributes.id||"").startsWith(Cl)),f=T("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),g=T("button.pill.primary",{onclick:()=>m()},Ue("sparkles",14),"Make it"),_=T("div.au-ai-note");async function m(){const p=f.value.trim();if(!p){e.toast("Write your idea first");return}if(!ep()){_.replaceChildren(Ue("alert",14),T("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile, pick a ready-made idea below or build it step by step."));return}g.disabled=!0,_.replaceChildren(Ue("spinner",14),T("span","Thinking…"));try{const b=await hS(p);b.id=null,_.replaceChildren(),e.toast("Here is a draft: check it, then Save"),l(b)}catch(b){_.replaceChildren(Ue("alert",14),T("span",`The AI could not make it: ${b?.message||b}. Try saying it differently, or build it below.`))}finally{g.disabled=!1}}n.replaceChildren(T("div.au-ai",f,T("div.au-ai-row",g,T("button.pill",{onclick:()=>l(null)},Ue("plus",14),"Build step by step"))),_,T("div.field-label",T("span","Ideas")),T("div.au-ideas",dS().map(p=>T("button.au-idea-btn",{onclick:()=>l({...p.a,id:null})},Ue("wand",14),p.title))),T("div.field-label",T("span",`Made here (${h.length})`)),h.length?T("div.rt-list",h.map(p=>u(p,!0))):T("div.sheet-note","None yet."),d.length?T("div.field-label",T("span",`Other automations in Home Assistant (${d.length})`)):null,d.length?T("div.rt-list",d.map(p=>u(p,!1))):null)}function u(h,d){const f=h.state==="on",g=T(`button.round${f?".on":""}`,{title:f?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",f?"turn_off":"turn_on",{entity_id:h.entity_id}),setTimeout(c,400)}},Ue("power",15));return T("div.rt-row",T("span.rt-ic",Ue("wand",17)),T("div.rt-txt",T("b",h.attributes.friendly_name),T("small",f?h.attributes.last_triggered?`Last ran ${new Date(h.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),T("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:h.entity_id}),e.toast("Running")}},Ue("play",15)),g,d?T("button.round",{title:"Edit",onclick:async()=>{const _=await t.callApi("GET",`config/automation/config/${h.attributes.id}`);l(Qf({..._,id:h.attributes.id}))}},Ue("pencil",15)):null,d?T("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${h.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${h.attributes.id}`),e.toast("Deleted"),setTimeout(c,600))}},Ue("trash",15)):null)}function l(h){const d=h?structuredClone(h):{id:null,name:"",triggers:[{type:"state",entity:null,to:"on",for:0}],conditions:[],actions:[{type:"notify",target:a[0]||"persistent",title:"Home",message:""}]},f=T("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:d.name,oninput:w=>{d.name=w.target.value}}),g=T("div.au-steps"),_=T("div.au-steps"),m=T("div.au-steps"),p=(w,O,...y)=>T("div.au-step",T("div.au-step-head",T("b",w),O?T("button.round",{"aria-label":"Remove",onclick:O},Ue("close",13)):null),...y),b=()=>g.replaceChildren(...d.triggers.map((w,O)=>{const y=d.triggers.length>1?()=>{d.triggers.splice(O,1),b()}:null,v=fs([["state","A device changes"],["time","At a time"],["sun","Sunset / sunrise"],["above","A sensor value"]],()=>w.type==="below"?"above":w.type,S=>{d.triggers[O]=S==="time"?{type:"time",at:"22:00"}:S==="sun"?{type:"sun",event:"sunset",offset:0}:S==="above"?{type:"above",entity:null,value:30}:{type:"state",entity:null,to:"on",for:0},b()});let x=null;if(w.type==="time"&&(x=T("input.rt-input.rt-time",{type:"time",value:w.at,oninput:S=>{w.at=S.target.value||"22:00"}})),w.type==="sun"&&(x=T("div.au-line",fs([["sunset","Sunset"],["sunrise","Sunrise"]],()=>w.event,S=>{w.event=S}),T("span","minutes ±"),Cr(w.offset,S=>{w.offset=S},{min:-240,max:240,width:76}))),w.type==="state"){const S=(w.entity||"").split(".")[0],I=S==="cover"?[["open","Opens"],["closed","Closes"]]:S==="binary_sensor"?[["on","Detects / opens"],["off","Clears / closes"]]:S==="person"||S==="device_tracker"?[["home","Comes home"],["not_home","Leaves"]]:[["on","Turns on"],["off","Turns off"]];x=T("div",Ar(i,w.entity,F=>{w.entity=F,b()}),w.entity?T("div.au-line",fs(I,()=>w.to,F=>{w.to=F}),T("span","and stays for"),Cr(w.for||0,F=>{w.for=F},{width:70}),T("span","min")):null)}return(w.type==="above"||w.type==="below")&&(x=T("div",Ar(r,w.entity,S=>{w.entity=S,b()},{placeholder:"Search a sensor (temperature, humidity…)"}),T("div.au-line",fs([["above","Goes above"],["below","Goes below"]],()=>w.type,S=>{w.type=S}),Cr(w.value,S=>{w.value=S},{min:-100,max:1e4,step:.5,width:90}),T("span",Au(r,w.entity)?.unit||"")))),p(O?"Or when":"When",y,v,x)}),T("button.pill.au-add",{onclick:()=>{d.triggers.push({type:"time",at:"22:00"}),b()}},Ue("plus",13),"Another trigger")),P=()=>_.replaceChildren(...d.conditions.map((w,O)=>{const y=()=>{d.conditions.splice(O,1),P()};return w.type==="days"?p("Only on",y,T("div.disp-seg",Ch.map(([v,x])=>T(`button.pill${w.days.includes(v)?".on":""}`,{onclick:()=>{w.days=w.days.includes(v)?w.days.filter(S=>S!==v):[...w.days,v],w.days.length||(w.days=[v]),P()}},x)))):w.type==="between"?p("Only between",y,T("div.au-line",T("input.rt-input.rt-time",{type:"time",value:w.after,oninput:v=>{w.after=v.target.value}}),T("span","and"),T("input.rt-input.rt-time",{type:"time",value:w.before,oninput:v=>{w.before=v.target.value}}))):w.type==="dark"?p("Only when it is dark (after sunset, before sunrise)",y):p("Only if",y,Ar(i,w.entity,v=>{w.entity=v}),fs([["on","is On / open"],["off","is Off / closed"]],()=>w.is,v=>{w.is=v}))}),T("div.disp-seg",T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"days",days:Ch.map(([w])=>w)}),P()}},Ue("plus",13),"Days"),T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"between",after:"18:00",before:"23:59"}),P()}},Ue("plus",13),"Hours"),T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"dark"}),P()}},Ue("plus",13),"Only at night"),T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"state",entity:null,is:"on"}),P()}},Ue("plus",13),"A device is…"))),M=()=>m.replaceChildren(...d.actions.map((w,O)=>{const y=d.actions.length>1?()=>{d.actions.splice(O,1),M()}:null,v=fs([["on","Turn on"],["off","Turn off"],["toggle","Toggle"],["scene","Scene"],["wait","Wait"],["notify","Notify"]],()=>w.type,S=>{d.actions[O]=S==="wait"?{type:"wait",minutes:5}:S==="notify"?{type:"notify",target:a[0]||"persistent",title:"Home",message:""}:S==="scene"?{type:"scene",entity:null}:{type:S,entities:w.entities||[],brightness:null},M()});let x=null;if(w.type==="on"||w.type==="off"||w.type==="toggle"){const S=(w.entities||[]).some(I=>I.startsWith("light."));x=T("div",Ar(s,w.entities,I=>{w.entities=I,M()},{multi:!0,placeholder:"Add devices… (lights, shutters, AC…)"}),w.type==="on"&&S?T("div.au-line",T("span","Lights at"),Cr(w.brightness||100,I=>{w.brightness=I},{min:1,max:100,width:70}),T("span","%")):null)}return w.type==="scene"&&(x=Ar(o,w.entity,S=>{w.entity=S},{placeholder:"Search a Home Assistant scene…"})),w.type==="wait"&&(x=T("div.au-line",T("span","Wait"),Cr(w.minutes,S=>{w.minutes=S},{min:1,max:1440,width:80}),T("span","minutes, then the next step"))),w.type==="notify"&&(x=T("div",fs([...a.map(S=>[S,S.replace("mobile_app_","").replace(/_/g," ")]),["persistent","Home Assistant"]],()=>w.target,S=>{w.target=S}),T("input.rt-input",{type:"text",placeholder:"Title",value:w.title,oninput:S=>{w.title=S.target.value}}),T("input.rt-input",{type:"text",placeholder:"Message, e.g. The living room light is on",value:w.message,oninput:S=>{w.message=S.target.value}}))),p(O?"Then":"Do",y,v,x)}),T("button.pill.au-add",{onclick:()=>{d.actions.push({type:"on",entities:[],brightness:null}),M()}},Ue("plus",13),"Another step"));async function R(){if(!d.name.trim()){e.toast("Give it a name"),f.focus();return}if(d.triggers.some(w=>(w.type==="state"||w.type==="above"||w.type==="below")&&!w.entity)){e.toast("Pick the device for “When”");return}if(!d.actions.length){e.toast("Add at least one step");return}d.name=d.name.trim(),d.id||=`${Cl}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${d.id}`,cS(d)),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(c,900)}catch(w){e.toast(`Could not save: ${w?.body?.message||w?.message||w}`)}}n.replaceChildren(T("div.field-label",T("span","Name")),f,T("div.field-label",T("span","When")),g,T("div.field-label",T("span","Only if (optional)")),_,T("div.field-label",T("span","Do")),m,T("div.rt-actions",T("button.pill",{onclick:()=>c()},"Cancel"),T("button.pill.primary",{onclick:R},Ue("check",15),"Save"))),e.headSlot.replaceChildren(T("button.pill.primary.rt-save-top",{onclick:R},Ue("check",15),"Save")),b(),P(),M()}if(!t?.callApi||!t.user?.is_admin){n.replaceChildren(T("div.sheet-note","Automations need Home Assistant and an admin user."));return}c()}const pS=["sun","moon","bed","sofa","film","utensils","door","sparkles"],kc=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],mS=[-60,-30,-15,0,15,30,60],gS=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function tp(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":kc.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function vS(n,e){const t={};for(const[i,s]of Object.entries(n)){const r=e.lightCfg.get(i),o=r&&ii(r)?r.link.id:null;if(!o)continue;const a=o.split(".")[0];a==="cover"?t[o]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[o]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[o]={state:s.on?"on":"off"}}return t}function _S(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function Ph(n,e,{remove:t=!1}={}){const i=un();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,r=c=>i.callApi("DELETE",c).catch(()=>{});if(t)return await r(`config/scene/config/${s}`),await r(`config/automation/config/${s}`),{removed:!0};const o=vS(n.lights,e);if(!Object.keys(o).length)return await r(`config/scene/config/${s}`),await r(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:o});const a=_S(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${tp(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:o}}]}):await r(`config/automation/config/${s}`),{linked:Object.keys(o).length,automation:!!a}}async function Lh(){return structuredClone(await Yh()||await $c())}function xS(n,e,t,{tab:i="scenes"}={}){const s=T("div.rt-body"),r=T("div.sheet-sub","Scenes for buttons · automations that run by themselves"),o=T("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",r,o);a.classList.add("rt-sticky");let c=i;const u=T("div.disp-seg.rt-tabs"),l=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([P,M])=>T(`button.pill${c===P?".on":""}`,{onclick:()=>{c=P,l(),h()}},M))),h=()=>c==="autos"?fS(s,{toast:t.toast,headSlot:o}):m(),d=[a,u,s],f=n.lights.filter(P=>!P.dumb&&!(P.plate&&!ii(P))),g=new Map(n.rooms.map(P=>[P.id,P.name])),_=new Map;for(const P of f)_.has(P.room)||_.set(P.room,[]),_.get(P.room).push(P);function m(){o.replaceChildren();const P=n.scenes;s.replaceChildren(T("button.pill.primary.rt-new",{onclick:()=>{p(null)}},Ue("plus",15),"New scene"),P.length?T("div.rt-list",P.map(M=>T("div.rt-row",T("span.rt-ic",Ue(M.icon,18)),T("div.rt-txt",T("b",M.name),T("small",M.routine?tp(M.routine.when):"Button only")),T("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(M.id),t.toast(`${M.name} on`)}},Ue("play",15)),T("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>p(M)},Ue("pencil",15)),T("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},Ue("trash",15))))):null,T("div.sheet-note",Ue("sparkles",16),T("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function p(P){const M=P?structuredClone({...P,routine:P.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},R=M.routine.when;R.days||=kc.map(([U])=>U),R.at||="22:30",R.offset??=0;const w=T("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:U=>{M.name=U.target.value}}),O=T("div.disp-seg"),y=()=>O.replaceChildren(...pS.map(U=>T(`button.pill.rt-icon${M.icon===U?".on":""}`,{onclick:()=>{M.icon=U,y()}},Ue(U,16)))),v=T("div.rt-devices"),x=()=>v.replaceChildren(...[..._].map(([U,N])=>T("div.rt-room",T("div.rt-room-head",T("b",g.get(U)||U),T("button.pill",{onclick:()=>{for(const V of N)M.lights[V.id]={on:!0,...V.capabilities.includes("brightness")?{brightness:1}:{}};x()}},"All on"),T("button.pill",{onclick:()=>{for(const V of N)M.lights[V.id]={on:!1};x()}},"All off"),T("button.pill",{onclick:()=>{for(const V of N)delete M.lights[V.id];x()}},"Not in scene")),N.map(V=>{const z=M.lights[V.id],ie=z?z.on?"on":"off":"skip",re=De=>{De==="skip"?delete M.lights[V.id]:De==="off"?M.lights[V.id]={on:!1}:M.lights[V.id]={on:!0,...V.capabilities.includes("brightness")?{brightness:z?.brightness??1}:{}},x()},Le=ie==="on"&&V.capabilities.includes("brightness")?Ur({min:5,max:100,step:1,value:Math.round((z.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:De=>{M.lights[V.id].brightness=De/100}}).el:null;return T(`div.rt-dev${ie!=="skip"?".picked":""}`,{"data-id":V.id},T("div.rt-dev-top",T("span.rt-dev-ic",Ue(V.type,15)),T("span.rt-dev-name",V.name,ii(V)?null:T("small"," · not linked")),T("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([De,$e])=>T(`button.pill${ie===De?".on":""}`,{onclick:()=>re(De)},$e)))),Le)})))),S=T("div.disp-seg"),I=T("div.rt-when"),F=()=>{S.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([N,V])=>T(`button.pill${R.kind===N?".on":""}`,{onclick:()=>{R.kind=N,F()}},V)));const U=T("div.disp-seg",kc.map(([N,V])=>T(`button.pill${R.days.includes(N)?".on":""}`,{onclick:()=>{R.days=R.days.includes(N)?R.days.filter(z=>z!==N):[...R.days,N],R.days.length||(R.days=[N]),F()}},V)));I.replaceChildren(R.kind==="time"?T("input.rt-input.rt-time",{type:"time",value:R.at,oninput:N=>{R.at=N.target.value||"22:30"}}):null,R.kind==="sunset"||R.kind==="sunrise"?T("div.disp-seg",mS.map(N=>T(`button.pill${R.offset===N?".on":""}`,{onclick:()=>{R.offset=N,F()}},N===0?"On time":`${N>0?"+":"−"}${Math.abs(N)} min`))):null,R.kind!=="none"?T("div.field-label",T("span","Days")):null,R.kind!=="none"?U:null)},k=new Set(f.map(U=>U.id)),L=e.on(U=>{if(!v.isConnected){L();return}if(U.type!=="light"||!k.has(U.id))return;const N=f.find(ie=>ie.id===U.id),V=e.state.lights[U.id];M.lights[U.id]=V.on?{on:!0,...N.capabilities.includes("brightness")&&V.brightness!=null?{brightness:V.brightness}:{}}:{on:!1},x();const z=v.querySelector(`[data-id="${CSS.escape(U.id)}"]`);z&&(z.scrollIntoView({block:"nearest",behavior:"smooth"}),z.classList.add("flash"),setTimeout(()=>z.classList.remove("flash"),900))}),B=T("button.pill.primary",{onclick:()=>C()},Ue("check",15),"Save");async function C(){if(!M.name.trim()){t.toast("Give the scene a name"),w.focus();return}if(!Object.keys(M.lights).length){t.toast("Pick at least one light (On or Off)");return}B.disabled=!0;try{const U=await Lh();U.scenes||=[],M.name=M.name.trim(),M.id||=`${gS(M.name)}_${Math.random().toString(36).slice(2,6)}`;const N={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...R}}};R.kind==="none"&&(N.routine.when={kind:"none"});const V=U.scenes.findIndex(ie=>ie.id===M.id);V>=0?U.scenes[V]={...U.scenes[V],...N}:U.scenes.push(N);const z=await Ph(N,e);await Bl(U),t.toast(z.skipped?"Saved in House 3D (Home Assistant automations need an admin)":z.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${z.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(U){B.disabled=!1,t.toast(`Could not save: ${U?.message||U}`)}}s.replaceChildren(T("div.field-label",T("span","Name")),w,T("div.field-label",T("span","Icon")),O,T("div.field-label",T("span","Lights")),T("div.rt-tip",Ue("sparkles",14),T("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),T("div.disp-seg",T("button.pill",{onclick:()=>{M.lights={};for(const U of f){const N=e.state.lights[U.id];N?.on&&(M.lights[U.id]={on:!0,...U.capabilities.includes("brightness")&&N.brightness!=null?{brightness:N.brightness}:{}})}x(),t.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),T("button.pill",{onclick:()=>{for(const U of f)M.lights[U.id]={on:!1};x()}},"Everything off"),T("button.pill",{onclick:()=>{M.lights={},x()}},"Clear")),v,T("div.field-label",T("span","When")),S,I,T("div.rt-actions",T("button.pill",{onclick:()=>m()},"Cancel"),B)),o.replaceChildren(T("button.pill.primary.rt-save-top",{onclick:()=>C()},Ue("check",15),"Save")),y(),x(),F(),w.focus()}async function b(P){if(confirm(`Delete “${P.name}”? Its Home Assistant scene and automation go too.`))try{const M=await Lh();M.scenes=(M.scenes||[]).filter(R=>R.id!==P.id),await Ph(P,e,{remove:!0}),await Bl(M),t.toast(`${P.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){t.toast(`Could not delete: ${M?.message||M}`)}}return l(),h(),{nodes:d,update(){}}}const Rl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},yS={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},MS={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Dh=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],bS="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",Ih="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",SS="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Pl=new Je("#17274f"),ms=new Je,Ll=n=>`#${n.getHexString()}`;function Dl(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function wS(n,e){const t=Wn((n-e.min)/(e.max-e.min),0,1);return ms.set("#1c4fc0").lerp(new Je("#8a3d12"),t).clone()}function ES(n,e,t,{onFocus:i,onMenu:s}){const{state:r}=t,o={room:"all",sheet:null,level:e.levels[0].id};let a=null;const c=new Map(e.rooms.map(H=>[H.id,H.name])),u=e.lights.filter(H=>!H.plate&&!H.dumb&&!H.device);let l=new Map,h=new Map;const d=[];function f(H,le){const ge=H.members.filter(Oe=>t.lightCfg.get(Oe)?.critical);if(!ge.length){m.toggle(H,le);return}for(const Oe of H.members)ge.includes(Oe)||t.setLight(Oe,{on:le});ie(`${H.name}: left ${ge.map(Oe=>t.lightCfg.get(Oe).name).join(", ")} as it is (critical)`)}let g=0;const _=H=>(H?.link?.id||"").startsWith("media_player.");let m=null,p=new Map;const b=new Map(e.rooms.map(H=>[H.id,H.level])),P=e.levels.length>1,M=T("canvas",{tabindex:-1}),R=T("div.tooltip"),w=T("div.home-sub"),O=T("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Q},Ue("power",21,2.2)),y=T("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(y)},Ue("settings",17)),v=T("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(v,"scan")},Ue("camera",17)),x=T("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(x,"kiosk")},Ue(Su()?"minimize":"maximize",17)),S=T("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Ye({kind:"routines",tab:"autos"})},Ue("wand",17)),I=T("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(I,"layout")},Ue("split",17)),F=T("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(F,"agent")},Ue("sparkles",13,2.2),T("span","AI")),k=T("div.scenes"),L=T("div.groups");L.style.display="none";const B=T("div.rooms"),C=T("span.title"),U=T("div.grid"),N=T("section.panel",k,L,B,T("div.list-head",C,T("button.pill",{onclick:()=>Kt(!0)},"All on"),T("button.pill",{onclick:()=>Kt(!1)},"All off")),T("div.devices",U));e.hideRoomList&&N.classList.add("no-list");const V=T("section.sheet.hidden");V.inert=!0;const z=T("div.panel-toast");function ie(H,le=null){z.replaceChildren(...le?[T("span.toast-ai",Ue("sparkles",13,2.2),le),T("span",H)]:[H]),z.classList.toggle("ai",!!le),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const re=T("div.confirm.hidden"),Le=T("div.ring.hidden"),De=new Map,$e=T("div.floors",{role:"group","aria-label":"Floors",hidden:!P},e.levels.map(H=>{const le=T("span.count.zero","0"),ge=T("button.floor",{"aria-label":H.name,onclick:()=>{rn(H.id)}},T("span",H.name),le);return De.set(H.id,{b:ge,count:le}),ge})),q=T("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},Ue("fit",15,2)),J=T("div.card-clip",T("div.stage",M,$e,q),T("div.tint"),T("header.top",T("div.home",T("div.home-badge",Ue("home",17)),T("div",T("div.home-name",e.name),w)),F,x,I,v,S,y,O),R,N,V,z,re,Le),Se=T("div.card.booting",T("div.notch"),J);n.replaceChildren(Se);const Ke=new Map;for(const H of e.scenes){const le=T("button.scene",{onclick:()=>{t.applyScene(H.id)}},Ue(H.icon,19),H.name);Ke.set(H.id,le),k.append(le)}k.append(T("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Ye({kind:"routines"})}},Ue("plus",19),"New"));const Ne="house3d:room",_t=120*1e3,zt=()=>{try{return localStorage.getItem(Ne)||null}catch{return null}},ft=H=>{try{H?localStorage.setItem(Ne,H):localStorage.removeItem(Ne)}catch{}};let ht=Date.now();for(const H of["pointerdown","keydown","wheel"])n.addEventListener(H,()=>{ht=Date.now()},{capture:!0,passive:!0});function Ft(){const H=zt();H&&xt.has(H)&&o.room!==H&&Gt(H)}setInterval(()=>{!o.sheet&&zt()&&Date.now()-ht>_t&&Ft()},15e3);const xt=new Map;for(const H of[{id:"all",name:"All"},...e.rooms.filter(le=>!le.hidden&&le.active!==!1)]){const le=T("span.count.zero","0"),ge=T("button.room",{onclick:()=>{Gt(H.id)}},H.name,le);xt.set(H.id,{b:ge,count:le}),B.append(ge)}function Gt(H){H!=="all"&&!xt.has(H)||(o.room===H&&(H="all"),o.room=H,me(),jn(),xt.get(H).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(H==="all"?null:{kind:"room",id:H}))}function rn(H){o.room!=="all"&&b.get(o.room)!==H&&(o.room="all",me()),a?.setLevel(H),Vt(H)}function Vt(H){o.level!==H&&(o.level=H,P&&o.room==="all"&&me(),jn())}function Bt(H){return o.room==="all"||H.room===o.room}function Kt(H){if(o.room==="all"){t.setAllLights(H);return}for(const le of u)le.room===o.room&&!le.critical&&t.setLight(le.id,{on:H})}function Q(){if(Object.values(r.lights).some(le=>le.on)||Object.values(r.acs).some(le=>le.on)){t.setAllLights(!1);for(const le of Object.keys(r.acs))t.acCfg.get(le).critical||t.setAC(le,{on:!1})}else t.setAllLights(!0)}const sn=new Map;function pt(H){const le=H.capabilities.includes("brightness"),ge=()=>H.capabilities.length>0||_(H)||l.has(H.id),Oe=T("div.tile-sub"),j=qn?null:T("button.tile-more",{"aria-label":`${H.name} settings`,onclick:we=>{we.stopPropagation(),Ye({kind:"light",id:H.id})}},Ue("sliders",15)),Te=T(`div.tile${le?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":H.name},T("div.bubble",Ue(H.plate||H.device||H.capabilities.length?H.type:"plug",19)),T("div.tile-text",T("div.tile-name",H.name),Oe),H.critical?T("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Ue("lock",14,2.2)):null,j,T("div.tile-level"));let Re=null;Te.addEventListener("pointerdown",we=>{if(we.target.closest(".tile-more")||we.button!==0)return;Te.setPointerCapture(we.pointerId);const st=r.lights[H.id];Re={x:we.clientX,y:we.clientY,start:st.on?st.brightness:0,moved:!1,step:null},Te.classList.add("pressed"),qn&&ge()&&(Re.hold=setTimeout(()=>{!Re||Re.moved||(Re=null,Te.classList.remove("pressed"),Ye({kind:"light",id:H.id}))},420))}),Te.addEventListener("pointermove",we=>{if(!Re)return;const st=we.clientX-Re.x;if(Math.hypot(st,we.clientY-Re.y)>8&&clearTimeout(Re.hold),!Re.moved&&le&&Math.abs(st)>6&&Math.abs(st)>Math.abs(we.clientY-Re.y)&&(Re.moved=!0,Te.classList.add("dragging")),Re.moved){const je=Wn(Re.start+st/Te.clientWidth,0,1),nt=Math.round(je*20);nt!==Re.step&&(Re.step,Re.step=nt),t.setLight(H.id,je<.04?{on:!1}:{on:!0,brightness:je})}});const Ae=we=>{if(!Re)return;const st=!Re.moved&&we.type==="pointerup";clearTimeout(Re.hold),Re=null,Te.classList.remove("pressed","dragging"),st&&de(H.id)};return Te.addEventListener("pointerup",Ae),Te.addEventListener("pointercancel",Ae),Te.addEventListener("keydown",we=>{(we.key===" "||we.key==="Enter")&&(we.preventDefault(),de(H.id))}),{el:Te,cfg:H,kind:"light",update(){const we=r.lights[H.id];Te.classList.toggle("on",we.on),Te.style.setProperty("--c",Ll(na(we,ms))),Te.style.setProperty("--level",we.on?String(we.brightness):"0");const st=h.get(H.id),je=st?`${Dl(H,we)} · off in ${Of(st.left)}`:Dl(H,we);Oe.textContent=o.room==="all"&&!qn?`${je} · ${c.get(H.room)}`:je,Te.classList.toggle("timing",!!st),j&&(j.hidden=!ge())}}}function G(H){const le=T("div.tile-sub"),ge=T("div.value"),Oe=T("div.bubble"),j=Ae=>we=>{we.stopPropagation();const st=r.acs[H.id];t.setAC(H.id,{on:!0,target:st.target+Ae})},Te=T("div.tile.ac",{role:"button",tabindex:0,"aria-label":H.name,onclick:()=>Ye({kind:"ac",id:H.id})},Oe,T("div.tile-text",T("div.tile-name",H.name),le),H.critical?T("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Ue("lock",14,2.2)):null,T("div.stepper",T("button",{"aria-label":"Cooler",onclick:j(-1)},Ue("minus",15,2.2)),ge,T("button",{"aria-label":"Warmer",onclick:j(1)},Ue("plus",15,2.2))),T("button.mini-power",{"aria-label":`${H.name} power`,onclick:Ae=>{Ae.stopPropagation();const we=!r.acs[H.id].on;fe(H,we,()=>{t.setAC(H.id,{on:we})})}},Ue("power",16,2.2)));Te.addEventListener("keydown",Ae=>{Ae.key==="Enter"&&Ye({kind:"ac",id:H.id})});let Re=null;return{el:Te,cfg:H,kind:"ac",update(){const Ae=r.acs[H.id];Te.classList.toggle("on",Ae.on),Te.classList.toggle("idle",Ae.on&&Ae.idle),Te.style.setProperty("--c",Vn[Ae.mode]),Re!==Ae.mode&&(Oe.replaceChildren(Ue(H.type==="thermostat"?"thermo":Ae.mode,19)),Re=Ae.mode),ge.textContent=`${Ae.target}°`,le.textContent=`${Ae.on?Ae.idle?"Idle":Rl[Ae.mode]:"Off"} · Room ${Ae.roomTemp.toFixed(qn?0:1)}°`}}}for(const H of e.acs)sn.set(H.id,G(H));const A=new Set(e.lights.filter(H=>ii(H)).map(H=>H.id)),ee=new Set(e.lights.filter(H=>H.plate).map(H=>H.id)),ce=H=>H.plate?A.has(H.id):H.dumb?A.has(H.poweredBy)&&ee.has(H.poweredBy):!0;for(const H of e.lights)ce(H)&&sn.set(H.id,pt(H));function de(H){const le=t.lightCfg.get(H);fe(le,!r.lights[H].on,()=>{a?.lights.get(H)?.bump(),t.toggleLight(H)})}const Ie=H=>["tv","soundbar"].includes(H?.type)||(H?.link?.id||"").startsWith("media_player."),Fe=(H,le)=>H?.confirm===!0||Ie(H)&&H?.confirm!==!1||!le&&H?.confirmOff===!0;function fe(H,le,ge){if(!Fe(H,le)){ge();return}const Oe=()=>{re.classList.add("hidden"),re.replaceChildren()};re.replaceChildren(T("div.confirm-box",T("div.confirm-title",`Turn ${H.name} ${le?"on":"off"}?`),T("div.confirm-actions",T("button.pill",{onclick:Oe},"Cancel"),T("button.pill.primary",{onclick:()=>{Oe(),ge()}},le?"Turn on":"Turn off")))),re.classList.remove("hidden"),re.onclick=j=>{j.target===re&&Oe()}}function me(){const H=[];let le=0;const ge=j=>{j.el.style.setProperty("--i",le++),H.push(j.el)},Oe=[...e.levels].sort((j,Te)=>(Te.id===o.level)-(j.id===o.level));for(const j of Oe){const Te=H.length;for(const Re of e.rooms){if(Re.level!==j.id||o.room!=="all"&&Re.id!==o.room)continue;const Ae=[...sn.values()].filter(we=>we.cfg.room===Re.id);Ae.length&&(o.room==="all"&&H.push(T("div.group-label",Re.name)),Ae.filter(we=>we.kind==="ac").forEach(ge),Ae.filter(we=>we.kind==="light").forEach(ge))}P&&o.room==="all"&&H.length>Te&&H.splice(Te,0,T("div.level-label",j.name))}H.length?qn&&e.lights.some(j=>j.capabilities.length&&Bt(j))&&H.push(T("div.grid-hint","Touch and hold a light for brightness and colour")):H.push(T("div.group-label","No devices in this room yet")),U.replaceChildren(...H),U.parentElement.scrollTop=0}let Ee=null;function Ye(H){o.sheet=H,H.kind==="group"&&m?.show(p.get(H.id),!0),Ee=H.kind==="routines"?xS(e,t,{sheetHead:Ce,toast:ie,close:ke},{tab:H.tab||"scenes"}):H.kind==="display"?yt():H.kind==="ac"?ut(H.id):H.kind==="group"?Ht(H.id):_(t.lightCfg.get(H.id))?Xe(H.id):hn(H.id),clearInterval(g),Ee.live&&(g=setInterval(()=>Ee?.update(),1e3)),V.replaceChildren(...Ee.nodes),N.classList.add("hidden"),V.classList.remove("hidden"),N.inert=!0,V.inert=!1,Se.classList.add("detail"),En(),H.kind!=="display"&&H.kind!=="routines"&&i(H.kind==="ac"?H:{kind:"room",id:t.lightCfg.get(H.kind==="group"?p.get(H.id).members[0]:H.id).room}),jn()}function ke(){return o.sheet?(clearInterval(g),o.sheet.kind==="group"&&m?.show(p.get(o.sheet.id),!1),o.sheet=null,Ee=null,V.classList.add("hidden"),N.classList.remove("hidden"),N.inert=!1,V.inert=!0,Se.classList.remove("detail"),i(o.room==="all"?null:{kind:"room",id:o.room}),jn(),!0):!1}function Ce(H,le,ge){return T("div.sheet-head",T("button.round",{"aria-label":"Back",onclick:ke},Ue("back",19,2.2)),T("div.sheet-title",T("div.sheet-name",H),le),ge)}function Ze(H){const le=T("span.num"),ge=T("div.big",le,T("small",H));let Oe=null;return{el:ge,set(j,Te){ge.classList.toggle("off",Te),j!==Oe&&(Oe!==null&&(le.classList.remove("tick-up","tick-down"),le.offsetWidth,le.classList.add(j>Oe?"tick-up":"tick-down")),le.textContent=j,Oe=j)}}}function ut(H){const le=t.acCfg.get(H),ge=()=>r.acs[H],Oe=E=>t.setAC(H,E),j=t.acCfg.get(H),Te=T("div.sheet-sub"),Re=T("button.round.power",{"aria-label":"Power",onclick:()=>{const E=!ge().on;fe(j,E,()=>{Oe({on:E})})}},Ue("power",21,2.2)),Ae=Ze("°C"),we=T("button.toggle-chip",{onclick:()=>{Oe({eco:!ge().eco})}},Ue("leaf",17),"Eco Mode",T("span.switch")),st=Ur({min:le.min,max:le.max,value:ge().target,gradient:bS,labels:[`${le.min}°`,`${le.max}°`],onInput:E=>Oe({on:!0,target:E})}),je=()=>t.acFeatures(H),nt=(E,X,se,te,K)=>{const xe=T("div.option-value");let ue=T("span");const ye=T("button.option",{onclick:()=>{ye.classList.add("open"),Qy(J,ye,te().map(Pe=>({label:se[Pe],selected:ge()[E]===Pe,icon:ge()[E]===Pe?Ue("check",16,2.4):null,action:()=>{Oe(E==="mode"?{on:!0,mode:Pe}:{[E]:Pe})}})),{onClose:()=>ye.classList.remove("open")})}},ue,T("span.corner",Ue("down",15,2.2)),T("div.option-label",X),xe);let Me=null;return{el:ye,update(){xe.textContent=se[ge()[E]];const Pe=K||ge().mode;if(Me!==Pe){const lt=Ue(Pe,24,1.6);ue.replaceWith(lt),ue=lt,Me=Pe}}}},mt=nt("mode","Mode",Rl,()=>je().modes,null),Lt=nt("fan",qn?"Fan":"Fan speed",yS,()=>je().fans,"fan"),Xt=nt("swing","Airflow",MS,()=>Vp,"wind"),jt=T("div.option-value"),on=T("button.option",{onclick:()=>{Oe({sleep:!ge().sleep})}},Ue("moon",24,1.6),T("span.corner.dot"),T("div.option-label","Sleep"),jt),ln=T("div.options",mt.el,Lt.el,on,Xt.el);return{nodes:[Ce(le.name,Te,Re),T("div.readout",Ae.el,we),T("div.slider-row",T("button.round",{"aria-label":"Cooler",onclick:()=>{Oe({on:!0,target:ge().target-1})}},Ue("minus",18,2.2)),st.el,T("button.round",{"aria-label":"Warmer",onclick:()=>{Oe({on:!0,target:ge().target+1})}},Ue("plus",18,2.2))),ln],update(){const E=ge(),X=je(),se=[[mt.el,X.modes.length>0],[Lt.el,X.fans.length>0],[on,X.sleep],[Xt.el,X.swing]];for(const[te,K]of se)te.hidden=!K;we.hidden=!X.eco,ln.style.gridTemplateColumns=`repeat(${se.filter(([,te])=>te).length||1}, 1fr)`,Re.classList.toggle("on",E.on),Te.replaceChildren(Ue("thermo",14),"Room ",T("b",`${E.roomTemp.toFixed(1)}°C`),T("span.live",{style:{background:E.on?Vn[E.mode]:"rgba(255,255,255,.25)",boxShadow:E.on&&!E.idle?`0 0 8px ${Vn[E.mode]}`:"none"}})),Ae.set(E.target,!E.on),st.set(E.target),we.classList.toggle("on",E.eco),mt.update(),Lt.update(),Xt.update(),on.classList.toggle("active",E.sleep),jt.textContent=E.sleep?"On":"Off"}}}function yt(){const H=T("div.sheet-sub"),le=()=>a?a.graphics:ti();let ge=null;const Oe=ue=>{vh(ue),Nc(),a?.setGraphics(ue)&&ie("This one takes effect after a refresh (button below)"),xe.update()},j=(ue,ye,Me)=>{const Pe=T("div.disp-seg");return{el:Pe,draw:()=>Pe.replaceChildren(...ue.map(([it,ve])=>T(`button.pill${ye()===it?".on":""}`,{onclick:()=>{Me(it)}},ve)))}},Te=(()=>{const ue=T("button.disp-toggle",{onclick:()=>{Oe({maxFps:(le().maxFps||0)>0?0:60})}},T("span.disp-knob"),T("span",T("b","Lock to 60 fps"),T("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ue,draw:()=>ue.classList.toggle("on",(le().maxFps||0)>0)}})(),Re=(ue,ye,Me)=>{const Pe=T("button.disp-toggle",{onclick:()=>{Oe({[ue]:!le()[ue]})}},T("span.disp-knob"),T("span",T("b",ye),Me?T("small",Me):null));return{el:Pe,draw:()=>Pe.classList.toggle("on",!!le()[ue])}},Ae=j([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],$f,ue=>{Gy(ue),xe.update()}),we=j([[null,"Whole home"],...[...xt.keys()].filter(ue=>ue!=="all").map(ue=>[ue,c.get(ue)])],zt,ue=>{ft(ue),ue&&Ft(),xe.update()}),st=j([["low","Low power"],["full","Full"],["device","Device default"]],()=>$y()?Object.entries(gh).find(([,ue])=>Object.entries(ue).every(([ye,Me])=>ti()[ye]===Me))?.[0]||null:"device",ue=>{const ye=ue==="device"?Wy():vh(gh[ue]);Nc(),a?.setGraphics({...ye})&&ie("This one takes effect after a refresh (button below)"),xe.update()}),je=j([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ti().pixelRatio,ue=>Oe({pixelRatio:ue})),nt=j([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ti().motionPixelRatio>0?ti().motionPixelRatio:null,ue=>Oe({motionPixelRatio:ue})),mt=j([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ti().sharpFade??0,ue=>Oe({sharpFade:ue})),Lt=j([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ti().sunDetail,ue=>Oe({sunDetail:ue})),Xt=j([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ti().lampShadowCap,ue=>Oe({lampShadowCap:ue})),jt=j([[0,"Off"],[4,"4×"]],()=>ti().glowSamples,ue=>Oe({glowSamples:ue})),on=[Te,Re("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Re("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Re("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Re("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Re("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],ln=[Re("glow","Glow","bloom around lit lamps"),Re("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Re("sunShadows","Sun shadows"),Re("windowLight","Window light","soft daylight beams"),Re("antialias","Smooth edges","MSAA; after a refresh"),Re("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],E=T("span.disp-fps","—"),X=T("p.timer-note.disp-note.disp-fault"),se=T("button.pill",{onclick:async()=>{a&&(se.disabled=!0,E.textContent="measuring for 4 s…",ge=a.bench?await a.bench(4):{fps:await a.measure(3)},se.disabled=!1,xe.update())}},Ue("activity",14),"Benchmark"),te=T("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Ue("rotate",14),"Refresh dashboard (load updates)"),xe={nodes:[Ce("Display",H,null),T("div.field-label",T("span","Layout")),Ae.el,T("div.field-label",T("span","Room on this device")),we.el,T("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),T("div.field-label",T("span","Graphics on this device")),st.el,T("div.field-label",T("span","Resolution when still (pixels per screen point)")),je.el,T("div.field-label",T("span","Resolution while moving")),nt.el,T("div.field-label",T("span","Sharpen after moving")),mt.el,T("div.disp-toggles",ln.map(ue=>ue.el)),T("div.field-label",T("span","Sun shadow detail")),Lt.el,T("div.field-label",T("span","Performance")),T("div.disp-toggles",on.map(ue=>ue.el)),T("div.field-label",T("span","Lamps casting shadows, at most")),Xt.el,T("div.field-label",T("span","Glow smoothing (MSAA; costly on old tablets)")),jt.el,T("div.disp-row",se,E),X,te,T("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ue=le();Ae.draw(),we.draw(),st.draw(),je.draw(),nt.draw(),mt.draw(),Lt.draw(),Xt.draw(),jt.draw();for(const Pe of[...ln,...on])Pe.draw();H.replaceChildren(`${xs.gpu||"GPU unknown"} · started ${xs.low?"low power":"full"} (${xs.source})`),X.hidden=!ue.fault,X.textContent=ue.fault?`Graphics fallback: ${ue.fault}. Refresh to try again.`:"";const ye=ue.size?`${ue.size[0]}×${ue.size[1]}`:"",Me=ge;E.textContent=Me==null?`drawing ${ye} at ${ue.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${Me.fps} fps`,Me.frameP90!=null?`p90 ${Me.frameP90} ms`:null,Me.calls!=null?`${Me.calls} draws`:null,Me.cpuMed!=null?`CPU ${Me.cpuMed} ms`:null,Me.renderPixelRatio?`while moving at ${Me.renderPixelRatio}× (${ye})`:`${ye} at ${ue.drawnPixelRatio}×`,Me.fastShaders?`fast shaders ${Object.values(Me.fastShaders).filter(Boolean).length}/${Object.keys(Me.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return xe}const Z={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},Be=H=>H?.tvColour?{...H.tvColour}:{...Z},pe=H=>H?.tvColour?e.lights.find(le=>le.id===H.tvColour.light&&le.follow):e.lights.find(le=>le.follow),ze=()=>e.lights.filter(H=>(H.capabilities||[]).includes("color")&&H.link?.service==="homeassistant"&&String(H.link.id||"").startsWith("light.")),Ge=H=>!!an(`script.lamp_step_${String(H).split(".")[1]}`)||/KAJPLATS/i.test(Nu(H));function be(H){let le=!1;for(const ge of e.lights){if(ge.type!=="tv")continue;const Oe=pe(ge),j=an(Be(ge).target)?.state;if(!(!Oe||!j)){if(j===H.link?.id)return Oe.follow;Oe.id===H.id&&(le=!0)}}return le?null:H.follow||null}function ot(H){const le=Be(H);if(!an(le.interval)&&!an(le.band))return null;const ge=pe(H),Oe=(K,xe)=>Yi("input_number","set_value",{value:xe},K).catch(ue=>ie(ue.message||String(ue))),j=K=>e.lights.find(xe=>xe.link?.id===K)?.name||an(K)?.attributes?.friendly_name||K,Te=()=>an(le.target)?an(le.target).state:null,Re=T("b"),Ae=ge?T("button.disp-toggle",{onclick:K=>{K.currentTarget.classList.toggle("on"),Yi("input_boolean","toggle",{},ge.follow).catch(xe=>ie(xe.message||String(xe)))}},T("span.disp-knob"),T("span",Re,T("small","takes the colour of the top of the screen"))):null,we=async K=>{const xe=an(le.target)?.attributes?.options||[];try{xe.includes(K)||await Yi("input_select","set_options",{options:[...xe,K]},le.target),await Yi("input_select","select_option",{option:K},le.target)}catch(ue){ie(ue.message||String(ue))}},st=T("div.field-label",T("span","Light that follows")),je=T("div.tv-target");let nt=null;const mt=()=>{const K=Te();st.style.display=je.style.display=K==null?"none":"";const xe=ze(),ue=JSON.stringify([K,xe.map(Me=>[Me.id,Me.name])]);if(K==null||ue===nt)return;nt=ue;const ye=xe.filter((Me,Pe)=>xe.findIndex(lt=>lt.link.id===Me.link.id)===Pe).map(Me=>[Me.link.id,Me.name]);if(ye.some(([Me])=>Me===K)||ye.push([K,j(K)]),ye.length<=4)je.replaceChildren(T("div.disp-seg",...ye.map(([Me,Pe])=>T(`button.pill${Me===K?".on":""}`,{onclick:()=>{we(Me)}},Pe))));else{const Me=T("select.media-select",{"aria-label":"Light that follows",onchange:()=>we(Me.value)},...ye.map(([Pe,lt])=>T("option",{value:Pe},lt)));Me.value=K,je.replaceChildren(Me)}},Lt=(K,xe)=>{const ue=T("div.disp-seg");let ye=null;return{row:ue,draw:()=>{const Pe=Number(an(K)?.state);Pe!==ye&&(ye=Pe,ue.replaceChildren(...xe.map(([lt,it])=>T(`button.pill${Pe===lt?".on":""}`,{onclick:()=>{Oe(K,lt)}},it))))}}},Xt=Lt(le.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),jt=Lt(le.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),on=Lt(le.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ln=T("div.field-label",T("span","Fade")),E=T("p.timer-note","This lamp can’t fade; steps only."),X=T("span"),se=T("span");return{el:T("div.tv-colour",Ae,st,je,T("div.field-label",T("span","Colour sampled every"),X),Xt.row,T("div.field-label",T("span","Top band of the picture"),se),jt.row,T("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Ae?.classList.toggle("on",an(ge.follow)?.state==="on");const K=Te();Ae&&(Re.textContent=`${K?j(K):ge.name} follows the picture`),mt();const xe=!!(K&&an(le.fade)),ue=xe&&!Ge(K);ln.style.display=on.row.style.display=ue?"":"none",E.style.display=xe&&!ue?"":"none",xe&&!ue&&(E.textContent=/KAJPLATS/i.test(Nu(K))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ue&&on.draw(),Xt.draw(),jt.draw();const ye=Number(an(le.interval)?.state),Me=Number(an(le.band)?.state);X.textContent=Number.isFinite(ye)?ye===0?"as fast as it can":`${ye} s + sampling`:"—",se.textContent=Number.isFinite(Me)?`top ${Me} %`:"—"}}}function Xe(H){const le=t.lightCfg.get(H),ge=le.link.id,Oe=()=>an(ge),j=(ve,et)=>oo(ge,ve,et).catch(Et=>ie(`${le.name}: ${Et.message||Et.code||Et}`)),Te=T("div.sheet-sub"),Re=T("button.round.power",{"aria-label":"Power",onclick:()=>de(H)},Ue("power",21,2.2)),Ae=Ze("%"),we=[Ce(le.name,Te,Re),T("div.readout",Ae.el)];let st=0;const je=Ur({min:0,max:100,value:Math.round((Oe()?.attributes?.volume_level??0)*100),gradient:Ih,detent:5,onInput:ve=>{st=Date.now(),Ae.set(ve,!1),clearTimeout(je.t),je.t=setTimeout(()=>j("volume_set",{volume_level:ve/100}),150)}}),nt=T("button.round",{"aria-label":"Mute",onclick:()=>{j("volume_mute",{is_volume_muted:!Oe()?.attributes?.is_volume_muted})}},Ue("speaker",18)),mt=T("div.slider-row",nt,je.el,T("button.round",{"aria-label":"Louder",onclick:()=>{j("volume_up")}},Ue("plus",18))),Lt=T("div.media-transport",T("button.round",{"aria-label":"Previous",onclick:()=>j("media_previous_track")},Ue("skipBack",18,2.2)),T("button.round.play",{"aria-label":"Play or pause",onclick:()=>{j("media_play_pause")}},Ue("play",20,2.2)),T("button.round",{"aria-label":"Next",onclick:()=>j("media_next_track")},Ue("skipFwd",18,2.2))),Xt=Lt.children[1],jt=T("select.media-select",{onchange:()=>j("select_source",{source:jt.value})}),on=T("select.media-select",{onchange:()=>j("select_sound_mode",{sound_mode:on.value})}),ln=T("label.media-field",T("span","Input"),jt),E=T("label.media-field",T("span","Sound mode"),on),X=T("div.sheet-note");let se=null,te=null,K=null,xe=null,ue=null,ye=null;if(le.remote||le.volumeScript){const ve=St=>Yi("remote","send_command",{command:St},le.remote).catch(Qt=>ie(`Remote: ${Qt.message||Qt.code||Qt}`)),et=St=>(le.volumeScript?Yi("script",le.volumeScript.replace(/^script\./,""),{steps:St}):oo(ge,St>0?"volume_up":"volume_down")).catch(Qt=>ie(`Volume: ${Qt.message||Qt.code||Qt}`)),Et=(St,Qt,At,Zt="")=>{let kn=0;const It=()=>{clearInterval(kn),kn=0};return T(`button.round${Zt}`,{"aria-label":St,onpointerdown:Bn=>{Bn.preventDefault(),At(),It(),kn=setInterval(At,260)},onpointerup:It,onpointerleave:It,onpointercancel:It,oncontextmenu:Bn=>Bn.preventDefault()},Qt)},Ct=(St,Qt,At,Zt="")=>T(`button.round${Zt}`,{"aria-label":St,onclick:()=>{At()}},Qt);te=le.volumeScript?e.lights.find(St=>St.type==="soundbar"&&St.room===le.room&&St.link?.service==="homeassistant"&&St.link.id.startsWith("media_player."))?.link.id||null:ge;const bt=te;K=T("div.vol-track",T("i.vol-fill")),xe=T("span.vol-pct",""),ue=T("button.vol-mute",{"aria-label":"Mute",onclick:()=>{bt&&oo(bt,"volume_mute",{is_volume_muted:!an(bt)?.attributes?.is_volume_muted}).catch(St=>ie(`Mute: ${St.message||St.code||St}`))}},Ue("volume",20,2));let qt=null;const Ve=St=>{const Qt=K.getBoundingClientRect();return Wn(1-(St.clientY-Qt.top)/Qt.height,0,1)},tn=St=>{st=Date.now(),K.style.setProperty("--v",String(St)),xe.textContent=`${Math.round(St*100)}%`};K.addEventListener("pointerdown",St=>{!bt||an(bt)?.attributes?.volume_level==null||(St.preventDefault(),K.setPointerCapture(St.pointerId),qt=!0,tn(Ve(St)))}),K.addEventListener("pointermove",St=>{qt&&tn(Ve(St))});const ct=St=>{if(!qt)return;qt=null;const Qt=Ve(St);tn(Qt),oo(bt,"volume_set",{volume_level:Math.round(Qt*100)/100}).catch(At=>ie(`Volume: ${At.message||At.code||At}`))};K.addEventListener("pointerup",ct),K.addEventListener("pointercancel",()=>{qt=null});const Wt=le.remote?T("div.dpad-ring",Et("Up",Ue("up",26,2.4),()=>ve("DPAD_UP"),".arrow.up"),Et("Left",Ue("back",26,2.4),()=>ve("DPAD_LEFT"),".arrow.left"),Et("Right",Ue("next",26,2.4),()=>ve("DPAD_RIGHT"),".arrow.right"),Et("Down",Ue("down",26,2.4),()=>ve("DPAD_DOWN"),".arrow.down"),Ct("OK",T("span","OK"),()=>ve("DPAD_CENTER"),".ok")):null;ye=le.remote?Ct("Play or pause",Ue("play",20,2.2),()=>ve("MEDIA_PLAY_PAUSE")):null;const fn=le.remote?T("div.remote-keys",Ct("Back",Ue("undo",20,2.2),()=>ve("BACK")),Ct("Home",Ue("home",20,2),()=>ve("HOME")),ye):null;se=T("div.remote-body",T("div.remote-main",Wt,fn),T("div.vol-pill",ue,Et("Volume up",Ue("plus",20,2.4),()=>et(1),".vol-key"),K,Et("Volume down",Ue("minus",20,2.4),()=>et(-1),".vol-key"),xe))}const Me=le.type==="tv"?ot(le):null,Pe=T("div.field-label",T("span","Volume")),lt=T("div.field-label",T("span","Playback"));we.push(...se?[T("div.field-label",T("span","Remote")),se]:[],Pe,mt,lt,Lt,...Me?[T("div.field-label",T("span","Backlight from the picture")),Me.el]:[],ln,E,X);const it=(ve,et,Et)=>{const Ct=JSON.stringify(et);ve.dataset.key!==Ct&&(ve.dataset.key=Ct,ve.replaceChildren(...et.map(bt=>T("option",{value:bt},bt)))),Et!=null&&document.activeElement!==ve&&(ve.value=Et)};return{nodes:we,live:!0,update(){const ve=Oe(),et=ve?.attributes||{},Et=r.lights[H].on;Re.classList.toggle("on",Et);const Ct=[et.app_name,et.media_title].filter(Boolean).join(" · ");Te.replaceChildren(c.get(le.room)," · ",T("b",ve?ve.state==="unavailable"?"Offline":ve.state[0].toUpperCase()+ve.state.slice(1):"Not found"),Ct?` · ${Ct}`:"");const qt=et.volume_level!=null&&!le.volumeScript&&!se;mt.style.display=Pe.style.display=qt?"":"none",qt&&Date.now()-st>2500&&(je.set(Math.round(et.volume_level*100)),Ae.set(Math.round(et.volume_level*100),!Et||et.is_volume_muted)),qt||Ae.set(Et?100:0,!Et),we[1].style.display=se?"none":"",nt.classList.toggle("on",!!et.is_volume_muted);const Ve=ve?.state==="playing";Xt.replaceChildren(Ue(Ve?"pause":"play",20,2.2)),ye?.replaceChildren(Ue(Ve?"pause":"play",20,2.2));const tn=["playing","paused","buffering"].includes(ve?.state)||!!et.media_title;if(lt.style.display=Lt.style.display=tn?"":"none",K){const ct=te?an(te)?.attributes||{}:{},Wt=ct.volume_level!=null;K.classList.toggle("unknown",!Wt),Wt&&Date.now()-st>2500&&(K.style.setProperty("--v",String(ct.volume_level)),xe.textContent=ct.is_volume_muted?"muted":`${Math.round(ct.volume_level*100)}%`),Wt||(xe.textContent=""),ue.replaceChildren(Ue(ct.is_volume_muted?"muted":"volume",20,2)),ue.classList.toggle("on",!!ct.is_volume_muted)}ln.style.display=Array.isArray(et.source_list)&&et.source_list.length?"":"none",Array.isArray(et.source_list)&&it(jt,et.source_list,et.source),E.style.display=Array.isArray(et.sound_mode_list)&&et.sound_mode_list.length?"":"none",Array.isArray(et.sound_mode_list)&&it(on,et.sound_mode_list,et.sound_mode),X.textContent=ve?`${ge}${et.source?` · input ${et.source}`:""}`:`${ge} is not in Home Assistant right now`,Me?.update()}}}function Ht(H){const le=p.get(H),ge=le.members.filter(Te=>r.lights[Te]),Oe=[...new Set(ge.flatMap(Te=>t.lightCfg.get(Te).capabilities))],j=()=>r.lights[ge.find(Te=>r.lights[Te].on)||ge[0]];return hn(ge[0],{name:le.name,caps:Oe,s:j,set:Te=>{for(const Re of ge)t.setLight(Re,Te)},toggle:()=>{const Te=!ge.some(Re=>r.lights[Re].on);f(le,Te)},sub:()=>{const Te=ge.filter(Re=>r.lights[Re].on).length;return[`Group · ${ge.length} lamps`," · ",T("b",Te?`${Te} on`:"Off")]}})}function Pt(H){const le=l.get(H);if(!le)return null;const ge=T("span.timer-text"),Oe=T("i"),j=(je,nt,mt,Lt)=>Yi(je,nt,mt,Lt).catch(Xt=>ie(Xt.message||String(Xt))),Te=[T("div.timer-line",Ue("clock",15,2.2),ge),T("div.timer-bar",Oe)];let Re=null,Ae=null;const we=le.tplink;if(we?.enabled||we?.minutes){const je=[];if(we.enabled&&(Re=T("button.disp-toggle.timer-auto",{onclick:()=>{j("switch","toggle",{},we.enabled)}},T("span.disp-knob"),T("span",T("b","Auto-off"),T("small","the plug switches itself off after a while"))),je.push(Re)),we.minutes){Ae=T("span.timer-mins");const nt=mt=>()=>{const Lt=an(we.minutes),Xt=Lt?.attributes||{},jt=Math.min(Xt.max??1440,Math.max(Xt.min??1,(Number(Lt?.state)||0)+mt));j("number","set_value",{value:jt},we.minutes)};je.push(T("div.timer-step",T("button.round",{"aria-label":"15 minutes less",onclick:nt(-15)},Ue("minus",16,2.4)),Ae,T("button.round",{"aria-label":"15 minutes more",onclick:nt(15)},Ue("plus",16,2.4))))}Te.push(...je)}if(le.countdown){const je=()=>an(le.countdown),nt=()=>({s:1,sec:1,min:60,h:3600})[je()?.attributes?.unit_of_measurement]||1,mt=Lt=>()=>{j("number","set_value",{value:Math.round(Lt/nt())},le.countdown)};Te.push(T("div.timer-pills",T("span.timer-pre","Turn off in"),T("button.pill",{onclick:mt(1800)},"30 min"),T("button.pill",{onclick:mt(3600)},"1 h"),T("button.pill",{onclick:mt(2*3600)},"2 h"),T("button.pill",{onclick:mt(0)},"Cancel")))}for(const je of le.autos)Te.push(T("p.timer-note",`“${je.name}” switches it off ${vl(je.delay)} after it comes on.`));const st=T("div.timer-box",...Te);return{el:st,update(){const je=h.get(H);if(st.classList.toggle("running",!!je),je)ge.replaceChildren("Turns off in ",T("b",sy(je.left)),T("span.timer-how",` · ${je.how}`)),Oe.style.width=`${Math.max(0,Math.min(100,je.left/je.total*100))}%`;else{const nt=we?.enabled?an(we.enabled)?.state==="on":!!we,mt=Number(an(we?.minutes)?.state);ge.replaceChildren(we&&nt&&mt>0?`Auto-off ${vl(mt*60)} after it comes on`:le.autos.length?"Switched off by an automation after a while":we&&!nt?"Auto-off is off":"No timer running"),Oe.style.width="0%"}if(Re?.classList.toggle("on",an(we.enabled)?.state==="on"),Ae){const nt=Number(an(we.minutes)?.state);Ae.textContent=Number.isFinite(nt)?`after ${vl(nt*60)}`:"—"}}}}function hn(H,le=null){const ge=le?{...t.lightCfg.get(H),name:le.name,capabilities:le.caps}:t.lightCfg.get(H),Oe=le?le.s:()=>r.lights[H],j=le?le.set:E=>t.setLight(H,E),Te=ge.capabilities,Re=T("div.sheet-sub"),Ae=T("button.round.power",{"aria-label":"Power",onclick:()=>le?le.toggle():de(H)},Ue("power",21,2.2)),we=Ze("%"),st=[Ce(ge.name,Re,Ae),T("div.readout",we.el)],je={};Te.includes("brightness")&&(je.brightness=Ur({min:5,max:100,value:Math.round(Oe().brightness*100),gradient:Ih,detent:5,onInput:E=>j({on:!0,brightness:E/100})}),st.push(T("div.slider-row",T("button.round",{"aria-label":"Dimmer",onclick:()=>{j({on:!0,brightness:Oe().brightness-.1})}},Ue("dim",18)),je.brightness.el,T("button.round",{"aria-label":"Brighter",onclick:()=>{j({on:!0,brightness:Oe().brightness+.1})}},Ue("bright",18)))));let nt=null;Te.includes("temp")&&(nt=T("span"),je.temp=Ur({min:2200,max:6500,step:100,value:Oe().temp,gradient:SS,compact:!0,detent:500,onInput:E=>j({on:!0,temp:E})}),st.push(T("div.field-label",T("span","Colour temperature"),nt),T("div.slider-row",je.temp.el)));let mt=null;const Lt=le?null:be(ge);Lt&&(mt=T("button.disp-toggle.follow",{onclick:()=>{mt.classList.toggle("on"),Yi("input_boolean","toggle",{},Lt).catch(E=>ie(E.message||String(E)))}},T("span.disp-knob"),T("span",T("b",ge.followLabel||"Follow the TV picture"),T("small","its colour comes from the top of the TV screen"))),st.push(mt));const Xt=le?null:Pt(H);Xt&&st.push(Xt.el);let jt=[],on=null,ln=null;return Te.includes("color")?(ln=T("span"),on=tM({value:Oe().color,onInput:E=>j({on:!0,color:E})}),jt=Dh.map(E=>T("button.swatch",{"aria-label":`Colour ${E}`,vars:{"--sw":E},onclick:()=>{j({on:!0,color:E})}})),st.push(T("div.field-label",T("span","Colour"),ln),on.el,T("div.swatches",jt))):st.push(T("div.sheet-note",Ue(ge.type,20),`${c.get(ge.room)} · drag across a light tile to dim it, or ${qn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:st,live:!!mt,update(){const E=Oe();Ae.classList.toggle("on",E.on),mt&&mt.classList.toggle("on",an(Lt)?.state==="on"),Xt?.update(),le?Re.replaceChildren(...le.sub()):Re.replaceChildren(c.get(ge.room)," · ",T("b",E.on?"On":"Off")),we.set(Te.includes("brightness")?Math.round(E.brightness*100):E.on?100:0,!E.on),je.brightness?.set(Math.round(E.brightness*100)),je.temp?.set(E.temp),nt&&(nt.textContent=E.color?"—":`${E.temp} K`),jt.forEach((X,se)=>X.classList.toggle("selected",E.color?.toLowerCase()===Dh[se])),on?.set(E.color),ln&&(ln.textContent=E.color?E.color.toUpperCase():"White")}}}function En(){R.classList.remove("show")}function qi(H){if(!H){En();return}let le,ge,Oe,j;if(H.kind==="light"){const Te=t.lightCfg.get(H.id),Re=r.lights[H.id];le=Te.name,ge=Dl(Te,Re),Oe=Re.on,j=Ll(na(Re,ms))}else if(H.kind==="group"){const Te=p.get(H.id);if(!Te){En();return}const Re=Te.members.filter(Ae=>r.lights[Ae]?.on).length;le=Te.name,ge=`${Re}/${Te.members.length} on · hold for controls`,Oe=Re>0,j=Te.color||"#7fb0ff"}else{const Te=t.acCfg.get(H.id),Re=r.acs[H.id];le=Te.name,ge=Re.on?`${Re.idle?"Idle":Rl[Re.mode]} ${Re.target}°`:"Off",Oe=Re.on&&!Re.idle,j=Vn[Re.mode]}R.replaceChildren(T("i.dot"),le,T("span",ge)),R.classList.toggle("on",Oe),R.style.setProperty("--dot",j),R.style.left=`${Wn(H.x,70,Se.clientWidth-70)}px`,R.style.top=`${Math.max(64,H.y)}px`,R.classList.add("show")}function rs(){if(o.sheet?.kind==="ac"){const ge=r.acs[o.sheet.id];return ge.on?ge.mode==="cool"||ge.mode==="heat"||ge.mode==="auto"?wS(ge.target,t.acCfg.get(o.sheet.id)):new Je(Vn[ge.mode]).multiplyScalar(.38):Pl.clone().multiplyScalar(.8)}const H=new Je(0,0,0);let le=0;for(const ge of e.lights){const Oe=r.lights[ge.id];if(!Oe.on)continue;const j=ge.capabilities.includes("brightness")?Oe.brightness:1;na(Oe,ms),H.r+=ms.r*j,H.g+=ms.g*j,H.b+=ms.b*j,le+=j}return le?(H.multiplyScalar(.42/le),Pl.clone().lerp(H,Wn(le/3.5,.25,.8))):Pl.clone()}function jn(){const H=u.map(Ae=>r.lights[Ae.id]),le=H.filter(Ae=>Ae.on).length,ge=Object.values(r.acs).filter(Ae=>Ae.on),Oe=le>0||ge.length>0;w.replaceChildren(T("span.hs-count",T("span.live",{style:Oe?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),T("b",le?`${le} of ${H.length}`:"No")),T("span.hs-label",`lights on${ge.length?` · AC ${ge[0].target}°`:""}`)),O.classList.toggle("on",Oe);for(const[Ae,we]of Ke)we.classList.toggle("active",t.sceneActive(Ae));for(const[Ae,{b:we,count:st}]of xt){we.classList.toggle("active",o.room===Ae);const je=u.filter(nt=>(Ae==="all"||nt.room===Ae)&&r.lights[nt.id].on).length;st.textContent=je,st.classList.toggle("zero",je===0||Ae==="all")}for(const[Ae,{b:we,count:st}]of De){we.classList.toggle("active",o.level===Ae),we.setAttribute("aria-pressed",String(o.level===Ae));const je=u.filter(nt=>nt.level===Ae&&r.lights[nt.id].on).length;st.textContent=je,st.classList.toggle("zero",je===0)}const j=u.filter(Bt),Te=j.filter(Ae=>r.lights[Ae.id].on).length;C.replaceChildren(T("b",o.room==="all"?"Whole home":c.get(o.room)),` · ${Te} of ${j.length} on`);for(const Ae of sn.values())Ae.update();for(const Ae of d)Ae();Ee?.update();const Re=Ll(rs());Se.style.setProperty("--mood",Re)}return t.on(()=>jn()),window.addEventListener("keydown",H=>{H.key==="Escape"&&!ke()&&s(null,"escape")}),me(),jn(),{canvas:M,card:Se,attach(H){a=H,Se.classList.remove("booting"),Vt(H.level),Ft()},setTimerSources(H){l=H;for(const le of H.keys())sn.get(le)?.update()},setTimers(H){const le=new Set([...h.keys(),...H.keys()]);h=H;for(const ge of le)sn.get(ge)?.update();o.sheet?.kind==="light"&&(le.has(o.sheet.id)||l.has(o.sheet.id))&&Ee?.update()},levelShown:Vt,viewMoved(H){q.classList.toggle("show",H)},showTooltip:qi,openSheet:Ye,closeSheet:ke,selectRoom:Gt,toggleLight:de,get room(){return o.room},setNotch(H){Se.style.setProperty("--notch-x",`${H}px`)},setAgentLive(H){F.hidden=!H},relayout(){Se.classList.remove("relayout"),Se.offsetWidth,Se.classList.add("relayout"),clearTimeout(Se.relayoutTimer),Se.relayoutTimer=setTimeout(()=>Se.classList.remove("relayout"),600)},setGroups(H,le){d.length=0,m=le,p=new Map(H.map(ge=>[ge.id,ge])),L.replaceChildren(...H.map(ge=>{const Oe=T("span.group-dot",{style:{background:ge.color}}),j=T("span.group-n");let Te=0,Re=!1;const Ae=T("button.group",{title:`${ge.name}: ${ge.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Re){Re=!1;return}const we=!ge.members.some(st=>r.lights[st]?.on);f(ge,we),le.show(ge,!0),setTimeout(()=>le.show(ge,!1),1600)},onpointerdown:()=>{Re=!1,Te=setTimeout(()=>{Re=!0,Ye({kind:"group",id:ge.id})},450)},onpointerup:()=>clearTimeout(Te),onpointercancel:()=>clearTimeout(Te),onpointerenter:()=>le.show(ge,!0),onpointerleave:()=>{clearTimeout(Te),o.sheet?.id!==ge.id&&le.show(ge,!1)},oncontextmenu:we=>we.preventDefault()},Oe,T("span.group-name",ge.name),j);return d.push(()=>{const we=ge.members.filter(st=>r.lights[st]?.on).length;Ae.classList.toggle("on",we>0),j.textContent=`${we}/${ge.members.length}`}),Ae})),L.style.display=H.length?"":"none",jn()},confirmPower:fe,setKioskIcon(H){x.replaceChildren(Ue(H?"minimize":"maximize",17))},choose(H,le,ge,{onHover:Oe=()=>{}}={}){const j=Se.getBoundingClientRect(),Te=le.x-j.left,Re=le.y-j.top,Ae=H.length,we=Ae<=2?62:Ae<=4?74:88,st=()=>{Le.classList.add("hidden"),Le.replaceChildren(),Oe(null)},je=H.slice(0,8).map((nt,mt)=>{const Lt=nt.kind==="ac"?t.acCfg.get(nt.id):t.lightCfg.get(nt.id),Xt=-Math.PI/2+mt*2*Math.PI/Math.min(Ae,8),jt=nt.kind==="ac"?r.acs[nt.id]?.on:r.lights[nt.id]?.on,on=(Lt?.name||nt.id).length>16?`${(Lt?.name||nt.id).slice(0,15)}…`:Lt?.name||nt.id;return T(`button.ring-item${jt?".on":""}`,{style:{left:`${Te+Math.cos(Xt)*we}px`,top:`${Re+Math.sin(Xt)*we}px`},onclick:ln=>{ln.stopPropagation(),st(),ge(nt)},onpointerenter:()=>Oe(nt),onpointerleave:()=>Oe(null)},T("span.ring-icon",Ue(nt.kind==="ac"?Lt?.type==="thermostat"?"thermo":"ac":Lt?.type||"bulb",17)),T("span.ring-name",on))});Le.replaceChildren(T("div.ring-dot",{style:{left:`${Te}px`,top:`${Re}px`}}),...je),Le.classList.remove("hidden"),Le.onpointerdown=nt=>{nt.target===Le&&st()}},toast:ie,anchorMenu:J}}const Bc=["sun","sofa","film","moon","door","bed","tv","sparkles"],zc=["north","south","east","west"],TS=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Uh=["id","name","room","type","pos","y","rot","length","capabilities","color"],Nh=["id","name","room","wall","pos","y","min","max"];class np extends Error{}const gt=n=>{throw new np(n)},Hi=n=>typeof n=="number"&&Number.isFinite(n),ga=n=>Array.isArray(n)&&n.length===2&&n.every(Hi),Ti=n=>Math.round(n*100)/100,zr=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function AS(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(Vr.some(s=>i[s])){for(const s of Vr)delete i[s];i.linked=!0}return e}function CS(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,zr(s,Vr)]));for(const s of n[t]||[]){delete s.linked;for(const r of Vr)delete s[r];Object.assign(s,i.get(s.id)||{})}}return n}function ia(n,e){(!n||typeof n!="object")&&gt(`${e}: a furniture item must be an object`),pa.includes(n.type)||gt(`${e}: unknown furniture type "${n.type}". Use one of: ${pa.join(", ")}`),ga(n.pos)||gt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=zr(n,TS);t.pos=t.pos.map(Ti),t.rot!=null&&(Hi(t.rot)||gt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Hi(t[i])&&t[i]>.1&&t[i]<12)&&gt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(ga(t.size)&&t.size.every(i=>i>.1&&i<15))&&gt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&gt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&gt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Hr(n,[e,t],i){const s=Wc(n)[0].id;return(n.rooms||[]).find(r=>(i==null||(r.level??s)===i)&&e>=r.rect[0]-.01&&e<=r.rect[0]+r.rect[2]+.01&&t>=r.rect[1]-.01&&t<=r.rect[1]+r.rect[3]+.01)}const Hc=(n,e)=>e?.level??Wc(n)[0].id,Il=(n,e,t)=>Hc(n,e)===Hc(n,t);function ps(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&gt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function Fh(n,e){return Array.isArray(n)&&n.length===4&&n.every(Hi)&&n[2]>.3&&n[3]>.3||gt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ti)}function RS(n,e){(!Array.isArray(e)||!e.length)&&gt('"operations" must be a non-empty list');const t=structuredClone(n);for(const l of["rooms","openings","furniture","lights","acs","scenes"])t[l]=t[l]||[];const i=t.furniture.length,s=t.openings.length,r=new Set,o=new Set,a=[],c=[],u=(l,h)=>((!Number.isInteger(l.index)||l.index<0||l.index>=i)&&gt(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),r.has(l.index)&&gt(`${h}: furniture #${l.index} is already removed in this edit`),l.index);return e.forEach((l,h)=>{const d=`Operation ${h+1} (${l?.op})`;switch((!l||typeof l!="object")&&gt(`Operation ${h+1} must be an object`),l.op){case"set_home":{l.name!=null&&(t.name=String(l.name).slice(0,60)),l.outdoorTemp!=null&&(Hi(l.outdoorTemp)||gt(`${d}: outdoorTemp must be a number`),t.outdoorTemp=l.outdoorTemp),l.wallHeight!=null&&(Hi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||gt(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=l.wallHeight),l.camera!=null&&(t.camera={...t.camera,...zr(l.camera,["azimuth","elevation"])}),c.push("home settings");break}case"add_room":{(typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&gt(`${d}: "id" must be a short word like "office"`),t.rooms.some(g=>g.id===l.id)&&gt(`${d}: a room "${l.id}" already exists`),l.floor!=null&&!Lr.includes(l.floor)&&gt(`${d}: "floor" must be one of ${Lr.join(", ")}`);const f={id:l.id,name:String(l.name||l.id),rect:Fh(l.rect,d),floor:l.floor||"oak"};l.level!=null&&(f.level=String(l.level)),t.rooms.push(f),c.push(`added room ${l.name||l.id}`);break}case"add_floor":case"update_floor":{const f=l.op==="add_floor";if((typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&gt(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const m of t[_])m.level??="ground"}let g=t.levels.find(_=>_.id===l.id);f&&g&&gt(`${d}: a floor "${l.id}" already exists`),!f&&!g&&gt(`${d}: there is no floor "${l.id}". Floors: ${t.levels.map(_=>_.id).join(", ")}`),f&&(g={id:l.id,name:String(l.name||l.id)},l.below?t.levels.unshift(g):t.levels.push(g)),l.name!=null&&(g.name=String(l.name).slice(0,40)),l.wallHeight!=null&&(Hi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||gt(`${d}: wallHeight must be 1.8–6 m`),g.wallHeight=l.wallHeight),c.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=t.rooms[ps(t.rooms,l.id,"room")];if(l.name!=null&&(f.name=String(l.name)),l.rect!=null){const g=Fh(l.rect,d),[_,m]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(l.moveContents!==!1&&(_||m)){const p=b=>Hr({rooms:[f]},b);for(const b of t.furniture)Il(t,b,f)&&p(b.pos)&&(b.pos=[Ti(b.pos[0]+_),Ti(b.pos[1]+m)]);for(const b of[...t.lights,...t.acs])b.room===f.id&&(b.pos=[Ti(b.pos[0]+_),Ti(b.pos[1]+m)])}f.rect=g}l.floor!=null&&(Lr.includes(l.floor)||gt(`${d}: "floor" must be one of ${Lr.join(", ")}`),f.floor=l.floor),c.push(`updated room ${f.name}`);break}case"remove_room":{const f=ps(t.rooms,l.id,"room");[...t.lights,...t.acs].filter(m=>m.room===l.id).some(ii)&&gt(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=t.rooms[f];t.furniture.forEach((m,p)=>{p<i&&Il(t,m,_)&&Hr({rooms:[_]},m.pos)&&r.add(p)}),t.lights=t.lights.filter(m=>m.room!==l.id),t.acs=t.acs.filter(m=>m.room!==l.id),t.rooms.splice(f,1),c.push(`removed room ${_.name}`);break}case"furnish_room":{const f=t.rooms[ps(t.rooms,l.room,"room")];Array.isArray(l.items)||gt(`${d}: "items" must be a list of furniture`),t.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&Il(t,g,f)&&Hr({rooms:[f]},g.pos)?.id===f.id&&r.add(_)}),l.items.forEach((g,_)=>a.push(ia(f.level&&!g?.level?{...g,level:f.level}:g,`${d}, item ${_+1}`))),c.push(`refurnished ${f.name} (${l.items.length} pieces)`);break}case"add_furniture":{const f=l.items||[l.item];f.forEach((g,_)=>a.push(ia(g,`${d}, item ${_+1}`))),c.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=u(l,d);t.furniture[f]=ia({...t.furniture[f],...l.set||{}},d),c.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(l,d);r.add(f),c.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=l.type||"door";["door","window","open"].includes(f)||gt(`${d}: "type" must be door, window or open`),(!ga(l.from)||!ga(l.to))&&gt(`${d}: "from" and "to" must be [x, z] points on a wall`),l.from[0]!==l.to[0]&&l.from[1]!==l.to[1]&&gt(`${d}: an opening must be horizontal or vertical`);const g={type:f,from:l.from.map(Ti),to:l.to.map(Ti)};l.level!=null&&(g.level=String(l.level)),f==="window"&&(Hi(l.sill)&&(g.sill=l.sill),Hi(l.head)&&(g.head=l.head)),t.openings.push(g),c.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(l.index)||l.index<0||l.index>=s)&&gt(`${d}: "index" must be 0–${s-1}`),o.add(l.index),c.push(`removed ${t.openings[l.index].type} #${l.index}`);break}case"add_light":case"add_ac":{const f=l.op==="add_light",g=f?t.lights:t.acs,_=zr(l,f?Uh:Nh);(typeof _.id!="string"||!_.id)&&gt(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(m=>m.id===_.id)&&gt(`${d}: id "${_.id}" is taken`),f&&!Gl.includes(_.type)&&gt(`${d}: "type" must be one of ${Gl.join(", ")}`),!f&&!zc.includes(_.wall)&&gt(`${d}: "wall" must be one of ${zc.join(", ")}`),g.push(_),c.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=l.op==="update_light",g=f?t.lights:t.acs,_=ps(g,l.id,f?"light":"AC"),m=zr(l.set,(f?Uh:Nh).filter(p=>p!=="id"));(Vr.some(p=>l.set?.[p])||l.set?.linked!=null)&&gt(`${d}: links to real devices are made in the editor, not here`),Object.assign(g[_],m),c.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=l.op==="remove_light",g=f?t.lights:t.acs,_=ps(g,l.id,f?"light":"AC");ii(g[_])&&gt(`${d}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[m]=g.splice(_,1);for(const p of t.scenes)delete p[f?"lights":"acs"]?.[m.id];c.push(`removed ${m.name||m.id}`);break}case"add_scene":case"update_scene":{const f=l.op==="add_scene",g=f?l:{...t.scenes[ps(t.scenes,l.id,"scene")],...l.set||{}};f&&t.scenes.some(m=>m.id===l.id)&&gt(`${d}: a scene "${l.id}" already exists`),(typeof g.id!="string"||!g.id)&&gt(`${d}: "id" is required`),g.icon!=null&&!Bc.includes(g.icon)&&gt(`${d}: "icon" must be one of ${Bc.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[m,p]of Object.entries(_.lights))m!=="*"&&!t.lights.some(b=>b.id===m)&&gt(`${d}: unknown light "${m}"`),p.brightness!=null&&!(p.brightness>0&&p.brightness<=1)&&gt(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const m of Object.keys(_.acs))m!=="*"&&!t.acs.some(p=>p.id===m)&&gt(`${d}: unknown AC "${m}"`);f?t.scenes.push(_):t.scenes[t.scenes.findIndex(m=>m.id===l.id)]=_,c.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=ps(t.scenes,l.id,"scene");c.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:gt(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((l,h)=>!r.has(h)).concat(a),t.openings=t.openings.filter((l,h)=>!o.has(h)),{plan:t,changes:c,warnings:ip(t)}}function ip(n){try{Xc(structuredClone(n))}catch(t){gt(t.message)}const e=[];n.furniture.forEach((t,i)=>{pa.includes(t.type)||gt(`Furniture #${i} has unknown type "${t.type}"`),Hr(n,t.pos,Hc(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Hr({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function PS(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&gt('"plan" must be a floor plan object with a "rooms" list');const t=CS(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,r)=>ia(s,`Furniture #${r}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>ii(s)&&![...t.lights||[],...t.acs||[]].some(r=>r.id===s.id));return i.length&&gt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:ip(t)}}const LS={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Ul(){return pa.map(n=>{const[e,t]=jx({type:n});return{type:n,footprint:[Ti(e),Ti(t)],about:LS[n]||n}})}const Rr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Pr={warm:2700,neutral:4e3,cool:6500},Xo=(n,e,t)=>Math.min(t,Math.max(e,n)),Oh=n=>`${Math.round(n*100)}%`;class Gc extends Error{}const Fn=n=>{throw new Gc(n)};function DS({store:n,config:e,raw:t,render:i,onAction:s}){const{state:r}=n,o=new Map(e.rooms.map(C=>[C.id,C.name]));function a(C){const U=C.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function c(C,U=r.lights[C.id]){if(!U.on)return"off";const N=["on"];return C.capabilities.includes("brightness")&&N.push(Oh(U.brightness)),U.color&&C.capabilities.includes("color")?N.push(`colour ${U.color}`):C.capabilities.includes("temp")&&N.push(`${U.temp} K`),N.join(", ")}function u(C,U=r.acs[C.id]){const N=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${N})`:`off (${N})`}const l=C=>({id:C.id,name:C.name,room:C.room,type:C.type,abilities:C.capabilities,real:ii(C),...r.lights[C.id],brightness:Math.round(r.lights[C.id].brightness*100)}),h=C=>({id:C.id,name:C.name,room:C.room,real:ii(C),min:C.min,max:C.max,modes:n.acFeatures(C.id).modes,fans:n.acFeatures(C.id).fans,on:r.acs[C.id].on,target:r.acs[C.id].target,mode:r.acs[C.id].mode,fan:r.acs[C.id].fan,roomTemp:r.acs[C.id].roomTemp});function d(){const C=e.lights.filter(z=>r.lights[z.id].on).length,U=e.acs.filter(z=>r.acs[z.id].on).length,N=e.scenes.find(z=>z.id===r.scene),V=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${C} on), ${e.acs.length} air conditioners (${U} running).${N?` Active scene: ${N.name}.`:""}`];for(const z of e.rooms){const ie=e.lights.filter(Le=>Le.room===z.id),re=e.acs.filter(Le=>Le.room===z.id);if(!ie.length&&!re.length){V.push("",`${z.name} [${z.id}] — no devices`);continue}V.push("",`${z.name} [${z.id}]`);for(const Le of ie)V.push(`  • ${Le.name} [${Le.id}] — light (${Le.type}; ${a(Le)}): ${c(Le)}`);for(const Le of re)V.push(`  • ${Le.name} [${Le.id}] — air conditioner (${Le.min}–${Le.max}°C): ${u(Le)}`)}return e.scenes.length&&V.push("",`Scenes: ${e.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),V.join(`
`)}function f(){return{home:e.name,scene:r.scene,rooms:e.rooms.map(C=>({id:C.id,name:C.name,lights:e.lights.filter(U=>U.room===C.id).map(l),acs:e.acs.filter(U=>U.room===C.id).map(h)})),scenes:e.scenes.map(C=>({id:C.id,name:C.name}))}}const g=C=>String(C).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(C,U,N){C==null&&Fn(`Say which ${N} to change: ids, room ids, names, or "all".`);const V=Array.isArray(C)?C:[C];V.length||Fn(`The list of ${N} is empty.`);const z=new Set;for(const ie of V){const re=g(ie);if(re==="all"||re==="*"||re==="everything"){for(const J of U)z.add(J);continue}const Le=U.find(J=>J.id===ie);if(Le){z.add(Le);continue}const De=e.rooms.find(J=>J.id===ie||g(J.name)===re);if(De){const J=U.filter(Se=>Se.room===De.id);J.length||Fn(`${De.name} has no ${N}.`);for(const Se of J)z.add(Se);continue}const $e=U.filter(J=>g(J.name)===re||g(`${o.get(J.room)} ${J.name}`)===re);if($e.length===1){z.add($e[0]);continue}const q=U.filter(J=>g(`${o.get(J.room)} ${J.name} ${J.id}`).includes(re));if(($e.length>1||q.length>1)&&Fn(`"${ie}" matches several ${N}: ${($e.length>1?$e:q).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),q.length===1){z.add(q[0]);continue}Fn(`No ${N.replace(/s$/,"")} matches "${ie}". Known: ${U.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...z]}function m(C){const U=g(C);if(Rr[U])return Rr[U];const N=String(C).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(N)?N.toLowerCase():(Fn(`Colour "${C}" is not understood. Use #rrggbb or one of ${Object.keys(Rr).join(", ")}.`),null)}function p(C){const U=_(C.lights??C.targets??C.target,e.lights,"lights"),N=[],V=[];for(const z of U){const ie=z.capabilities,re={};if(C.on!=null&&(re.on=!!C.on),C.brightness!=null){const Le=Number(C.brightness);Number.isFinite(Le)||Fn('"brightness" is a percentage, 1–100.'),ie.includes("brightness")?(re.brightness=Xo(Le>1||Le===0?Le/100:Le,.05,1),re.on??=!0):N.push(`${z.name} cannot dim.`)}C.white!=null&&C.color_temperature==null&&(C.color_temperature=Pr[g(C.white)]??Fn('"white" is warm, neutral or cool.')),C.color_temperature!=null&&(ie.includes("temp")?(re.temp=Xo(Number(C.color_temperature),2200,6500),re.color=null,re.on??=!0):N.push(`${z.name} has no adjustable white.`)),C.color!=null&&(ie.includes("color")?(re.color=m(C.color),re.on??=!0):N.push(`${z.name} cannot change colour.`)),C.toggle&&(re.on=!r.lights[z.id].on),Object.keys(re).length&&(n.setLight(z.id,re),V.push(z))}return!V.length&&!N.length&&Fn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:V,notes:N}}function b(C){const U=_(C.acs??C.targets??C.target,e.acs,"air conditioners"),N=[],V=[];for(const z of U){const ie=n.acFeatures(z.id),re={};if(C.temperature!=null){const Le=Math.round(Number(C.temperature));Number.isFinite(Le)||Fn('"temperature" is in °C.'),(Le<z.min||Le>z.max)&&N.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${Xo(Le,z.min,z.max)}.`),re.target=Xo(Le,z.min,z.max)}C.mode!=null&&(ie.modes.includes(C.mode)||Fn(`${z.name} modes: ${ie.modes.join(", ")}.`),re.mode=C.mode),C.fan!=null&&(ie.fans.includes(C.fan)||Fn(`${z.name} fan speeds: ${ie.fans.join(", ")}.`),re.fan=C.fan),C.on!=null?re.on=!!C.on:Object.keys(re).length&&(re.on=!0),Object.keys(re).length&&(n.setAC(z.id,re),V.push(z))}return V.length||Fn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:V,notes:N}}function P(C){const U=g(C.scene??""),N=e.scenes.find(V=>V.id===C.scene||g(V.name)===U);return N||Fn(`No scene "${C.scene}". Scenes: ${e.scenes.map(V=>`${V.name} [${V.id}]`).join(", ")||"none"}.`),n.applyScene(N.id),N}function M(C,U,N){return[...C.map(z=>N==="light"?`${o.get(z.room)} · ${z.name}: ${c(z)}`:`${o.get(z.room)} · ${z.name}: ${u(z)}`),...U].join(`
`)}function R(C,U){const N=C.map(ie=>ie.name),V=N.length>3?`${N.length} ${U==="light"?"lights":"ACs"}`:N.join(", ");if(U==="light"){const ie=C.filter($e=>r.lights[$e.id].on).length,re=ie===C.length?"On":ie===0?"Off":"Set",Le=r.lights[C[0].id],De=C.length===1&&Le.on&&C[0].capabilities.includes("brightness")?` · ${Oh(Le.brightness)}`:"";return`${re}: ${V}${De}`}const z=r.acs[C[0].id];return z.on?`${V} → ${z.target}° ${z.mode}`:`Off: ${V}`}const w={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},O={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Ul().map(C=>C.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},y=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:w,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Pr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Rr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const{changed:U,notes:N}=p(C);return{text:M(U,N,"light")||N.join(`
`),summary:U.length?R(U,"light"):N[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...w,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Zh},fan:{type:"string",enum:Jh}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const{changed:U,notes:N}=b(C);return{text:M(U,N,"ac"),summary:R(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const U=P(C),N=e.lights.filter(V=>r.lights[V.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${N.map(V=>`${V.name} (${c(V)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const C=AS(t),U=(C.furniture||[]).map((N,V)=>({index:V,...N}));return{text:`${kh}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Ul().map(N=>`  ${N.type} — [${N.footprint.join(", ")}] — ${N.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...C,furniture:U},null,1)}`,data:{plan:{...C,furniture:U},catalogue:Ul()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Lr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:O},item:O,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Gl.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:zc},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Bc},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(C){const{plan:U,changes:N,warnings:V}=RS(t,C.operations);return{text:`Saved: ${N.join("; ")}. The 3D model on the user's screen is updating now.`+(V.length?`
Check: ${V.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:C.note||IS(N.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(C){const U=typeof C.plan=="string"?JSON.parse(C.plan):C.plan;for(const z of U?.furniture||[])delete z.index;const{plan:N,warnings:V}=PS(t,U);return{text:"Saved. The 3D model on the user's screen is updating now."+(V.length?`
Check: ${V.join("; ")}.`:""),summary:C.note||"Replaced the floor plan",savePlan:N}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(C){C.room&&!e.rooms.some(z=>z.id===C.room)&&Fn(`No room "${C.room}".`);const U=await i?.(C.room||null);U||Fn("The 3D view cannot draw right now.");const[N,V]=U.split(",");return{image:{data:V,mimeType:N.slice(5).split(";")[0]},text:`The 3D model${C.room?` of ${o.get(C.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],v=(C,U)=>C.group==="read"||C.group==="control"&&U?.control!==!1||C.group==="edit"&&U?.edit!==!1;function x(C){return y.filter(U=>v(U,C)).map(({name:U,title:N,description:V,inputSchema:z,annotations:ie})=>({name:U,title:N,description:V,inputSchema:z,annotations:ie}))}async function S(C,U,N,V){const z=y.find(ie=>ie.name===C);if(!z)return I(`Unknown tool "${C}". Tools: ${x(N).map(ie=>ie.name).join(", ")}.`,`Unknown tool ${C}`);if(!v(z,N))return I(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const ie=await z.run(U||{});z.group==="control"&&s?.({client:V,summary:ie.summary});const re=[];ie.image&&re.push({type:"image",...ie.image}),re.push({type:"text",text:ie.text});const Le={content:re,isError:!1,summary:ie.summary,quiet:ie.quiet||!1};return ie.data&&(Le.structuredContent=ie.data),ie.savePlan&&(Le.savePlan=ie.savePlan),ie.undo&&(Le.undo=!0),Le}catch(ie){return!(ie instanceof Gc)&&!(ie instanceof np)&&!(ie instanceof SyntaxError)&&console.error(ie),I(ie.message,`${z.title} failed: ${ie.message.length>80?`${ie.message.slice(0,78)}…`:ie.message}`)}}function I(C,U){return{content:[{type:"text",text:`Error: ${C}`}],isError:!0,summary:U}}function F(C,U,N,V){const[z,ie,re,Le]=C,De=(q,J)=>({text:`${q}

${k(U)}`,summary:J,ok:!0}),$e=(q,J=400)=>({text:`Not done: ${q}

The guide with every link: ${U}`,status:J,ok:!1,summary:`Link refused: ${q}`});try{if(z==="state"||!z)return{text:`${d()}

${k(U)}`,summary:"Looked at the home",ok:!0};if(N?.control===!1)return $e("the owner has not allowed controlling devices through this link.",403);let q;if(z==="light"){const J={lights:[ie]};if(re==="on"||re==="off")J.on=re==="on";else if(re==="toggle")J.toggle=!0;else if(re==="brightness")J.brightness=Number(Le);else if(Pr[re])J.color_temperature=Pr[re];else if(re==="kelvin")J.color_temperature=Number(Le);else if(re==="color")J.color=Le;else return $e(`unknown light action "${re}".`);return q=p(J),s?.({client:V,summary:R(q.changed,"light")}),De(`Done.
${M(q.changed,q.notes,"light")}`,R(q.changed,"light"))}if(z==="ac"){const J={acs:[ie]};if(re==="on"||re==="off")J.on=re==="on";else if(re==="temp")J.temperature=Number(Le);else if(re==="mode")J.mode=Le;else if(re==="fan")J.fan=Le;else return $e(`unknown AC action "${re}".`);return q=b(J),s?.({client:V,summary:R(q.changed,"ac")}),De(`Done.
${M(q.changed,q.notes,"ac")}`,R(q.changed,"ac"))}if(z==="scene"){const J=P({scene:ie});return s?.({client:V,summary:`Scene · ${J.name}`}),De(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(z==="room"||z==="all"){const J=z==="room"?ie:"all",[Se,Ke]=z==="room"?[re,Le]:[ie,re];if(z==="all"&&Se==="off"){n.setAllLights(!1);for(const Ne of e.acs)n.setAC(Ne.id,{on:!1});return s?.({client:V,summary:"Everything off"}),De("Done. Every light and air conditioner is off.","Everything off")}if(Se==="lights"&&(Ke==="on"||Ke==="off")){q=p({lights:[J],on:Ke==="on"});const Ne=`${Ke==="on"?"On":"Off"}: ${J==="all"?"all lights":`${o.get(J)||J} lights`}`;return s?.({client:V,summary:Ne}),De(`Done.
${M(q.changed,q.notes,"light")}`,Ne)}if(Se==="acs"&&(Ke==="on"||Ke==="off")){q=b({acs:[J],on:Ke==="on"});const Ne=`${Ke==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${o.get(J)||J} ACs`}`;return s?.({client:V,summary:Ne}),De(`Done.
${M(q.changed,q.notes,"ac")}`,Ne)}}return $e(`"${C.join("/")}" is not an action link.`,404)}catch(q){return q instanceof Gc||console.error(q),$e(q.message)}}const k=C=>`The home now:
${d()}

All actions: ${C}`;function L(C){const U=[C?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",C?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(C?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function B(C,U){const N=U?.control!==!1,V=U?.edit!==!1,z=[];if(z.push(`# House Control — ${e.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),N||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${C}/mcp\` (Streamable HTTP, no sign-in). Tools: ${x(U).map(ie=>ie.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${C}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${C}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${C}/api/tools\`; OpenAPI: \`${C}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${C}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",d(),"```",""),z.push(`Fresh state at any time: ${C}/do/state`,""),N){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${C}/do/all/lights/on`),z.push(`- All lights off: ${C}/do/all/lights/off`),e.acs.length&&z.push(`- Every air conditioner off: ${C}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${C}/do/all/off`);for(const ie of e.scenes)z.push(`- Scene "${ie.name}": ${C}/do/scene/${encodeURIComponent(ie.id)}`);for(const ie of e.rooms){const re=e.lights.filter(De=>De.room===ie.id),Le=e.acs.filter(De=>De.room===ie.id);if(!(!re.length&&!Le.length)){z.push("",`### ${ie.name}`),re.length>1&&z.push(`- All ${ie.name} lights: on ${C}/do/room/${ie.id}/lights/on · off ${C}/do/room/${ie.id}/lights/off`);for(const De of re){const $e=`${C}/do/light/${encodeURIComponent(De.id)}`,q=[`on ${$e}/on`,`off ${$e}/off`];if(De.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])q.push(`${J}% ${$e}/brightness/${J}`);if(De.capabilities.includes("temp"))for(const J of Object.keys(Pr))q.push(`${J} white ${$e}/${J}`);if(De.capabilities.includes("color"))for(const J of Object.keys(Rr))q.push(`${J} ${$e}/color/${J}`);z.push(`- ${De.name} [${c(De)}]: ${q.join(" · ")}`)}for(const De of Le){const $e=`${C}/do/ac/${encodeURIComponent(De.id)}`,q=n.acFeatures(De.id),J=[];for(let Se=Math.max(De.min,17);Se<=Math.min(De.max,28);Se++)J.push(`${Se}° ${$e}/temp/${Se}`);z.push(`- ${De.name} [${u(De)}]: on ${$e}/on · off ${$e}/off`),z.push(`  - temperature (switches it on): ${J.join(" · ")}`),z.push(`  - mode: ${q.modes.map(Se=>`${Se} ${$e}/mode/${Se}`).join(" · ")}`),z.push(`  - fan: ${q.fans.map(Se=>`${Se} ${$e}/fan/${Se}`).join(" · ")}`)}}}z.push("")}if(V){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${C}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const ie=e.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${ie}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(kh,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(C){const{op:U,permissions:N,base:V,client:z}=C;switch(U){case"tools":return{tools:x(N)};case"call":return S(C.tool,C.arguments,N,z);case"guide":return{text:B(V,N)};case"instructions":return{text:L(N)};case"link":return F(C.path||[],V,N,z);default:return{error:`Unknown request ${U}`}}}}}const IS=n=>n.charAt(0).toUpperCase()+n.slice(1),kh=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,US=720,Bh=360,zh=480,NS=600;function FS(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(zh,Math.max(Bh,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=US&&n>e*.8){const s=Math.min(zh,Math.max(Bh,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=NS&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const OS=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function kS(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const r=e.lights.filter(a=>a.room===s).map(a=>a.id),o=t.on??!r.some(a=>n.state.lights[a].on);for(const a of r)n.setLight(a,{on:o});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(r=>r.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const BS=900;let Nl=0,Hh=0;function zS(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Gh(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Vh(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const Fl=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function HS(){const n=zS();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(Gh(n)){Vh(n,e),Nl=i+BS,Fl(t);return}if(i<Nl){Fl(t);return}e!=="pointermove"&&i-Hh>1e3&&(Hh=i,Vh(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<Nl||Gh(n))&&Fl(t)},{capture:!0,passive:!1})}}Nc();const Ol=[62,50],Qs=document.getElementById("app");qn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));qn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}function Wh(){const n=document.body.appendChild(T("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function GS(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function VS(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Gr(n,e){console.error(e),Qs.replaceChildren(T("div.fatal",T("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",T("code",String(e?.message||e)))),String(e?.message||e)}async function WS(){let n,e;try{e=await $c(),n=Xc(structuredClone(e))}catch(S){Gr("Could not open this home",S);return}const t=Xp(n);Mp(n);const i=[...n.lights,...n.acs].some(ii);if(!t.restored&&!i){const S=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];S&&t.applyScene(S.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const r=ES(Qs,n,t,{onFocus:S=>s?.focus(S),onMenu:(S,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")GS("scan",r.room!=="all"?r.room:null);else if(I==="kiosk"){const{on:F,ok:k}=oS();r.setKioskIcon(F),r.toast(k?F?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?r.openSheet({kind:"display"}):VS()}}});try{let S=function(F){if(F.kind==="ac"||F.kind==="group"){r.openSheet({kind:F.kind,id:F.id});return}const k=t.lightCfg.get(F.id);if(k.dumb||k.plate&&!ii(k)){I(F);return}r.openSheet({kind:"light",id:F.id})},I=function(F){if(F)if(F.kind==="light"){const k=t.lightCfg.get(F.id);if(k.dumb){const L=k.poweredBy&&t.lightCfg.get(k.poweredBy);L&&s.highlight(L.id),r.toast(L?`${k.name} is powered by ${L.name}${ii(L)?"":" (a plain switch)"}`:`${k.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(k.plate&&!ii(k)){s.highlight(k.id,2);const L=n.lights.filter(B=>B.poweredBy===k.id).map(B=>B.name);r.toast(`${k.name} is a plain switch${L.length?` for ${L.join(", ")}`:""}`);for(const B of n.lights)B.poweredBy===k.id&&s.highlight(B.id,2);return}r.confirmPower(k,!t.state.lights[F.id].on,()=>{t.toggleLight(F.id);for(const L of n.lights)L.poweredBy===F.id&&s.highlight(L.id,2)})}else F.kind==="ac"?r.openSheet(F):F.kind==="room"&&r.selectRoom(F.id)};s=Yf(r.canvas,n,t,{level:$S(n),onLevel(F){r.levelShown(F);try{localStorage.setItem(sp(n),F)}catch{}},onHover:r.showTooltip,onView:r.viewMoved,onPick:F=>I(F),onAmbiguous:(F,k,L)=>r.choose(F,k,B=>L==="hold"?S(B):I(B),{onHover:B=>{B?.kind==="light"&&s.highlight(B.id,1.2)}}),onHold:F=>S(F)})}catch(S){Gr("3D view failed to start",S);return}r.attach(s),aS(),Rp(n,(S,I)=>s.setPresence(S,I));let o=new Map;ry(n,{sources(S){r.setTimerSources(S);const I=new Map;for(const[F,k]of S)I.set(k.entity,[...I.get(k.entity)||[],F]);o=new Map;for(const F of I.values()){const k=F.filter(L=>!n.lights.find(B=>B.id===L)?.plate);for(const L of k.length?k:F)o.set(L,!0)}},tick(S){r.setTimers(S),s.setTimers(new Map([...S].filter(([I])=>o.has(I))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[S,I]=a.split(",").map(Number);s.setSun({azimuth:S,elevation:I})}else Cp(S=>s.setSun(S));const c=Tp(n).map((S,I)=>({...S,color:ma[I%ma.length]}));c.length&&(s.setGroups(c),r.setGroups(c,{toggle:(S,I)=>Ap(S.id,I).catch(F=>r.toast(`${S.name}: ${F.message||F}`)),show:(S,I)=>s.showGroup(S.id,I)}));const u=document.documentElement,[l,h,d,f]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let g=window.__HOUSE_BOOT__?.fold||(f?{x:l,y:h,width:d,height:f}:null),_=null,m=innerWidth>=600;function p(){if(!qn)return;const S=FS(innerWidth,innerHeight,g,$f()),I=innerWidth>=600;if(_&&I&&!m&&s.intro(),m=I,OS(_,S))return;const F=_&&_.kind!==S.kind;_=S,u.classList.toggle("split",S.kind==="split"),u.classList.toggle("table",S.kind==="table");for(const[k,L]of[["--split-start",S.start],["--split-end",S.end]])L==null?u.style.removeProperty(k):u.style.setProperty(k,`${Math.round(L)}px`);F&&(r.relayout(),R())}ri.setFold=S=>{g=S||null,p()},window.addEventListener("house3d:layout",p),window.addEventListener("resize",p),p();const b=n.levels.length>1?44:0,P=n.hideRoomList===!0;u.classList.toggle("no-list",P);const M=n.scenesDock;u.dataset.dock=M;function R(){const S=qn?50+Wh():Ol[0],I=innerWidth<600;P&&(M==="top"||I)?s.setInsets(S+84,b):P&&M==="bottomRight"?s.setInsets(S,b+90):P?s.setInsets(S,b,M==="rail"?84:112):qn?s.setInsets(50+Wh(),(_?.kind==="stack"?36:0)+b):s.setInsets(Ol[0],Ol[1]+b)}R(),new ResizeObserver(()=>qn?R():s.resize()).observe(r.canvas);const w=()=>{s.setRunning(!0),s.intro()},O=()=>{s.setRunning(!1)};if(ri.shown=w,ri.hidden=()=>{O(),r.closeSheet(),r.room!=="all"&&r.selectRoom("all")},ri.setNotch=S=>r.setNotch(S),qn){let S=null;window.addEventListener("pointerdown",I=>{const F=_?.kind==="split"?_.end:0;S=I.clientX>=F&&I.clientX-F<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const F=S&&I.clientX-S.x>56&&Math.abs(I.clientY-S.y)<80;S=null,F&&r.closeSheet()},!0),window.addEventListener("pointercancel",()=>{S=null},!0)}ri.applyRemote=S=>t.applyRemote(S),t.onSettled=Sp,wp(S=>t.applyRemote(S)),ri.adopt=S=>t.adopt(S),ri.share=()=>t.share(),ri.widget=S=>{t.source="Widget";try{for(const I of[].concat(S))kS(t,n,I)}finally{t.source=null}},ri.openDevice=S=>{t.acCfg.has(S)?r.openSheet({kind:"ac",id:S}):t.lightCfg.has(S)?r.openSheet({kind:"light",id:S}):n.rooms.some(I=>I.id===S)&&(r.closeSheet(),r.selectRoom(S))};const y=DS({store:t,config:n,raw:e,render:S=>XS(n,t,S),onAction:({client:S,summary:I})=>{I&&r.toast(I,S||"AI")}});ri.agent=async S=>{t.source=S.client||"AI";try{return JSON.stringify(await y.handle(S))}finally{t.source=null}},ri.agentLive=S=>r.setAgentLive(!!S),r.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ri.openAtLogin=S=>{},t.onDeviceError=(S,I)=>{const F=t.lightCfg.get(S)?.name||t.acCfg.get(S)?.name||S;r.toast(`${F}: ${I}`)};const v=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?O():v());for(const S of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(S,v,{passive:!0});const x=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(x)?r.openSheet({kind:"ac",id:x}):t.lightCfg.has(x)&&r.openSheet({kind:"light",id:x}),w(),t.summary(),window.__house={store:t,world:s,panel:r,config:n}}const sp=n=>`house.level:${n.name}`;function $S(n){try{return localStorage.getItem(sp(n))}catch{return null}}async function XS(n,e,t){const i=T("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=T("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let r;try{return r=Yf(i,n,e,{onHover(){},onPick(){}}),r.setInsets(0,0),t&&r.focus({kind:"room",id:t}),r.settle(8),i.toDataURL("image/jpeg",.86)}finally{r?.dispose(),s.remove()}}HS();const qo=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";qo==="editor"?(document.documentElement.classList.add("mode-editor"),ro(()=>import("./editor-C_b1XxJe.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Qs)).catch(n=>Gr("Editor failed to start",n))):qo==="scan"?(document.documentElement.classList.add("mode-scan"),ro(()=>import("./scan-CGRQQac5.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Qs)).catch(n=>Gr("Scan page failed to start",n))):qo==="agent"?ro(()=>import("./console-PrMfNmSi.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Qs)).catch(n=>Gr("AI Access failed to start",n)):qo==="island"?(document.documentElement.classList.add("mode-island"),ro(()=>import("./island-BIqPfLVd.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Qs)).catch(n=>console.error(n))):WS();export{Xp as A,na as B,Je as C,pa as F,YS as L,Vn as M,xs as Q,Ou as R,KS as S,Dp as W,Gp as a,JS as b,Kh as c,$c as d,Wc as e,qn as f,un as g,T as h,Ue as i,ii as j,Yf as k,zp as l,jx as m,Xc as n,Up as o,Wn as p,ri as q,Np as r,Bp as s,jS as t,QS as u,By as v,zy as w,Lr as x,Gl as y,ZS as z};

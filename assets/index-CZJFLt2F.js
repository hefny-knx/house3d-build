const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-CfkO6p6P.js","./editor-j_BiE2LQ.css","./scan-DFsWYa-q.js","./scan-DrPONqNR.css","./console-IxfNYUpF.js","./console-keppEKOa.css","./island-tSDlASb9.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const up="modulepreload",dp=function(n,t){return new URL(n,t).href},Nu={},ro=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let o=function(l){return Promise.all(l.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");s=o(e.map(l=>{if(l=dp(l,i),l in Nu)return;Nu[l]=!0;const h=l.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===l&&(!h||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":up,h||(g.as="script"),g.crossOrigin="",g.href=l,u&&g.setAttribute("nonce",u),document.head.appendChild(g),h)return new Promise((_,m)=>{g.addEventListener("load",_),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},$c="homeassistant";function un(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Yo=(n,t,e)=>Math.min(e,Math.max(t,n)),hp=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Yo(i,0,255)).toString(16).padStart(2,"0")).join(""),fp=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},va=n=>!n||n.state==="unavailable"||n.state==="unknown";function qh(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(r=>n.includes(r));s&&(t[e]=s)}return t}const pp=["auto","low","medium","high","turbo"],mp={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Yh(n=[]){const t={};for(const[e,i]of Object.entries(mp)){const s=n.find(r=>i.includes(String(r).toLowerCase()));s&&(t[e]=s)}return t}function gp(n){if(va(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Yo(s,.05,1)}:{on:!1}}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Yo(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Yo(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=hp(...t.rgb_color)),e}function vp(n){if(va(n))return null;const t=n.attributes||{},e=qh(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,l])=>l===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const r=Yh(t.fan_modes),o=Object.entries(r).find(([,l])=>l===t.fan_mode)?.[0];o&&(i.fan=o);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const c=t.preset_modes||[];c.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),c.includes("eco")&&(i.eco=t.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(l=>e[l]),fans:pp.filter(l=>r[l]),swing:a.includes("off")&&a.length>1,sleep:c.includes("sleep"),eco:c.includes("eco")};return{ac:i,features:u}}function _p(n){if(va(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const Fu="script.light_soft_fade",xp=.6;function yp([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,r=i-s,[o,a,c]=[n/255,t/255,e/255];let u=0;return r>0&&(u=i===o?(60*(a-c)/r+360)%360:i===a?60*(c-o)/r+120:60*(o-a)/r+240),[Math.round(u*10)/10,Math.round((i>0?r/i:0)*1e3)/10]}function Mp(n,t,e,i){const s=t?.attributes||{},r={};if(e)r.hs=yp(e);else if(Number.isFinite(n.temp))r.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)r.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))r.hs=s.hs_color;else return null;const o=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return r.brightness=Math.max(1,Math.min(255,Math.round(o*255))),r}function bp(n,t,e,i,s=null){const r=n.split(".")[0],o={entity_id:n},a=(d,f={},g=r)=>[g,d,{...o,...f}];if(r==="switch"||r==="fan"||r==="input_boolean"||r==="media_player")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(r==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(r==="light"){if(t.on===!1)return[a("turn_off")];const d={};Number.isFinite(t.brightness)&&(d.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(d.color_temp_kelvin=Math.round(t.temp));const f=fp(t.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&t.on!==!0)return[];const g=Object.keys(d).length&&s?.[Fu]?Mp(t,i,f,e):null;return g?[["script","turn_on",{entity_id:Fu,variables:{lights:n,to:g,seconds:xp}}]]:[a("turn_on",d)]}if(r!=="climate")return[];const c=i?.attributes||{},u=qh(c.hvac_modes),l=Yh(c.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const d=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",g=t.mode||(d?f:e?.mode)||f,_=u[g]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&l[t.fan]&&h.push(a("set_fan_mode",{fan_mode:l[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof t[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[d]?d:"none"}));return h}const Nr=new Map;function Sp(n){Nr.clear();const t=e=>e?.service===$c&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&Nr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&Nr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function wp({id:n,patch:t,state:e}){const i=Nr.get(n),s=un();if(!i?.entity||!s)return;const r=bp(i.entity,t,e,s.states[i.entity],s.states);for(const[o,a,c]of r){const{entity_id:u,...l}=c;await s.callService(o,a,l,{entity_id:u})}}const Kh=new Set,Ep=n=>{Kh.add(n)};function Tp(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const o=un();if(!o)return;const a={lights:{},acs:{},features:{}};let c=!1;for(const[u,l]of Nr){const h=l.entity?o.states[l.entity]:null,d=l.sensor?o.states[l.sensor]:null,f=e.get(u);if(Kh.delete(u)||i||!f||f.s!==h||f.t!==d)if(e.set(u,{s:h,t:d}),l.kind==="light"){const m=gp(h);m&&(a.lights[u]=m,c=!0)}else{const m=h?vp(h):null,p=m?{...m.ac}:{},b=_p(d);b!=null&&(p.roomTemp=b),Object.keys(p).length&&(a.acs[u]=p,c=!0),m&&(a.features[u]=m.features)}}i=!1,c&&n(a)};s();const r=setInterval(s,t);return()=>clearInterval(r)}function Ap(){const n=un();if(!n)return[];const t=i=>{const s=n.entities?.[i],r=s?.area_id||n.devices?.[s?.device_id]?.area_id;return r?n.areas?.[r]?.name||r:null},e=[];for(const[i,s]of Object.entries(n.states)){const r=n.entities?.[i];if(r?.hidden||r?.entity_category)continue;const o=i.split(".")[0],a=s.attributes||{},c={service:$c,id:i,name:a.friendly_name||i,room:t(i),online:!va(s)};if(o==="light"){const u=a.supported_color_modes||[],l=[];u.some(h=>h!=="onoff")&&l.push("brightness"),u.includes("color_temp")&&l.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&l.push("color"),e.push({...c,kind:"light",capabilities:l,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(o))e.push({...c,kind:"light",capabilities:[],detail:`${o} · ${a.device_class||"on/off"}`});else if(o==="cover"){const u=a.supported_features&4?["brightness"]:[];e.push({...c,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else o==="media_player"?e.push({...c,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):o==="climate"?e.push({...c,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):o==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...c,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const zl="house3d-data";async function Zh(){const n=un();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:zl}))?.house3d_plan||null}catch{return null}}async function Hl(n){const t=un();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:zl}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:zl,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function Cp(n){const t=un();if(!t)return[];const e=new Map;for(const r of n.lights)r.link?.service===$c&&r.link.id&&e.set(r.link.id,[...e.get(r.link.id)||[],r.id]);const i=(r,o=new Set)=>{if(o.has(r))return[];o.add(r);const a=t.states[r]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(c=>i(c,o)):[r]},s=[];for(const[r,o]of Object.entries(t.states)){if(!Array.isArray(o.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(r.split(".")[0]))continue;const a=[...new Set(i(r).flatMap(c=>e.get(c)||[]))];a.length>=2&&s.push({id:r,name:o.attributes.friendly_name||r,members:a})}return s.sort((r,o)=>r.members.length-o.members.length||r.name.localeCompare(o.name))}async function Rp(n,t){const e=un();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function Pp(n,{interval:t=5e3}={}){let e=null;const i=()=>{const r=un()?.states?.["sun.sun"];!r||r===e||(e=r,n({azimuth:Number(r.attributes.azimuth),elevation:Number(r.attributes.elevation),state:r.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}const an=n=>un()?.states?.[n]||null;function Ou(n){const t=un();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function oo(n,t,e={}){const i=un();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function Yi(n,t,e={},i=null){const s=un();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function Lp(n,t,{interval:e=500}={}){const i=n.lights.filter(c=>c.type==="presence"&&(c.presence||c.inBed));if(!i.length)return()=>{};const s=new Map,r=c=>c?.state==="on",o=()=>{const c=un()?.states;if(c)for(const u of i){const l=c[u.distance];let h=l?Number(l.state):NaN;const d=l?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:r(c[u.presence]),moving:r(c[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:r(c[u.inBed])},g=JSON.stringify(f);s.get(u.id)!==g&&(s.set(u.id,g),t(u.id,f))}};o();const a=setInterval(o,e);return()=>clearInterval(a)}const Gl=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],Dp=["switch","outlet"],Ip=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],ZS=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],Up=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],Np=["curtain","shutter"],Fp=n=>Ip.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),Op=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},ku=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],kp={switch:1.2,outlet:.3},ao={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Bp={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},zp={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Bu={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Hp([n,t],e=[],i=null){let s=null;for(const r of e){if(!(r.type in ao)||!Array.isArray(r.pos)||i&&r.level&&r.level!==i)continue;const o=(r.width??zp[r.type])+.04,a=Bp[r.type]+.04,c=(r.rot||0)*Math.PI/180,u=n-r.pos[0],l=t-r.pos[1],h=u*Math.cos(c)-l*Math.sin(c),d=u*Math.sin(c)+l*Math.cos(c);if(Math.abs(h)>o/2||Math.abs(d)>a/2)continue;const f=typeof ao[r.type]=="function"?ao[r.type](r):ao[r.type];(!s||f>s.top)&&(s={type:r.type,top:f})}return s}function zu([n,t],e,i=[]){const s=(c,u)=>e.some(l=>c>l.x&&c<l.x+l.w&&u>l.z&&u<l.z+l.d),r=(c,u)=>i.some(l=>(l.type==="open"||l.type==="door")&&c>=Math.min(l.from[0],l.to[0])-.01&&c<=Math.max(l.from[0],l.to[0])+.01&&u>=Math.min(l.from[1],l.to[1])-.01&&u<=Math.max(l.from[1],l.to[1])+.01);let o=null;const a=.05;for(const c of e){const u=[[c.x,c.x+c.w,c.z,"x",[0,-1],0],[c.x,c.x+c.w,c.z+c.d,"x",[0,1],180],[c.z,c.z+c.d,c.x,"z",[-1,0],90],[c.z,c.z+c.d,c.x+c.w,"z",[1,0],-90]];for(const[l,h,d,f,[g,_],m]of u)for(let p=l+.1;p<=h-.1+1e-6;p+=a){const[b,P]=f==="x"?[p,d]:[d,p];if(s(b+g*.06,P+_*.06)||r(b,P))continue;const M=Math.hypot(n-b,t-P);(!o||M<o.d)&&(o={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(P*1e3)/1e3],rot:m})}}return o}const Hu=["north","south","east","west"];class Vl extends Error{}const Wl=Gl,Vr=["tuya","link","sensor"];function Gp(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const ii=n=>!!Gp(n),JS={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Lr=["oak","walnut","tile","stone","paving","grass"],sa=.3;function Xc(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function qc(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Zh();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Vl(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Vl(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function jS(){return Yc(await qc())}function pn(n,t){if(!n)throw new Vl(t)}const lo=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Yc(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(v,x)=>{pn(typeof v=="string"&&v,`${x} is missing an "id"`),pn(!t.has(v),`Duplicate id "${v}"`),t.add(v)},i=n.wallHeight??2.6,s=new Set;let r=0;const o=Xc(n).map(v=>{pn(!s.has(v.id),`Duplicate floor id "${v.id}"`),s.add(v.id);const x=Number.isFinite(v.wallHeight)&&v.wallHeight>0?v.wallHeight:i,S={id:v.id,name:v.name||v.id,wallHeight:x,elevation:r};return r+=x+sa,S}),a=o[0].id,c=(v,x)=>v.level==null?a:(pn(s.has(v.level),`${x} is on unknown floor "${v.level}"`),v.level),u=[],l=n.rooms.map(v=>{e(v.id,"A room"),pn(Array.isArray(v.rect)&&v.rect.length===4&&v.rect.every(Number.isFinite),`Room "${v.id}" needs "rect": [x, z, width, depth]`);const[x,S,I,F]=v.rect;return pn(I>0&&F>0,`Room "${v.id}" has an empty rect`),{id:v.id,partOf:v.partOf||null,name:v.name||v.id,x,z:S,w:I,d:F,floor:v.floor||"oak",level:c(v,`Room "${v.id}"`),hidden:v.hidden===!0,active:v.active!==!1,showHuman:v.showHuman!==!1,outdoor:v.outdoor===!0}}),h=new Map(l.filter(v=>!v.partOf).map(v=>[v.id,v]));for(const v of l){const x=v.partOf?h.get(v.partOf):v;pn(x,`Room "${v.id}" is part of unknown room "${v.partOf}"`),u.push({id:x.id,part:v.id,name:x.name,x:v.x,z:v.z,w:v.w,d:v.d,floor:v.partOf?x.floor:v.floor,level:x.level,active:x.active,outdoor:x.outdoor})}const d=[...h.values()].map(v=>{const x=u.filter(L=>L.id===v.id),S=Math.min(...x.map(L=>L.x)),I=Math.min(...x.map(L=>L.z)),F=Math.max(...x.map(L=>L.x+L.w)),k=Math.max(...x.map(L=>L.z+L.d));return{id:v.id,name:v.name,x:S,z:I,w:F-S,d:k-I,floor:v.floor,level:v.level,hidden:v.hidden,active:v.active,showHuman:v.showHuman}}),f=new Set(d.map(v=>v.id)),g=new Map(l.map(v=>[v.id,v.partOf||v.id])),_=new Map(d.map(v=>[v.id,v.level])),m=(n.openings||[]).map((v,x)=>(pn(lo(v.from)&&lo(v.to),`Opening #${x+1} needs "from" and "to" points`),pn(v.from[0]===v.to[0]||v.from[1]===v.to[1],`Opening #${x+1} must be axis-aligned`),{type:v.type||"door",from:v.from,to:v.to,sill:v.sill??.85,head:v.head??2.1,level:c(v,`Opening #${x+1}`)})),p=(n.lights||[]).map(v=>{const x={...v,room:g.get(v.room)??v.room};return e(x.id,"A light"),pn(f.has(x.room),`Light "${x.id}" refers to unknown room "${x.room}"`),pn(Gl.includes(x.type),`Light "${x.id}" has unknown type "${x.type}" (use ${Gl.join(", ")})`),pn(lo(x.pos),`Light "${x.id}" needs "pos": [x, z]`),{...x,name:x.name||x.id,rot:x.rot||0,capabilities:x.capabilities||[],level:_.get(x.room),...P(x)}}),b=new Set(p.map(v=>v.id));for(const v of p)pn(!v.poweredBy||b.has(v.poweredBy),`"${v.id}" is powered by unknown "${v.poweredBy}"`),pn(v.poweredBy!==v.id,`"${v.id}" cannot power itself`);function P(v){const x=Dp.includes(v.type),S=!!(v.link?.id||v.tuya?.deviceId),I=Np.includes(v.type),F={plate:x,dumb:!x&&!I&&!S&&(!!v.poweredBy||ku.includes(v.type)),device:ku.includes(v.type),poweredBy:v.poweredBy||null};if(x){F.capabilities=[];const k=zu(v.pos,u.filter(L=>L.id===v.room),m);k&&k.d<.6&&(F.pos=k.pos,F.rot=k.rot),F.y=v.y??kp[v.type]}if(Up.includes(v.type)){const k=zu(v.pos,u.filter(L=>L.id===v.room),m);k&&k.d<.6&&(F.pos=k.pos,F.rot=k.rot)}if((F.dumb||F.device)&&!I&&(F.capabilities=[]),I&&(F.cover=!0),v.type==="tv"&&(F.color=v.color||"#7fb0ff"),v.type==="washer"&&(F.color=v.color||"#9cc8ff"),v.type==="dryer"&&(F.color=v.color||"#ffb27a"),v.type==="bike"&&(F.color=v.color||"#5dff9a"),(v.type==="car"||v.type==="evCharger")&&(F.color=v.color||"#4dff9a"),Bu[v.type]&&v.ySnap!==!1){const k=Hp(v.pos,n.furniture||[],v.level);k&&(F.surface=k,F.y=Math.round((k.top+Bu[v.type](v))*1e3)/1e3)}return F}const M=(n.acs||[]).map(v=>{const x={...v,room:g.get(v.room)??v.room};e(x.id,"An AC"),pn(f.has(x.room),`AC "${x.id}" refers to unknown room "${x.room}"`),pn(lo(x.pos),`AC "${x.id}" needs "pos": [x, z]`),pn(Hu.includes(x.wall),`AC "${x.id}" needs "wall": one of ${Hu.join(", ")}`);const S=["thermostat","cassette","ducted","floor"].includes(x.type)?x.type:"ac",I=n.wallHeight??2.6,F={thermostat:1.5,cassette:I,ducted:I,floor:0,ac:2.2}[S];return{...x,name:x.name||x.id,type:S,y:x.y??F,min:x.min??16,max:x.max??30,level:_.get(x.room)}}),R=(n.scenes||[]).map(v=>(pn(typeof v.id=="string"&&v.id,'A scene is missing an "id"'),{id:v.id,name:v.name||v.id,icon:v.icon||"sun",lights:v.lights||{},acs:v.acs||{},toggle:v.toggle===!0,routine:v.routine||null})),w=(n.furniture||[]).map((v,x)=>{const S=c(v,`Furniture #${x+1}`),I=o.find(F=>F.id===S).wallHeight;return v.type==="stairs"&&v.height==null?{...v,level:S,height:I+sa}:{...v,level:S}}),O=v=>({minX:Math.min(...v.map(x=>x.x)),minZ:Math.min(...v.map(x=>x.z)),maxX:Math.max(...v.map(x=>x.x+x.w)),maxZ:Math.max(...v.map(x=>x.z+x.d))}),y=O(d);for(const v of o){const x=d.filter(S=>S.level===v.id);v.bounds=x.length?O(x):y}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:o,rooms:d,roomParts:u,openings:m,furniture:w,lights:p,acs:M,scenes:R,bounds:y}}const QS=!1,Gu=new URLSearchParams(location.search),Vp=Gu.get("platform")||(Gu.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),qn=Vp==="ios",Jh=()=>!!un();function tw(){}function ew(){}const ri=window.house=window.house||{};async function Wp(n,t={}){if(n==="command")return wp(t);if(n==="services.info")return{homeassistant:{connected:Jh(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:Ap(),errors:{}};if(n==="savePlan")return await Hl(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Vu="house-control:state:v1",jh=["cool","heat","dry","fan","auto"],Qh=["auto","low","medium","high","turbo"],$p=["swing","l1","l2","l3","l4","l5","off"],Ua=(n,t,e)=>Math.min(e,Math.max(t,n));function Xp(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const tf=n=>!n.plate&&!n.dumb&&!n.device,Na=n=>tf(n)&&!n.critical;function qp(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function Yp(n){const t=new Set,e=new Map(n.lights.map(L=>[L.id,L])),i=new Map(n.acs.map(L=>[L.id,L])),s={lights:{},acs:{},scene:null};for(const L of n.lights)s.lights[L.id]=Xp(L);for(const L of n.acs)s.acs[L.id]=qp(L,n.outdoorTemp);const r={};let o=!1;try{const L=JSON.parse(localStorage.getItem(Vu)||"null");if(L&&L.home===n.name){for(const[B,C]of Object.entries(L.lights||{}))s.lights[B]&&Object.assign(s.lights[B],C);for(const[B,C]of Object.entries(L.acs||{}))s.acs[B]&&Object.assign(s.acs[B],C);for(const[B,C]of Object.entries(L.features||{}))s.acs[B]&&(r[B]=C);s.scene=L.scene||null,o=!0}}catch{}for(const L of n.lights)Fp(L)&&Object.assign(s.lights[L.id],Op(L));let a=0;function c(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Vu,JSON.stringify({home:n.name,...s,features:r}))}catch{}},200)}const u=n.lights.filter(L=>L.dumb&&L.poweredBy);function l(){for(const L of u)s.lights[L.id].on=!!s.lights[L.poweredBy]?.on}function h(L){l();for(const B of t)B(L);L.type!=="tick"&&(c(),F(),L.adopted||(s.lights,s.acs,s.scene,L.source??k.source,void 0))}const d={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,m=L=>typeof L=="string"&&/^#[0-9a-f]{6}$/i.test(L)?[1,3,5].map(B=>parseInt(L.slice(B,B+2),16)):null,p=(L,B,C)=>{if(L===B)return!0;if(typeof L=="number"&&typeof B=="number")return Math.abs(L-B)<(C==="temp"?60:C==="target"?.5:.015);const U=m(L),N=m(B);return!!(U&&N&&U.every((V,z)=>Math.abs(V-N[z])<=8))};function b(L,B){const C=_.get(L)||{want:{},timer:0};Object.assign(C.want,B),clearTimeout(C.timer),C.timer=0,_.set(L,C)}function P(L,B){const C=_.get(B);C&&(clearTimeout(C.timer),C.timer=setTimeout(()=>{_.get(B)===C&&_.delete(B),k.onSettled?.(B)},g[L]))}function M(L,B){const C=_.get(L);if(!C)return B;const U={};for(const[N,V]of Object.entries(B))N in C.want?p(V,C.want[N],N)&&(delete C.want[N],U[N]=V):U[N]=V;return U}function R(L,B,C){if(!Jh())return Promise.resolve();const U=L==="light"?s.lights[B]:s.acs[B],N=Wp("command",{id:B,patch:C,state:{...U}});return Promise.race([N,new Promise(V=>setTimeout(V,2e4))])}function w(L,B,C,U){const N=f.get(B);if(N){N.pending={...N.pending,...C},N.before={...U,...N.before};return}const V={pending:null,before:null};f.set(B,V),O(L,B,C,U,V)}function O(L,B,C,U,N){const V=performance.now();R(L,B,C).catch(z=>y(L,B,C,U,N,z)).then(()=>setTimeout(()=>{if(!N.pending){f.delete(B),P(L,B);return}const[z,it]=[N.pending,N.before];N.pending=N.before=null,O(L,B,z,it,N)},Math.max(0,d[L]-(performance.now()-V))))}function y(L,B,C,U,N,V){const z=L==="light"?s.lights[B]:s.acs[B];let it=!1;for(const rt of V.detail?.failed||Object.keys(C))if(rt in C){if(N.pending&&rt in N.pending){N.before[rt]=U[rt];continue}z[rt]===C[rt]&&(z[rt]=U[rt],it=!0)}it&&h({type:L,id:B,reverted:!0}),k.onDeviceError?.(B,V.message)}function v(L,B){const C=e.get(L).capabilities,U={};return"on"in B&&(U.on=!!B.on),"brightness"in B&&C.includes("brightness")&&(U.brightness=Ua(B.brightness,.05,1)),"temp"in B&&C.includes("temp")&&(U.temp=Ua(B.temp,2200,6500),U.color=null),"color"in B&&C.includes("color")&&(U.color=B.color),U}function x(L,B,{remote:C=!1}={}){const U=s.lights[L];if(!U)return!1;const N=v(L,B),V=Object.fromEntries(Object.entries(N).filter(([it,rt])=>U[it]!==rt));if(!C&&e.get(L).tuya?.sceneSwitch&&"on"in N&&(V.on=N.on),!Object.keys(V).length)return!1;const z=Object.fromEntries(Object.keys(V).map(it=>[it,U[it]]));return Object.assign(U,N),C||(b(L,V),w("light",L,V,z)),!0}function S(L,B,{remote:C=!1}={}){const U=s.acs[L],N=i.get(L);if(!U)return!1;const V={...B};"target"in V&&(V.target=Ua(Math.round(V.target),N.min,N.max)),!C&&V.on===!0&&!U.on&&(V.idle=!1);const z=Object.fromEntries(Object.entries(V).filter(([$t,q])=>U[$t]!==q));if(!Object.keys(z).length)return!1;const it=Object.fromEntries(Object.keys(z).map($t=>[$t,U[$t]]));Object.assign(U,V);const{roomTemp:rt,idle:Lt,...Dt}=z;return!C&&Object.keys(Dt).length&&(b(L,Dt),w("ac",L,Dt,it)),!0}function I(L,B="lights"){const C=L[B]||{},U=Object.keys(B==="lights"?s.lights:s.acs),N=V=>B==="lights"?Na(e.get(V))?C["*"]?.on:void 0:i.get(V)?.critical?void 0:C["*"]?.on;return U.filter(V=>(C[V]?.on??N(V))===!0)}function F(){const L=Object.entries(s.lights).filter(([C])=>tf(e.get(C))).map(([,C])=>C),B=Object.entries(s.acs).filter(([,C])=>C.on);return{lightsOn:L.filter(C=>C.on).length,lightsTotal:L.length,acOn:B.length,acTarget:B.length?B[0][1].target:null,acMode:B.length?B[0][1].mode:null}}const k={state:s,config:n,restored:o,lightCfg:e,acCfg:i,summary:F,onDeviceError:null,source:null,acFeatures(L){return r[L]||{modes:jh,fans:Qh,sleep:!0,eco:!0,swing:!0}},on(L){return t.add(L),()=>t.delete(L)},setLight(L,B){const C=e.get(L);if(C?.dumb){C.poweredBy&&"on"in B&&k.setLight(C.poweredBy,{on:B.on});return}x(L,B)&&(s.scene=null,h({type:"light",id:L}))},toggleLight(L){k.setLight(L,{on:!s.lights[L].on})},setAllLights(L){let B=!1;for(const C of Object.keys(s.lights))Na(e.get(C))&&(B=x(C,{on:L})||B);B&&(s.scene=null,h({type:"bulk"}))},setAC(L,B){S(L,B)&&h({type:"ac",id:L})},sceneActive(L){const B=n.scenes.find(C=>C.id===L);return B?.toggle?I(B).some(C=>s.lights[C]?.on):s.scene===L},applyScene(L){const B=n.scenes.find(C=>C.id===L);if(B){if(B.toggle&&k.sceneActive(L)){for(const C of I(B))x(C,{on:!1});for(const C of I(B,"acs"))S(C,{on:!1});s.scene===L&&(s.scene=null),h({type:"bulk"});return}for(const C of Object.keys(s.lights)){if(e.get(C).dumb)continue;const U={...Na(e.get(C))?B.lights["*"]||{}:{},...B.lights[C]||{}};!("color"in U)&&"temp"in U&&(U.color=null),x(C,U)}for(const C of Object.keys(s.acs)){const U={...i.get(C).critical?{}:B.acs["*"]||{},...B.acs[C]||{}};Object.keys(U).length&&S(C,U)}s.scene=L,h({type:"bulk",scene:L})}},share(){s.lights,s.acs,s.scene},adopt(L){let B=!1;for(const[U,N]of Object.entries(L.lights||{}))B=x(U,N,{remote:!0})||B;for(const[U,N]of Object.entries(L.acs||{}))B=S(U,N,{remote:!0})||B;const C=L.scene??null;C!==s.scene&&(s.scene=C,B=!0),B&&h({type:"bulk",remote:!0,adopted:!0,source:L.source||null})},applyRemote(L){let B=!1;for(const[C,U]of Object.entries(L.lights||{}))B=x(C,M(C,U),{remote:!0})||B;for(const[C,U]of Object.entries(L.acs||{}))B=S(C,M(C,U),{remote:!0})||B;for(const[C,U]of Object.entries(L.features||{}))!s.acs[C]||JSON.stringify(r[C])===JSON.stringify(U)||(r[C]=U,B=!0);B&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let L=!1;for(const[B,C]of Object.entries(s.acs)){const U=i.get(B);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const N=Math.min(n.outdoorTemp-2,27),V=C.on&&C.mode!=="fan"?C.target:N,z=C.on?.2:.1,it=Math.abs(V-C.roomTemp)<=z?V:C.roomTemp+Math.sign(V-C.roomTemp)*z;it!==C.roomTemp&&(C.roomTemp=Math.round(it*10)/10,L=!0)}if(L){for(const B of t)B({type:"tick"});c()}},3e3),k}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kc="186",Kp=0,Wu=1,Zp=2,Fr=1,Jp=2,Dr=3,ys=0,Jn=1,li=2,Li=0,Or=1,ra=2,$u=3,Xu=4,jp=5,Zs=100,Qp=101,t0=102,e0=103,n0=104,i0=200,s0=201,r0=202,o0=203,ef=204,nf=205,a0=206,l0=207,c0=208,u0=209,d0=210,h0=211,f0=212,p0=213,m0=214,$l=0,Xl=1,ql=2,Wr=3,Yl=4,Kl=5,Zl=6,Jl=7,sf=0,g0=1,v0=2,Di=0,Zc=1,Jc=2,jc=3,_a=4,Qc=5,tu=6,eu=7,rf=300,Ms=301,nr=302,Fa=303,Oa=304,xa=306,oa=1e3,Gi=1001,jl=1002,Pn=1003,_0=1004,co=1005,_n=1006,ka=1007,gs=1008,ni=1009,of=1010,af=1011,$r=1012,nu=1013,Ii=1014,Ci=1015,On=1016,iu=1017,su=1018,Xr=1020,lf=35902,cf=35899,uf=1021,df=1022,vi=1023,$i=1026,vs=1027,hf=1028,ru=1029,bs=1030,ou=1031,au=1033,Ko=33776,Zo=33777,Jo=33778,jo=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37488,ac=37489,aa=37490,lc=37491,cc=37808,uc=37809,dc=37810,hc=37811,fc=37812,pc=37813,mc=37814,gc=37815,vc=37816,_c=37817,xc=37818,yc=37819,Mc=37820,bc=37821,Sc=36492,wc=36494,Ec=36495,Tc=36283,Ac=36284,la=36285,Cc=36286,x0=3200,Rc=0,y0=1,ns="",vn="srgb",ca="srgb-linear",ua="linear",$e="srgb",Ba=7680,M0=519,b0=512,S0=513,w0=514,lu=515,E0=516,T0=517,cu=518,A0=519,ff=35044,qu=35048,Yu="300 es",Ri=2e3,qr=2001;function C0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R0(){const n=da("canvas");return n.style.display="block",n}const Ku={};function ha(...n){const t="THREE."+n.shift();console.log(t,...n)}function pf(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ve(...n){n=pf(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Oe(...n){n=pf(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function tr(...n){const t=n.join(" ");t in Ku||(Ku[t]=!0,ve(...n))}function P0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const L0={[$l]:Xl,[ql]:Zl,[Yl]:Jl,[Wr]:Kl,[Xl]:$l,[Zl]:ql,[Jl]:Yl,[Kl]:Wr};class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zu=1234567;const kr=Math.PI/180,ir=180/Math.PI;function Vi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function uu(n,t){return(n%t+t)%t}function D0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function I0(n,t,e){return n!==t?(e-n)/(t-n):0}function Br(n,t,e){return(1-e)*n+e*t}function U0(n,t,e,i){return Br(n,t,1-Math.exp(-e*i))}function N0(n,t=1){return t-Math.abs(uu(n,t*2)-t)}function F0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function O0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function k0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function B0(n,t){return n+Math.random()*(t-n)}function z0(n){return n*(.5-Math.random())}function H0(n){n!==void 0&&(Zu=n);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G0(n){return n*kr}function V0(n){return n*ir}function W0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function X0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function q0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),u=r((t+i)/2),l=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*l,c*h,c*d,a*u);break;case"YZY":n.set(c*d,a*l,c*h,a*u);break;case"ZXZ":n.set(c*h,c*d,a*l,a*u);break;case"XZX":n.set(a*l,c*g,c*f,a*u);break;case"YXY":n.set(c*f,a*l,c*g,a*u);break;case"ZYZ":n.set(c*g,c*f,a*l,a*u);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Xi={DEG2RAD:kr,RAD2DEG:ir,generateUUID:Vi,clamp:we,euclideanModulo:uu,mapLinear:D0,inverseLerp:I0,lerp:Br,damp:U0,pingpong:N0,smoothstep:F0,smootherstep:O0,randInt:k0,randFloat:B0,randFloatSpread:z0,seededRandom:H0,degToRad:G0,radToDeg:V0,isPowerOfTwo:W0,ceilPowerOfTwo:$0,floorPowerOfTwo:X0,setQuaternionFromProperEuler:q0,normalize:Ye,denormalize:gi};class ee{static{ee.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ar{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],u=i[s+1],l=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||c!==d||u!==f||l!==g){let m=c*d+u*f+l*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){const b=Math.acos(m),P=Math.sin(b);p=Math.sin(p*b)/P,a=Math.sin(a*b)/P,c=c*p+d*a,u=u*p+f*a,l=l*p+g*a,h=h*p+_*a}else{c=c*p+d*a,u=u*p+f*a,l=l*p+g*a,h=h*p+_*a;const b=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=b,u*=b,l*=b,h*=b}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],u=i[s+2],l=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+l*h+c*f-u*d,t[e+1]=c*g+l*d+u*h-a*f,t[e+2]=u*g+l*f+a*d-c*h,t[e+3]=l*g-a*h-c*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(i/2),l=a(s/2),h=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*l*h+u*f*g,this._y=u*f*h-d*l*g,this._z=u*l*g+d*f*h,this._w=u*l*h-d*f*g;break;case"YXZ":this._x=d*l*h+u*f*g,this._y=u*f*h-d*l*g,this._z=u*l*g-d*f*h,this._w=u*l*h+d*f*g;break;case"ZXY":this._x=d*l*h-u*f*g,this._y=u*f*h+d*l*g,this._z=u*l*g+d*f*h,this._w=u*l*h-d*f*g;break;case"ZYX":this._x=d*l*h-u*f*g,this._y=u*f*h+d*l*g,this._z=u*l*g-d*f*h,this._w=u*l*h+d*f*g;break;case"YZX":this._x=d*l*h+u*f*g,this._y=u*f*h+d*l*g,this._z=u*l*g-d*f*h,this._w=u*l*h-d*f*g;break;case"XZY":this._x=d*l*h-u*f*g,this._y=u*f*h-d*l*g,this._z=u*l*g+d*f*h,this._w=u*l*h+d*f*g;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],u=e[2],l=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,u=e._z,l=e._w;return this._x=i*l+o*a+s*u-r*c,this._y=s*l+o*c+r*a-i*u,this._z=r*l+o*u+i*c-s*a,this._w=o*l-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${static{$.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*s-a*i),l=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*u+o*h-a*l,this.y=i+c*l+a*u-r*h,this.z=s+c*h+r*l-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new $,Ju=new ar;class Me{static{Me.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,u)}set(t,e,i,s,r,o,a,c,u){const l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],l=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],P=s[4],M=s[7],R=s[2],w=s[5],O=s[8];return r[0]=o*_+a*b+c*R,r[3]=o*m+a*P+c*w,r[6]=o*p+a*M+c*O,r[1]=u*_+l*b+h*R,r[4]=u*m+l*P+h*w,r[7]=u*p+l*M+h*O,r[2]=d*_+f*b+g*R,r[5]=d*m+f*P+g*w,r[8]=d*p+f*M+g*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8];return e*o*l-e*a*u-i*r*l+i*a*c+s*r*u-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=l*o-a*u,d=a*c-l*r,f=u*r-o*c,g=e*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*u-l*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(l*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-u*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+t,-s*u,s*c,-s*(-u*o+c*a)+a+e,0,0,1),this}scale(t,e){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new Me,ju=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){const n={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ca]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:$e,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const De=Y0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Cs;class K0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cs===void 0&&(Cs=da("canvas")),Cs.width=t.width,Cs.height=t.height;const s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Z0=0;class du{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?K0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}let J0=0;const Va=new $;class Ln extends ws{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,i=Gi,s=Gi,r=_n,o=gs,a=vi,c=ni,u=Ln.DEFAULT_ANISOTROPY,l=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Vi(),this.name="",this.source=new du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=rf;Ln.DEFAULT_ANISOTROPY=1;class Je{static{Je.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,u=c[0],l=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(u+1)/2,M=(f+1)/2,R=(p+1)/2,w=(l+d)/4,O=(h+_)/4,y=(g+m)/4;return P>M&&P>R?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=w/i,r=O/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=O/r,s=y/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-l)*(d-l));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(d-l)/b,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j0 extends ws{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},r=new Ln(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new du(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends j0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class mf extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Q0 extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class tn{static{tn.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,u,l,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,u,l,h,d,f,g,_,m)}set(t,e,i,s,r,o,a,c,u,l,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=u,p[6]=l,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*l,f=o*h,g=a*l,_=a*h;e[0]=c*l,e[4]=-c*h,e[8]=u,e[1]=f+g*u,e[5]=d-_*u,e[9]=-a*c,e[2]=_-d*u,e[6]=g+f*u,e[10]=o*c}else if(t.order==="YXZ"){const d=c*l,f=c*h,g=u*l,_=u*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*l,f=c*h,g=u*l,_=u*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*l,e[9]=_-d*a,e[2]=-o*u,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*l,f=o*h,g=a*l,_=a*h;e[0]=c*l,e[4]=g*u-f,e[8]=d*u+_,e[1]=c*h,e[5]=_*u+d,e[9]=f*u-g,e[2]=-u,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*u,g=a*c,_=a*u;e[0]=c*l,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-u*l,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,f=o*u,g=a*c,_=a*u;e[0]=c*l,e[4]=-h,e[8]=u*l,e[1]=d*h+_,e[5]=o*l,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*l,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,i){const s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ki.crossVectors(i,Qn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ki.crossVectors(i,Qn)),Ki.normalize(),uo.crossVectors(Qn,Ki),s[0]=Ki.x,s[4]=uo.x,s[8]=Qn.x,s[1]=Ki.y,s[5]=uo.y,s[9]=Qn.y,s[2]=Ki.z,s[6]=uo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],l=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],P=i[7],M=i[11],R=i[15],w=s[0],O=s[4],y=s[8],v=s[12],x=s[1],S=s[5],I=s[9],F=s[13],k=s[2],L=s[6],B=s[10],C=s[14],U=s[3],N=s[7],V=s[11],z=s[15];return r[0]=o*w+a*x+c*k+u*U,r[4]=o*O+a*S+c*L+u*N,r[8]=o*y+a*I+c*B+u*V,r[12]=o*v+a*F+c*C+u*z,r[1]=l*w+h*x+d*k+f*U,r[5]=l*O+h*S+d*L+f*N,r[9]=l*y+h*I+d*B+f*V,r[13]=l*v+h*F+d*C+f*z,r[2]=g*w+_*x+m*k+p*U,r[6]=g*O+_*S+m*L+p*N,r[10]=g*y+_*I+m*B+p*V,r[14]=g*v+_*F+m*C+p*z,r[3]=b*w+P*x+M*k+R*U,r[7]=b*O+P*S+M*L+R*N,r[11]=b*y+P*I+M*B+R*V,r[15]=b*v+P*F+M*C+R*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],u=t[13],l=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],b=c*f-u*d,P=a*f-u*h,M=a*d-c*h,R=o*f-u*l,w=o*d-c*l,O=o*h-a*l;return e*(_*b-m*P+p*M)-i*(g*b-m*R+p*w)+s*(g*P-_*R+p*O)-r*(g*M-_*w+m*O)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],u=t[6],l=t[10];return e*(o*l-a*u)-i*(r*l-a*c)+s*(r*u-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],l=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=e*a-i*o,P=e*c-s*o,M=e*u-r*o,R=i*c-s*a,w=i*u-r*a,O=s*u-r*c,y=l*_-h*g,v=l*m-d*g,x=l*p-f*g,S=h*m-d*_,I=h*p-f*_,F=d*p-f*m,k=b*F-P*I+M*S+R*x-w*v+O*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/k;return t[0]=(a*F-c*I+u*S)*L,t[1]=(s*I-i*F-r*S)*L,t[2]=(_*O-m*w+p*R)*L,t[3]=(d*w-h*O-f*R)*L,t[4]=(c*x-o*F-u*v)*L,t[5]=(e*F-s*x+r*v)*L,t[6]=(m*M-g*O-p*P)*L,t[7]=(l*O-d*M+f*P)*L,t[8]=(o*I-a*x+u*y)*L,t[9]=(i*x-e*I-r*y)*L,t[10]=(g*w-_*M+p*b)*L,t[11]=(h*M-l*w-f*b)*L,t[12]=(a*v-o*S-c*y)*L,t[13]=(e*S-i*v+s*y)*L,t[14]=(_*P-g*R-m*b)*L,t[15]=(l*R-h*P+d*b)*L,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,u=r*o,l=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,l*a+i,l*c-s*o,0,u*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,u=r+r,l=o+o,h=a+a,d=r*u,f=r*l,g=r*h,_=o*l,m=o*h,p=a*h,b=c*u,P=c*l,M=c*h,R=i.x,w=i.y,O=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+M)*R,s[2]=(g-P)*R,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+P)*O,s[9]=(m-b)*O,s[10]=(1-(d+_))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length();const a=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);const u=1/o,l=1/a,h=1/c;return hi.elements[0]*=u,hi.elements[1]*=u,hi.elements[2]*=u,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Ri,c=!1){const u=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ri)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===qr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ri,c=!1){const u=this.elements,l=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ri)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===qr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Rs=new $,hi=new tn,tm=new $(0,0,0),em=new $(1,1,1),Ki=new $,uo=new $,Qn=new $,td=new tn,ed=new ar;class ss{constructor(t=0,e=0,i=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],l=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-we(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";let hu=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0;const nd=new $,Ps=new ar,Ni=new tn,ho=new $,fr=new $,im=new $,sm=new ar,id=new $(1,0,0),sd=new $(0,1,0),rd=new $(0,0,1),od={type:"added"},rm={type:"removed"},Ls={type:"childadded",child:null},Wa={type:"childremoved",child:null};class yn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new $,e=new ss,i=new ar,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new Me}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ho.copy(t):ho.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(fr,ho,this.up):Ni.lookAt(ho,fr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const h=c[u];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),u=o(t.textures),l=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const u in a){const l=a[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new $(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ke extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const om={type:"move"};class $a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(u,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=l.position.distanceTo(h.position),f=.02,g=.005;u.inputState.pinching&&d>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Xa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=uu(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xa(o,r,t+1/3),this.g=Xa(o,r,t),this.b=Xa(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const i=gf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return De.workingToColorSpace(Un.copy(this),t),Math.round(we(Un.r*255,0,255))*65536+Math.round(we(Un.g*255,0,255))*256+Math.round(we(Un.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Un.copy(this),e);const i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,u;const l=(a+o)/2;if(a===o)c=0,u=0;else{const h=o-a;switch(u=l<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=vn){De.workingToColorSpace(Un.copy(this),t);const e=Un.r,i=Un.g,s=Un.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(fo);const i=Br(Zi.h,fo.h,e),s=Br(Zi.s,fo.s,e),r=Br(Zi.l,fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Jt;Jt.NAMES=gf;class am extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fi=new $,Fi=new $,qa=new $,Oi=new $,Ds=new $,Is=new $,ad=new $,Ya=new $,Ka=new $,Za=new $,Ja=new Je,ja=new Je,Qa=new Je;class ci{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),Fi.subVectors(i,e),qa.subVectors(t,e);const o=fi.dot(fi),a=fi.dot(Fi),c=fi.dot(qa),u=Fi.dot(Fi),l=Fi.dot(qa),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(u*c-a*l)*d,g=(o*l-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ja.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ja.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,i),Qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ja,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Qa,r.z),o}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Fi.subVectors(t,e),fi.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),fi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ds.subVectors(s,i),Is.subVectors(r,i),Ya.subVectors(t,i);const c=Ds.dot(Ya),u=Is.dot(Ya);if(c<=0&&u<=0)return e.copy(i);Ka.subVectors(t,s);const l=Ds.dot(Ka),h=Is.dot(Ka);if(l>=0&&h<=l)return e.copy(s);const d=c*h-l*u;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(Ds,o);Za.subVectors(t,r);const f=Ds.dot(Za),g=Is.dot(Za);if(g>=0&&f<=g)return e.copy(r);const _=f*u-c*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(i).addScaledVector(Is,a);const m=l*g-f*h;if(m<=0&&h-l>=0&&f-g>=0)return ad.subVectors(r,s),a=(h-l)/(h-l+(f-g)),e.copy(s).addScaledVector(ad,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Ds,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class _i{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),mo.subVectors(this.max,pr),Us.subVectors(t.a,pr),Ns.subVectors(t.b,pr),Fs.subVectors(t.c,pr),Ji.subVectors(Ns,Us),ji.subVectors(Fs,Ns),os.subVectors(Us,Fs);let e=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-os.z,os.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,os.z,0,-os.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-os.y,os.x,0];return!tl(e,Us,Ns,Fs,mo)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Us,Ns,Fs,mo))?!1:(go.crossVectors(Ji,ji),e=[go.x,go.y,go.z],tl(e,Us,Ns,Fs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ki=[new $,new $,new $,new $,new $,new $,new $,new $],pi=new $,po=new _i,Us=new $,Ns=new $,Fs=new $,Ji=new $,ji=new $,os=new $,pr=new $,mo=new $,go=new $,as=new $;function tl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),u=e.dot(as),l=i.dot(as);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}const mn=new $,vo=new ee;let lm=0;class Zn extends ws{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ff,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class vf extends Zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class _f extends Zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ne extends Zn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const cm=new _i,mr=new $,el=new $;class Jr{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):cm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(el)),this.expandByPoint(mr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let um=0;const oi=new tn,nl=new yn,Os=new $,ti=new _i,gr=new _i,Sn=new $;class dn extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?_f:vf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ti.min,gr.min),ti.expandByPoint(Sn),Sn.addVectors(ti.max,gr.max),ti.expandByPoint(Sn)):(ti.expandByPoint(gr.min),ti.expandByPoint(gr.max))}ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Sn.fromBufferAttribute(a,u),c&&(Os.fromBufferAttribute(t,u),Sn.add(Os)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new $,c[y]=new $;const u=new $,l=new $,h=new $,d=new ee,f=new ee,g=new ee,_=new $,m=new $;function p(y,v,x){u.fromBufferAttribute(i,y),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,x),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,x),l.sub(u),h.sub(u),f.sub(d),g.sub(d);const S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(S),m.copy(h).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(S),a[y].add(_),a[v].add(_),a[x].add(_),c[y].add(m),c[v].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let y=0,v=b.length;y<v;++y){const x=b[y],S=x.start,I=x.count;for(let F=S,k=S+I;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const P=new $,M=new $,R=new $,w=new $;function O(y){R.fromBufferAttribute(s,y),w.copy(R);const v=a[y];P.copy(v),P.sub(R.multiplyScalar(R.dot(v))).normalize(),M.crossVectors(w,v);const S=M.dot(c[y])<0?-1:1;o.setXYZW(y,P.x,P.y,P.z,S)}for(let y=0,v=b.length;y<v;++y){const x=b[y],S=x.start,I=x.count;for(let F=S,k=S+I;F<k;F+=3)O(t.getX(F+0)),O(t.getX(F+1)),O(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new $,r=new $,o=new $,a=new $,c=new $,u=new $,l=new $,h=new $;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,m),a.add(l),c.add(l),u.add(l),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,c){const u=a.array,l=a.itemSize,h=a.normalized,d=new u.constructor(c.length*l);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*l;for(let p=0;p<l;p++)d[g++]=u[f++]}return new Zn(d,l,h)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new dn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],u=t(c,i);e.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const c=[],u=r[a];for(let l=0,h=u.length;l<h;l++){const d=u[l],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const u=i[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(e))}const r=t.morphAttributes;for(const u in r){const l=[],h=r[u];for(let d=0,f=h.length;d<f;d++)l.push(h[d].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,l=o.length;u<l;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const zn=new $;class Pi{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const il=new $,dm=new $,hm=new Me;class es{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=il.subVectors(i,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||hm.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let fm=0;class lr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Or,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=nf,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new es().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Yr extends lr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ks;const vr=new $,Bs=new $,zs=new $,Hs=new ee,_r=new ee,yf=new tn,_o=new $,xr=new $,xo=new $,ld=new ee,sl=new ee,cd=new ee;class fa extends yn{constructor(t=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new dn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xf(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Pi(i,3,0,!1)),ks.setAttribute("uv",new Pi(i,2,3,!1))}this.geometry=ks,this.material=t,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;yo(_o.set(-.5,-.5,0),zs,o,Bs,s,r),yo(xr.set(.5,-.5,0),zs,o,Bs,s,r),yo(xo.set(.5,.5,0),zs,o,Bs,s,r),ld.set(0,0),sl.set(1,0),cd.set(1,1);let a=t.ray.intersectTriangle(_o,xr,xo,!1,vr);if(a===null&&(yo(xr.set(-.5,.5,0),zs,o,Bs,s,r),sl.set(0,1),a=t.ray.intersectTriangle(_o,xo,xr,!1,vr),a===null))return;const c=t.ray.origin.distanceTo(vr);c<t.near||c>t.far||e.push({distance:c,point:vr.clone(),uv:ci.getInterpolation(vr,_o,xr,xo,ld,sl,cd,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yo(n,t,e,i,s,r){Hs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Hs.x-s*Hs.y,_r.y=s*Hs.x+r*Hs.y):_r.copy(Hs),n.copy(t),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(yf)}const Bi=new $,rl=new $,Mo=new $,bo=new $;class Mf{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),bo.copy(this.origin).sub(rl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=bo.dot(this.direction),c=-bo.dot(Mo),u=bo.lengthSq(),l=Math.abs(1-o*o);let h,d,f,g;if(l>0)if(h=o*c-a,d=o*a-c,g=r*l,h>=0)if(d>=-g)if(d<=g){const _=1/l;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rl).addScaledVector(Mo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){const o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=i.x-o.x,b=i.y-o.y,P=i.z-o.z,M=Math.abs(c),R=Math.abs(u),w=Math.abs(l);let O,y,v,x,S,I,F,k,L,B,C,U;if(M>=R&&M>=w?(v=c,I=h,L=g,U=p,c>=0?(O=u,y=l,x=d,S=f,F=_,k=m,B=b,C=P):(O=l,y=u,x=f,S=d,F=m,k=_,B=P,C=b)):R>=w?(v=u,I=d,L=_,U=b,u>=0?(O=l,y=c,x=f,S=h,F=m,k=g,B=P,C=p):(O=c,y=l,x=h,S=f,F=g,k=m,B=p,C=P)):(v=l,I=f,L=m,U=P,l>=0?(O=c,y=u,x=h,S=d,F=g,k=_,B=p,C=b):(O=u,y=c,x=d,S=h,F=_,k=g,B=b,C=p)),v===0)return null;const N=O/v,V=y/v,z=1/v,it=x-N*I,rt=S-V*I,Lt=F-N*L,Dt=k-V*L,$t=B-N*U,q=C-V*U,J=$t*Dt-q*Lt,St=it*q-rt*$t,Kt=Lt*rt-Dt*it;if(s){if(J<0||St<0||Kt<0)return null}else if((J<0||St<0||Kt<0)&&(J>0||St>0||Kt>0))return null;const Nt=J+St+Kt;if(Nt===0)return null;const _e=z*(J*I+St*L+Kt*U);return(Nt>0?_e<0:_e>0)?null:this.at(_e/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ui extends lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ud=new tn,ls=new Mf,So=new Jr,dd=new $,wo=new $,Eo=new $,To=new $,ol=new $,Ao=new $,hd=new $,Co=new $;class de extends yn{constructor(t=new dn,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const l=a[c],h=r[c];l!==0&&(ol.fromBufferAttribute(h,t),o?Ao.addScaledVector(ol,l):Ao.addScaledVector(ol.sub(e),l))}e.add(Ao)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(So.containsPoint(ls.origin)===!1&&(ls.intersectSphere(So,dd)===null||ls.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(ud.copy(r).invert(),ls.copy(t.ray).applyMatrix4(ud),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),P=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,R=P;M<R;M+=3){const w=a.getX(M),O=a.getX(M+1),y=a.getX(M+2);s=Ro(this,p,t,i,u,l,h,w,O,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),P=a.getX(m+1),M=a.getX(m+2);s=Ro(this,o,t,i,u,l,h,b,P,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),P=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,R=P;M<R;M+=3){const w=M,O=M+1,y=M+2;s=Ro(this,p,t,i,u,l,h,w,O,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,P=m+1,M=m+2;s=Ro(this,o,t,i,u,l,h,b,P,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pm(n,t,e,i,s,r,o,a){let c;if(t.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ys,a),c===null)return null;Co.copy(a),Co.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Co);return u<e.near||u>e.far?null:{distance:u,point:Co.clone(),object:n}}function Ro(n,t,e,i,s,r,o,a,c,u){n.getVertexPosition(a,wo),n.getVertexPosition(c,Eo),n.getVertexPosition(u,To);const l=pm(n,t,e,i,wo,Eo,To,hd);if(l){const h=new $;ci.getBarycoord(hd,wo,Eo,To,h),s&&(l.uv=ci.getInterpolatedAttribute(s,a,c,u,h,new ee)),r&&(l.uv1=ci.getInterpolatedAttribute(r,a,c,u,h,new ee)),o&&(l.normal=ci.getInterpolatedAttribute(o,a,c,u,h,new $),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:c,c:u,normal:new $,materialIndex:0};ci.getNormal(wo,Eo,To,d.normal),l.face=d,l.barycoord=h}return l}class mm extends Ln{constructor(t=null,e=1,i=1,s,r,o,a,c,u=Pn,l=Pn,h,d){super(null,o,a,c,u,l,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cs=new Jr,gm=new ee(.5,.5),Po=new $;class fu{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],u=r[3],l=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],P=r[13],M=r[14],R=r[15];if(s[0].setComponents(u-o,f-l,p-g,R-b).normalize(),s[1].setComponents(u+o,f+l,p+g,R+b).normalize(),s[2].setComponents(u+a,f+h,p+_,R+P).normalize(),s[3].setComponents(u-a,f-h,p-_,R-P).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(u-c,f-d,p-m,R-M).normalize();else if(s[4].setComponents(u-c,f-d,p-m,R-M).normalize(),e===Ri)s[5].setComponents(u+c,f+d,p+m,R+M).normalize();else if(e===qr)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);const e=gm.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vm extends Ln{constructor(t,e,i,s,r=_n,o=_n,a,c,u){super(t,e,i,s,r,o,a,c,u),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const l=this;function h(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=t.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class bf extends Ln{constructor(t=[],e=Ms,i,s,r,o,a,c,u,l){super(t,e,i,s,r,o,a,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Es extends Ln{constructor(t,e,i,s,r,o,a,c,u){super(t,e,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kr extends Ln{constructor(t,e,i=Ii,s,r,o,a=Pn,c=Pn,u,l=$i,h=1){if(l!==$i&&l!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new du(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class _m extends Kr{constructor(t,e=Ii,i=Ms,s,r,o=Pn,a=Pn,c,u=$i){const l={width:t,height:t,depth:1},h=[l,l,l,l,l,l];super(t,t,e,i,s,r,o,a,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Sf extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $n extends dn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],l=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2));function g(_,m,p,b,P,M,R,w,O,y,v){const x=M/O,S=R/y,I=M/2,F=R/2,k=w/2,L=O+1,B=y+1;let C=0,U=0;const N=new $;for(let V=0;V<B;V++){const z=V*S-F;for(let it=0;it<L;it++){const rt=it*x-I;N[_]=rt*b,N[m]=z*P,N[p]=k,u.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[p]=w>0?1:-1,l.push(N.x,N.y,N.z),h.push(it/O),h.push(1-V/y),C+=1}}for(let V=0;V<y;V++)for(let z=0;z<O;z++){const it=d+z+L*V,rt=d+z+L*(V+1),Lt=d+(z+1)+L*(V+1),Dt=d+(z+1)+L*V;c.push(it,rt,Dt),c.push(rt,Lt,Dt),U+=6}a.addGroup(f,U,v),f+=U,d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class pu extends dn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],u=[],l=e/2,h=Math.PI/2*t,d=e,f=2*h+d,g=i*2+r,_=s+1,m=new $,p=new $;for(let b=0;b<=g;b++){let P=0,M=0,R=0,w=0;if(b<=i){const v=b/i,x=v*Math.PI/2;M=-l-t*Math.cos(x),R=t*Math.sin(x),w=-t*Math.cos(x),P=v*h}else if(b<=i+r){const v=(b-i)/r;M=-l+v*e,R=t,w=0,P=h+v*d}else{const v=(b-i-r)/i,x=v*Math.PI/2;M=l+t*Math.sin(x),R=t*Math.cos(x),w=t*Math.sin(x),P=h+d+v*h}const O=Math.max(0,Math.min(1,P/f));let y=0;b===0?y=.5/s:b===g&&(y=-.5/s);for(let v=0;v<=s;v++){const x=v/s,S=x*Math.PI*2,I=Math.sin(S),F=Math.cos(S);p.x=-R*F,p.y=M,p.z=R*I,a.push(p.x,p.y,p.z),m.set(-R*F,w,R*I),m.normalize(),c.push(m.x,m.y,m.z),u.push(x+y,O)}if(b>0){const v=(b-1)*_;for(let x=0;x<s;x++){const S=v+x,I=v+x+1,F=b*_+x,k=b*_+x+1;o.push(S,I,F),o.push(I,k,F)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class mu extends dn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],u=new $,l=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[d]/t+1)/2,l.y=(o[d+1]/t+1)/2,c.push(l.x,l.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xn extends dn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],h=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;b(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(l),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function b(){const M=new $,R=new $;let w=0;const O=(e-t)/i;for(let y=0;y<=r;y++){const v=[],x=y/r,S=x*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,k=F*c+a,L=Math.sin(k),B=Math.cos(k);R.x=S*L,R.y=-x*i+m,R.z=S*B,h.push(R.x,R.y,R.z),M.set(L,O,B).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-x),v.push(g++)}_.push(v)}for(let y=0;y<s;y++)for(let v=0;v<r;v++){const x=_[v][y],S=_[v+1][y],I=_[v+1][y+1],F=_[v][y+1];(t>0||v!==0)&&(l.push(x,S,F),w+=3),(e>0||v!==r-1)&&(l.push(S,I,F),w+=3)}u.addGroup(p,w,0),p+=w}function P(M){const R=g,w=new ee,O=new $;let y=0;const v=M===!0?t:e,x=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const S=g;for(let I=0;I<=s;I++){const k=I/s*c+a,L=Math.cos(k),B=Math.sin(k);O.x=v*B,O.y=m*x,O.z=v*L,h.push(O.x,O.y,O.z),d.push(0,x,0),w.x=L*.5+.5,w.y=B*.5*x+.5,f.push(w.x,w.y),g++}for(let I=0;I<s;I++){const F=R+I,k=S+I;M===!0?l.push(k,k+1,F):l.push(k+1,k,F),y+=3}u.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ya extends dn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),u(i),l(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const P=new $,M=new $,R=new $;for(let w=0;w<e.length;w+=3)f(e[w+0],P),f(e[w+1],M),f(e[w+2],R),c(P,M,R,b)}function c(b,P,M,R){const w=R+1,O=[];for(let y=0;y<=w;y++){O[y]=[];const v=b.clone().lerp(M,y/w),x=P.clone().lerp(M,y/w),S=w-y;for(let I=0;I<=S;I++)I===0&&y===w?O[y][I]=v:O[y][I]=v.clone().lerp(x,I/S)}for(let y=0;y<w;y++)for(let v=0;v<2*(w-y)-1;v++){const x=Math.floor(v/2);v%2===0?(d(O[y][x+1]),d(O[y+1][x]),d(O[y][x])):(d(O[y][x+1]),d(O[y+1][x+1]),d(O[y+1][x]))}}function u(b){const P=new $;for(let M=0;M<r.length;M+=3)P.x=r[M+0],P.y=r[M+1],P.z=r[M+2],P.normalize().multiplyScalar(b),r[M+0]=P.x,r[M+1]=P.y,r[M+2]=P.z}function l(){const b=new $;for(let P=0;P<r.length;P+=3){b.x=r[P+0],b.y=r[P+1],b.z=r[P+2];const M=m(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;o.push(M,1-R)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){const P=o[b+0],M=o[b+2],R=o[b+4],w=Math.max(P,M,R),O=Math.min(P,M,R);w>.9&&O<.1&&(P<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,P){const M=b*3;P.x=t[M+0],P.y=t[M+1],P.z=t[M+2]}function g(){const b=new $,P=new $,M=new $,R=new $,w=new ee,O=new ee,y=new ee;for(let v=0,x=0;v<r.length;v+=9,x+=6){b.set(r[v+0],r[v+1],r[v+2]),P.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[x+0],o[x+1]),O.set(o[x+2],o[x+3]),y.set(o[x+4],o[x+5]),R.copy(b).add(P).add(M).divideScalar(3);const S=m(R);_(w,x+0,b,S),_(O,x+2,P,S),_(y,x+4,M,S)}}function _(b,P,M,R){R<0&&b.x===1&&(o[P]=b.x-1),M.x===0&&M.z===0&&(o[P]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.vertices,t.indices,t.radius,t.detail)}}class gu extends ya{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gu(t.radius,t.detail)}}class vu extends ya{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vu(t.radius,t.detail)}}class Ui extends dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),u=a+1,l=c+1,h=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<l;p++){const b=p*d-o;for(let P=0;P<u;P++){const M=P*h-r;g.push(M,-b,0),_.push(0,0,1),m.push(P/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const P=b+u*p,M=b+u*(p+1),R=b+1+u*(p+1),w=b+1+u*p;f.push(P,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.widthSegments,t.heightSegments)}}class _u extends dn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],u=[],l=[];let h=t;const d=(e-t)/s,f=new $,g=new ee;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),u.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,l.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,P=b,M=b+i+1,R=b+i+2,w=b+1;a.push(P,M,w),a.push(M,R,w)}}this.setIndex(a),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _u(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class is extends dn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let u=0;const l=[],h=new $,d=new $,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],P=p/i,M=o+P*a,R=t*Math.cos(M),w=Math.sqrt(t*t-R*R);let O=0;p===0&&o===0?O=.5/e:p===i&&c===Math.PI&&(O=-.5/e);for(let y=0;y<=e;y++){const v=y/e,x=s+v*r;h.x=-w*Math.cos(x),h.y=R,h.z=w*Math.sin(x),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(v+O,1-P),b.push(u++)}l.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const P=l[p][b+1],M=l[p][b],R=l[p+1][b],w=l[p+1][b+1];(p!==0||o>0)&&f.push(P,M,w),(p!==i-1||c<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends dn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],l=[],h=[],d=new $,f=new $,g=new $;for(let _=0;_<=i;_++){const m=o+_/i*a;for(let p=0;p<=s;p++){const b=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),u.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),g.subVectors(f,d).normalize(),l.push(g.x,g.y,g.z),h.push(p/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){const p=(s+1)*_+m-1,b=(s+1)*(_-1)+m-1,P=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(p,b,M),c.push(b,P,M)}this.setIndex(c),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class xm extends dn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new $,r=new $;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,l=c.length;u<l;++u){const h=c[u],d=h.start,f=h.count;for(let g=d,_=d+f;g<_;g+=3)for(let m=0;m<3;m++){const p=a.getX(g+m),b=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,b),fd(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let u=0;u<3;u++){const l=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(o,l),r.fromBufferAttribute(o,h),fd(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function fd(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function sr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(pd(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Gn(n){const t={};for(let e=0;e<n.length;e++){const i=sr(n[e]);for(const s in i)t[s]=i[s]}return t}function pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ym(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}const Ss={clone:sr,merge:Gn};var Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ef extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xi extends lr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sm extends lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wm extends lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ma extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Em extends Ma{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const al=new tn,md=new $,gd=new $;class xu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fu,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(al,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===qr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lo=new $,Do=new ar,Mi=new $;let Tf=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Lo,Do,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Qi=new $,vd=new ee,_d=new ee;class Yn extends Tf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,vd,_d),e.subVectors(_d,vd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Tm extends xu{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ir*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Af extends Ma{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Am extends xu{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class ba extends Ma{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Am}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sa extends Tf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cm extends xu{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xd extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Cm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Rm extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Gs=-90,Vs=1;class Pm extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yn(Gs,Vs,t,e);s.layers=this.layers,this.add(s);const r=new Yn(Gs,Vs,t,e);r.layers=this.layers,this.add(r);const o=new Yn(Gs,Vs,t,e);o.layers=this.layers,this.add(o);const a=new Yn(Gs,Vs,t,e);a.layers=this.layers,this.add(a);const c=new Yn(Gs,Vs,t,e);c.layers=this.layers,this.add(c);const u=new Yn(Gs,Vs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const u of e)this.remove(u);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,u,l]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(h,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lm extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Dm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Im.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Im(){this._document.hidden===!1&&this.reset()}class Pc extends xf{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const yd=new tn;class Um{constructor(t,e,i=0,s=1/0){this.ray=new Mf(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new hu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,i=[]){return Lc(t,this,i,e),i.sort(Md),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Lc(t[s],this,i,e);return i.sort(Md),i}}function Md(n,t){return n.distance-t.distance}function Lc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Lc(r[o],t,e,!0)}}class Cf{static{Cf.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}}const bd=new $,Io=new $,Ws=new $,$s=new $,ll=new $,Nm=new $,Fm=new $;class Om{constructor(t=new $,e=new $){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){bd.subVectors(t,this.start),Io.subVectors(this.end,this.start);const i=Io.dot(Io);if(i===0)return 0;let r=Io.dot(bd)/i;return e&&(r=we(r,0,1)),r}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Nm,i=Fm){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,u=this.end,l=t.end;Ws.subVectors(u,a),$s.subVectors(l,c),ll.subVectors(a,c);const h=Ws.dot(Ws),d=$s.dot($s),f=$s.dot(ll);if(h<=s&&d<=s)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(h<=s)r=0,o=f/d,o=we(o,0,1);else{const g=Ws.dot(ll);if(d<=s)o=0,r=we(-g/h,0,1);else{const _=Ws.dot($s),m=h*d-_*_;m!==0?r=we((_*f-g*d)/m,0,1):r=0,o=(_*r+f)/d,o<0?(o=0,r=we(-g/h,0,1)):o>1&&(o=1,r=we((_-g)/h,0,1))}}return e.copy(a).addScaledVector(Ws,r),i.copy(c).addScaledVector($s,o),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Sd(n,t,e,i){const s=km(i);switch(e){case uf:return n*t;case hf:return n*t/s.components*s.byteLength;case ru:return n*t/s.components*s.byteLength;case bs:return n*t*2/s.components*s.byteLength;case ou:return n*t*2/s.components*s.byteLength;case df:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case au:return n*t*4/s.components*s.byteLength;case Ko:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:case oc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:case aa:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sc:case wc:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case la:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function km(n){switch(n){case ni:case of:return{byteLength:1,components:1};case $r:case af:case On:return{byteLength:2,components:1};case iu:case su:return{byteLength:2,components:4};case Ii:case nu:case Ci:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Bm(n){const t=new WeakMap;function e(a,c){const u=a.array,l=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,l),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,u){const l=c.array,h=c.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,l);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(u,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Yv=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`uniform float scale;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,l_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,f_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,v_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:zm,alphahash_pars_fragment:Hm,alphamap_fragment:Gm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:$m,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Km,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:tg,clipping_planes_fragment:eg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:og,color_pars_vertex:ag,color_vertex:lg,common:cg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:dg,displacementmap_pars_vertex:hg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Eg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Cg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:kg,lights_fragment_begin:Bg,lights_fragment_maps:zg,lights_fragment_end:Hg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Kg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Qg,morphcolor_vertex:tv,morphnormal_vertex:ev,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:sv,normal_fragment_maps:rv,normal_pars_fragment:ov,normal_pars_vertex:av,normal_vertex:lv,normalmap_pars_fragment:cv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:fv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:vv,dithering_fragment:_v,dithering_pars_fragment:xv,roughnessmap_fragment:yv,roughnessmap_pars_fragment:Mv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Sv,shadowmap_vertex:wv,shadowmask_pars_fragment:Ev,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:Cv,skinnormal_vertex:Rv,specularmap_fragment:Pv,specularmap_pars_fragment:Lv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Iv,transmission_fragment:Uv,transmission_pars_fragment:Nv,uv_pars_fragment:Fv,uv_pars_vertex:Ov,uv_vertex:kv,worldpos_vertex:Bv,background_vert:zv,background_frag:Hv,backgroundCube_vert:Gv,backgroundCube_frag:Vv,cube_vert:Wv,cube_frag:$v,depth_vert:Xv,depth_frag:qv,distance_vert:Yv,distance_frag:Kv,equirect_vert:Zv,equirect_frag:Jv,linedashed_vert:jv,linedashed_frag:Qv,meshbasic_vert:t_,meshbasic_frag:e_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:o_,meshnormal_frag:a_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:h_,meshtoon_frag:f_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:v_,sprite_vert:__,sprite_frag:x_},Ht={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new $},probesMax:{value:new $},probesResolution:{value:new $}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Kn={basic:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Gn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Gn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Gn([Ht.points,Ht.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Gn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Gn([Ht.common,Ht.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Gn([Ht.sprite,Ht.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Gn([Ht.common,Ht.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Gn([Ht.lights,Ht.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Kn.physical={uniforms:Gn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};const Uo={r:0,b:0,g:0},y_=new tn,Pf=new Me;Pf.set(-1,0,0,0,1,0,0,0,1);function M_(n,t,e,i,s,r){const o=new Jt(0);let a=s===!0?0:1,c,u,l=null,h=0,d=null;function f(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){const M=b.backgroundBlurriness>0;P=t.get(P,M)}return P}function g(b){let P=!1;const M=f(b);M===null?m(o,a):M&&M.isColor&&(m(M,1),P=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,P){const M=f(P);M&&(M.isCubeTexture||M.mapping===xa)?(u===void 0&&(u=new de(new $n(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:sr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Pf),u.material.toneMapped=De.getTransfer(M.colorSpace)!==$e,(l!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,l=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new de(new Ui(2,2),new xn({name:"BackgroundMaterial",uniforms:sr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=De.getTransfer(M.colorSpace)!==$e,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,l=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,P){b.getRGB(Uo,wf(n)),e.buffers.color.setClear(Uo.r,Uo.g,Uo.b,P,r)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,P=1){o.set(b),a=P,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:g,addToRenderList:_,dispose:p}}function b_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,I,F,k,L){let B=!1;const C=h(S,k,F,I);r!==C&&(r=C,u(r.object)),B=f(S,k,F,L),B&&g(S,k,F,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(S,I,F,k),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function u(S){return n.bindVertexArray(S)}function l(S){return n.deleteVertexArray(S)}function h(S,I,F,k){const L=k.wireframe===!0;let B=i[I.id];B===void 0&&(B={},i[I.id]=B);const C=S.isInstancedMesh===!0?S.id:0;let U=B[C];U===void 0&&(U={},B[C]=U);let N=U[F.id];N===void 0&&(N={},U[F.id]=N);let V=N[L];return V===void 0&&(V=d(c()),N[L]=V),V}function d(S){const I=[],F=[],k=[];for(let L=0;L<e;L++)I[L]=0,F[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,I,F,k){const L=r.attributes,B=I.attributes;let C=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){const z=L[N];let it=B[N];if(it===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),z===void 0||z.attribute!==it||it&&z.data!==it.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function g(S,I,F,k){const L={},B=I.attributes;let C=0;const U=F.getAttributes();for(const N in U)if(U[N].location>=0){let z=B[N];z===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(z=S.instanceColor));const it={};it.attribute=z,z&&z.data&&(it.data=z.data),L[N]=it,C++}r.attributes=L,r.attributesNum=C,r.index=k}function _(){const S=r.newAttributes;for(let I=0,F=S.length;I<F;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const F=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;F[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),L[S]!==I&&(n.vertexAttribDivisor(S,I),L[S]=I)}function b(){const S=r.newAttributes,I=r.enabledAttributes;for(let F=0,k=I.length;F<k;F++)I[F]!==S[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function P(S,I,F,k,L,B,C){C===!0?n.vertexAttribIPointer(S,I,F,L,B):n.vertexAttribPointer(S,I,F,k,L,B)}function M(S,I,F,k){_();const L=k.attributes,B=F.getAttributes(),C=I.defaultAttributeValues;for(const U in B){const N=B[U];if(N.location>=0){let V=L[U];if(V===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){const z=V.normalized,it=V.itemSize,rt=t.get(V);if(rt===void 0)continue;const Lt=rt.buffer,Dt=rt.type,$t=rt.bytesPerElement,q=Dt===n.INT||Dt===n.UNSIGNED_INT||V.gpuType===nu;if(V.isInterleavedBufferAttribute){const J=V.data,St=J.stride,Kt=V.offset;if(J.isInstancedInterleavedBuffer){for(let Nt=0;Nt<N.locationSize;Nt++)p(N.location+Nt,J.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Nt=0;Nt<N.locationSize;Nt++)m(N.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Nt=0;Nt<N.locationSize;Nt++)P(N.location+Nt,it/N.locationSize,Dt,z,St*$t,(Kt+it/N.locationSize*Nt)*$t,q)}else{if(V.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,V.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let J=0;J<N.locationSize;J++)P(N.location+J,it/N.locationSize,Dt,z,it*$t,it/N.locationSize*J*$t,q)}}else if(C!==void 0){const z=C[U];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(N.location,z);break;case 3:n.vertexAttrib3fv(N.location,z);break;case 4:n.vertexAttrib4fv(N.location,z);break;default:n.vertexAttrib1fv(N.location,z)}}}}b()}function R(){v();for(const S in i){const I=i[S];for(const F in I){const k=I[F];for(const L in k){const B=k[L];for(const C in B)l(B[C].object),delete B[C];delete k[L]}}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const F in I){const k=I[F];for(const L in k){const B=k[L];for(const C in B)l(B[C].object),delete B[C];delete k[L]}}delete i[S.id]}function O(S){for(const I in i){const F=i[I];for(const k in F){const L=F[k];if(L[S.id]===void 0)continue;const B=L[S.id];for(const C in B)l(B[C].object),delete B[C];delete L[S.id]}}}function y(S){for(const I in i){const F=i[I],k=S.isInstancedMesh===!0?S.id:0,L=F[k];if(L!==void 0){for(const B in L){const C=L[B];for(const U in C)l(C[U].object),delete C[U];delete L[B]}delete F[k],Object.keys(F).length===0&&delete i[I]}}}function v(){x(),o=!0,r!==s&&(r=s,u(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function S_(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),e.update(u,i,l))}function a(c,u,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let d=0;for(let f=0;f<l;f++)d+=u[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function w_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==vi&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const y=O===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==ni&&O!==Ci&&!y&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(ve("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:M,maxSamples:R,samples:w}}function E_(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new es,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=l(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?l(null):u();else{const b=r?0:i,P=b*4;let M=p.clippingState||null;c.value=M,M=l(g,d,P,f);for(let R=0;R!==P;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,M=f;P!==_;++P,M+=4)o.copy(h[P]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}const js=4,T_=6,A_=20,C_=256,yr=new Sa,wd=new Jt;let cl=null,ul=0,dl=0,hl=!1;const R_=new $,us=new $;class Ed{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=R_}=r;cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,ul,dl),this._renderer.xr.enabled=hl,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:On,format:vi,colorSpace:ca,depthBuffer:!1},s=Td(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=P_(r)),this._blurMaterial=D_(r,t,e),this._ggxMaterial=L_(r,t,e)}return s}_compileMaterial(t){const e=new de(new dn,t);this._renderer.compile(e,yr)}_sceneToCubeUV(t,e,i,s,r){const c=new Yn(90,1,e,i),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(wd),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new de(new $n,new ui({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const b=t.background;b?b.isColor&&(m.color.copy(b),t.background=null,p=!0):(m.color.copy(wd),p=!0);for(let P=0;P<6;P++){const M=P%3;M===0?(c.up.set(0,u[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[P],r.y,r.z)):M===1?(c.up.set(0,0,u[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[P],r.z)):(c.up.set(0,u[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[P]));const R=this._cubeSize;Xs(s,M*R,P>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(_,c),h.render(t,c)}h.toneMapping=f,h.autoClear=d,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ms||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Xs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,yr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const c=o.uniforms,u=i/(this._lodMeshes.length-1),l=e/(this._lodMeshes.length-1),h=Math.sqrt(u*u-l*l),d=u*1.25,f=h*d,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-js?i-g+js:0),p=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=f,c.mipInt.value=g-e,Xs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,yr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,Xs(t,m,p,3*_,2*_),s.setRenderTarget(t),s.render(a,yr)}_blur(t,e,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){const o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;const u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;const l=this._sizeLods[s],h=3*l*(s>this._lodMax-js?s-this._lodMax+js:0),d=4*(this._cubeSize-l);Xs(e,h,d,3*l,2*l),o.setRenderTarget(e),o.render(c,yr)}}function P_(n){const t=[],e=[];let i=n;const s=n-js+1+T_;for(let r=0;r<s;r++){const o=Math.pow(2,i);t.push(o);const a=1/(o-2),c=-a,u=1+a,l=[c,c,u,c,u,u,c,c,u,u,c,u],h=6,d=6,f=3,g=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let p=0;p<h;p++){const b=p%3*2/3-1,P=p>2?0:-1,M=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];g.set(M,f*d*p);for(let R=0;R<d;R++){const w=l[R*2]*2-1,O=l[R*2+1]*2-1;p===0?us.set(1,O,w):p===1?us.set(-w,1,-O):p===2?us.set(-w,O,1):p===3?us.set(-1,O,-w):p===4?us.set(-w,-1,O):us.set(w,O,-1),us.toArray(_,(p*d+R)*f)}}const m=new dn;m.setAttribute("position",new Zn(g,f)),m.setAttribute("outputDirection",new Zn(_,f)),e.push(new de(m,null)),i>js&&i--}return{lodMeshes:e,sizeLods:t}}function Td(n,t,e){const i=new Dn(n,t,e);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function L_(n,t,e){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:C_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function D_(n,t,e){return new xn({name:"SphericalGaussianBlur",defines:{SAMPLES:A_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ad(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Cd(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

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
	`}class Lf extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new bf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Li});r.uniforms.tEquirect.value=e;const o=new de(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=_n),new Pm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}function I_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Fa||f===Oa)if(t.has(d)){const g=t.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Lf(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const f=d.mapping,g=f===Fa||f===Oa,_=f===Ms||f===nr;if(g||_){let m=e.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ed(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return g&&b&&b.height>0||_&&b&&c(b)?(i===null&&(i=new Ed(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",l),m.texture):null}}}return d}function a(d,f){return f===Fa?d.mapping=Ms:f===Oa&&(d.mapping=nr),d}function c(d){let f=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function U_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&tr("WebGLRenderer: "+i+" extension not supported."),s}}}function N_(n,t,e,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let P=0,M=b.length;P<M;P+=3){const R=b[P+0],w=b[P+1],O=b[P+2];d.push(R,w,w,O,O,R)}}else{const b=g.array;_=g.version;for(let P=0,M=b.length/3-1;P<M;P+=3){const R=P+0,w=P+1,O=P+2;d.push(R,w,w,O,O,R)}}const m=new(g.count>=65535?_f:vf)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function l(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function F_(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),e.update(d,i,f))}function l(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function O_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function k_(n,t,e){const i=new WeakMap,s=new Je;function r(o,a,c){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let v=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let P=0;f===!0&&(P=1),g===!0&&(P=2),_===!0&&(P=3);let M=a.attributes.position.count*P,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*R*4*h),O=new mf(w,M,R,h);O.type=Ci,O.needsUpdate=!0;const y=P*4;for(let x=0;x<h;x++){const S=m[x],I=p[x],F=b[x],k=M*R*4*x;for(let L=0;L<S.count;L++){const B=L*y;f===!0&&(s.fromBufferAttribute(S,L),w[k+B+0]=s.x,w[k+B+1]=s.y,w[k+B+2]=s.z,w[k+B+3]=0),g===!0&&(s.fromBufferAttribute(I,L),w[k+B+4]=s.x,w[k+B+5]=s.y,w[k+B+6]=s.z,w[k+B+7]=0),_===!0&&(s.fromBufferAttribute(F,L),w[k+B+8]=s.x,w[k+B+9]=s.y,w[k+B+10]=s.z,w[k+B+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:O,size:new ee(M,R)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function B_(n,t,e,i,s){let r=new WeakMap;function o(u){const l=s.render.frame,h=u.geometry,d=t.get(u,h);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function a(){r=new WeakMap}function c(u){const l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}const z_={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function H_(n,t,e,i,s,r){const o=new Dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const u=new dn;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));const l=new Ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new de(u,l),d=new Sa(-1,1,1,-1,0,1);let f=null,g=null,_=!1,m,p=null,b=[],P=!1;this.setSize=function(M,R){o.setSize(M,R),a!==null&&a.setSize(M,R),c!==null&&c.setSize(M,R);for(let w=0;w<b.length;w++){const O=b[w];O.setSize&&O.setSize(M,R)}},this.setEffects=function(M){b=M,P=b.length>0&&b[0].isRenderPass===!0;const R=o.width,w=o.height;b.length>0&&a===null&&(a=new Dn(R,w,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(R,w,{type:On,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<b.length;O++){const y=b[O];y.setSize&&y.setSize(R,w)}},this.begin=function(M,R){if(_||M.toneMapping===Di&&b.length===0)return!1;if(p=R,R!==null){const w=R.width,O=R.height;(o.width!==w||o.height!==O)&&this.setSize(w,O)}return P===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return P},this.end=function(M,R){M.toneMapping=m,_=!0;let w=o,O=a;for(let y=0;y<b.length;y++){const v=b[y];v.enabled!==!1&&(v.render(M,O,w,R),v.needsSwap!==!1&&(w=O,O=O===a?c:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,l.defines={},De.getTransfer(f)===$e&&(l.defines.SRGB_TRANSFER="");const y=z_[g];y&&(l.defines[y]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(p),M.render(h,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),l.dispose()}}const Df=new Ln,Dc=new Kr(1,1),If=new mf,Uf=new Q0,Nf=new bf,Rd=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Id=new Float32Array(4);function cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ea(n,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function G_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function W_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function $_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function X_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;Id.set(i),n.uniformMatrix2fv(this.addr,!1,Id),bn(e,i)}}function q_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),bn(e,i)}}function Y_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;Ld.set(i),n.uniformMatrix4fv(this.addr,!1,Ld),bn(e,i)}}function K_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Z_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function J_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function j_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function Q_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function e1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function n1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function i1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Dc.compareFunction=e.isReversedDepthBuffer()?cu:lu,r=Dc):r=Df,e.setTexture2D(t||r,s)}function s1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uf,s)}function r1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nf,s)}function o1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||If,s)}function a1(n){switch(n){case 5126:return G_;case 35664:return V_;case 35665:return W_;case 35666:return $_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return K_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}function l1(n,t){n.uniform1fv(this.addr,t)}function c1(n,t){const e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function u1(n,t){const e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function d1(n,t){const e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function h1(n,t){const e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f1(n,t){const e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function p1(n,t){const e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m1(n,t){n.uniform1iv(this.addr,t)}function g1(n,t){n.uniform2iv(this.addr,t)}function v1(n,t){n.uniform3iv(this.addr,t)}function _1(n,t){n.uniform4iv(this.addr,t)}function x1(n,t){n.uniform1uiv(this.addr,t)}function y1(n,t){n.uniform2uiv(this.addr,t)}function M1(n,t){n.uniform3uiv(this.addr,t)}function b1(n,t){n.uniform4uiv(this.addr,t)}function S1(n,t,e){const i=this.cache,s=t.length,r=Ea(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dc:o=Df;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function w1(n,t,e){const i=this.cache,s=t.length,r=Ea(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function E1(n,t,e){const i=this.cache,s=t.length,r=Ea(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nf,r[o])}function T1(n,t,e){const i=this.cache,s=t.length,r=Ea(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function A1(n){switch(n){case 5126:return l1;case 35664:return c1;case 35665:return u1;case 35666:return d1;case 35674:return h1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return x1;case 36294:return y1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}class C1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=a1(e.type)}}class R1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}}class P1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function L1(n,t,e){const i=n.name,s=i.length;for(fl.lastIndex=0;;){const r=fl.exec(i),o=fl.lastIndex;let a=r[1];const c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){Ud(e,u===void 0?new C1(a,n,t):new R1(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new P1(a),Ud(e,h)),e=h}}}class Qo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);L1(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Nd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const D1=37297;let I1=0;function U1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Fd=new Me;function N1(n){De._getMatrix(Fd,De.workingColorSpace,n);const t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Od(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+U1(n.getShaderSource(t),a)}else return r}function F1(n,t){const e=N1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const O1={[Zc]:"Linear",[Jc]:"Reinhard",[jc]:"Cineon",[_a]:"ACESFilmic",[tu]:"AgX",[eu]:"Neutral",[Qc]:"Custom"};function k1(n,t){const e=O1[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const No=new $;function B1(){De.getLuminanceCoefficients(No);const n=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function H1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ir(n){return n!==""}function kd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(V1,$1)}const W1=new Map;function $1(n,t){let e=Te[t];if(e===void 0){const i=W1.get(t);if(i!==void 0)e=Te[i],ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ic(e)}const X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(n){return n.replace(X1,q1)}function q1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Y1={[Fr]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function K1(n){return Y1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z1={[Ms]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"};function J1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Z1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const j1={[nr]:"ENVMAP_MODE_REFRACTION"};function Q1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":j1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tx={[sf]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[v0]:"ENVMAP_BLENDING_ADD"};function ex(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tx[n.combine]||"ENVMAP_BLENDING_NONE"}function nx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ix(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=K1(e),u=J1(e),l=Q1(e),h=ex(e),d=nx(e),f=z1(e),g=H1(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Te.tonemapping_pars_fragment:"",e.toneMapping!==Di?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),o=Ic(o),o=kd(o,e),o=Bd(o,e),a=Ic(a),a=kd(a,e),a=Bd(a,e),o=zd(o),a=zd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const P=b+m+o,M=b+p+a,R=Nd(s,s.VERTEX_SHADER,P),w=Nd(s,s.FRAGMENT_SHADER,M);s.attachShader(_,R),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function O(S){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(R)||"",k=s.getShaderInfoLog(w)||"",L=I.trim(),B=F.trim(),C=k.trim();let U=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,w);else{const V=Od(s,R,"vertex"),z=Od(s,w,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+V+`
`+z)}else L!==""?ve("WebGLProgram: Program Info Log:",L):(B===""||C==="")&&(N=!1);N&&(S.diagnostics={runnable:U,programLog:L,vertexShader:{log:B,prefix:m},fragmentShader:{log:C,prefix:p}})}s.deleteShader(R),s.deleteShader(w),y=new Qo(s,_),v=G1(s,_)}let y;this.getUniforms=function(){return y===void 0&&O(this),y};let v;this.getAttributes=function(){return v===void 0&&O(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,D1)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let sx=0;class rx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ox(t),e.set(t,i)),i}}class ox{constructor(t){this.id=sx++,this.code=t,this.usedTimes=0}}function ax(n){return n===bs||n===aa||n===la}function lx(n,t,e,i,s,r){const o=new hu,a=new rx,c=new Set,u=[],l=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,v,x,S,I,F){const k=S.fog,L=I.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,C=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||B,C),N=U&&U.mapping===xa?U.image.height:null,V=f[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&ve("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=z!==void 0?z.length:0;let rt=0;L.morphAttributes.position!==void 0&&(rt=1),L.morphAttributes.normal!==void 0&&(rt=2),L.morphAttributes.color!==void 0&&(rt=3);let Lt,Dt,$t,q;if(V){const He=Kn[V];Lt=He.vertexShader,Dt=He.fragmentShader}else{Lt=y.vertexShader,Dt=y.fragmentShader;const He=a.getVertexShaderStage(y),Pe=a.getFragmentShaderStage(y);a.update(y,He,Pe),$t=He.id,q=Pe.id}const J=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Kt=I.isInstancedMesh===!0,Nt=I.isBatchedMesh===!0,_e=!!y.map,ze=!!y.matcap,fe=!!U,he=!!y.aoMap,Fe=!!y.lightMap,xe=!!y.bumpMap&&y.wireframe===!1,Ge=!!y.normalMap,rn=!!y.displacementMap,Ve=!!y.emissiveMap,Be=!!y.metalnessMap,Ke=!!y.roughnessMap,Q=y.anisotropy>0,sn=y.clearcoat>0,pe=y.dispersion>0,G=y.retroreflectivity>0,A=y.iridescence>0,tt=y.sheen>0,ct=y.transmission>0,dt=Q&&!!y.anisotropyMap,It=sn&&!!y.clearcoatMap,Ft=sn&&!!y.clearcoatNormalMap,ft=sn&&!!y.clearcoatRoughnessMap,mt=A&&!!y.iridescenceMap,Et=A&&!!y.iridescenceThicknessMap,Yt=tt&&!!y.sheenColorMap,kt=tt&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,Zt=!!y.specularColorMap,ue=!!y.specularIntensityMap,ye=ct&&!!y.transmissionMap,Z=ct&&!!y.thicknessMap,Bt=!!y.gradientMap,pt=!!y.alphaMap,zt=y.alphaTest>0,Gt=!!y.alphaHash,bt=!!y.extensions;let oe=Di;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(oe=n.toneMapping);const Xt={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Lt,fragmentShader:Dt,defines:y.defines,customVertexShaderID:$t,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&I._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&I.instanceColor!==null,instancingMorph:Kt&&I.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:_e,matcap:ze,envMap:fe,envMapMode:fe&&U.mapping,envMapCubeUVHeight:N,aoMap:he,lightMap:Fe,bumpMap:xe,normalMap:Ge,displacementMap:rn,emissiveMap:Ve,normalMapObjectSpace:Ge&&y.normalMapType===y0,normalMapTangentSpace:Ge&&y.normalMapType===Rc,packedNormalMap:Ge&&y.normalMapType===Rc&&ax(y.normalMap.format),metalnessMap:Be,roughnessMap:Ke,anisotropy:Q,anisotropyMap:dt,clearcoat:sn,clearcoatMap:It,clearcoatNormalMap:Ft,clearcoatRoughnessMap:ft,dispersion:pe,retroreflection:G,iridescence:A,iridescenceMap:mt,iridescenceThicknessMap:Et,sheen:tt,sheenColorMap:Yt,sheenRoughnessMap:kt,specularMap:Ct,specularColorMap:Zt,specularIntensityMap:ue,transmission:ct,transmissionMap:ye,thicknessMap:Z,gradientMap:Bt,opaque:y.transparent===!1&&y.blending===Or&&y.alphaToCoverage===!1,alphaMap:pt,alphaTest:zt,alphaHash:Gt,combine:y.combine,mapUv:_e&&g(y.map.channel),aoMapUv:he&&g(y.aoMap.channel),lightMapUv:Fe&&g(y.lightMap.channel),bumpMapUv:xe&&g(y.bumpMap.channel),normalMapUv:Ge&&g(y.normalMap.channel),displacementMapUv:rn&&g(y.displacementMap.channel),emissiveMapUv:Ve&&g(y.emissiveMap.channel),metalnessMapUv:Be&&g(y.metalnessMap.channel),roughnessMapUv:Ke&&g(y.roughnessMap.channel),anisotropyMapUv:dt&&g(y.anisotropyMap.channel),clearcoatMapUv:It&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:kt&&g(y.sheenRoughnessMap.channel),specularMapUv:Ct&&g(y.specularMap.channel),specularColorMapUv:Zt&&g(y.specularColorMap.channel),specularIntensityMapUv:ue&&g(y.specularIntensityMap.channel),transmissionMapUv:ye&&g(y.transmissionMap.channel),thicknessMapUv:Z&&g(y.thicknessMap.channel),alphaMapUv:pt&&g(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ge||Q),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(_e||pt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:rt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:_e&&y.map.isVideoTexture===!0&&De.getTransfer(y.map.colorSpace)===$e,decodeVideoTextureEmissive:Ve&&y.emissiveMap.isVideoTexture===!0&&De.getTransfer(y.emissiveMap.colorSpace)===$e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Jn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:bt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&y.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function m(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const x in y.defines)v.push(x),v.push(y.defines[x]);return y.isRawShaderMaterial===!1&&(p(v,y),b(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function p(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function P(y){const v=f[y.type];let x;if(v){const S=Kn[v];x=Ss.clone(S.uniforms)}else x=y.uniforms;return x}function M(y,v){let x=l.get(v);return x!==void 0?++x.usedTimes:(x=new ix(n,v,y,s),u.push(x),l.set(v,x)),x}function R(y){if(--y.usedTimes===0){const v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),l.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function O(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:P,acquireProgram:M,releaseProgram:R,releaseShaderCache:w,programs:u,dispose:O}}function cx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,p){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=o(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=p),t++,b}function c(d,f,g,_,m,p,b){b.reversedDepth===!0&&(m=-m);const P=a(d,f,g,_,m,p);g.transmission>0?i.push(P):g.transparent===!0?s.push(P):e.push(P)}function u(d,f,g,_,m,p){const b=a(d,f,g,_,m,p);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function l(d,f){e.length>1&&e.sort(d||ux),i.length>1&&i.sort(f||Gd),s.length>1&&s.sort(f||Gd)}function h(){for(let d=t,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:h,sort:l}}function dx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Vd,n.set(i,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function hx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Jt};break;case"SpotLight":e={position:new $,direction:new $,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function fx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let px=0;function mx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gx(n){const t=new hx,e=fx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new $);const s=new $,r=new tn,o=new tn;function a(u){let l=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,P=0,M=0,R=0,w=0,O=0,y=0,v=0,x=0;u.sort(mx);for(let I=0,F=u.length;I<F;I++){const k=u[I],L=k.color,B=k.intensity,C=k.distance;let U=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===bs?U=k.shadow.map.texture:U=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)l+=L.r*B,h+=L.g*B,d+=L.b*B;else if(k.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(k.sh.coefficients[N],B);x++}else if(k.isSunLight){const N=t.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const V=k.shadow,z=e.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=U;const it=V.getViewportCount();for(let rt=0;rt<it;rt++)i.sunShadowMatrix[_+rt]=V.getMatrix(rt),i.sunShadowCascade[_+rt]=V._cascadeData[rt];_+=it,g++}i.sun[f]=N,f++}else if(k.isDirectionalLight){const N=t.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const V=k.shadow,z=e.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=k.shadow.matrix,R++}i.directional[m]=N,m++}else if(k.isSpotLight){const N=t.get(k);N.position.setFromMatrixPosition(k.matrixWorld),N.color.copy(L).multiplyScalar(B),N.distance=C,N.coneCos=Math.cos(k.angle),N.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),N.decay=k.decay,i.spot[b]=N;const V=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,V.updateMatrices(k),k.castShadow&&v++),i.spotLightMatrix[b]=V.matrix,k.castShadow){const z=e.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[b]=z,i.spotShadowMap[b]=U,O++}b++}else if(k.isRectAreaLight){const N=t.get(k);N.color.copy(L).multiplyScalar(B),N.halfWidth.set(k.width*.5,0,0),N.halfHeight.set(0,k.height*.5,0),i.rectArea[P]=N,P++}else if(k.isPointLight){const N=t.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),N.distance=k.distance,N.decay=k.decay,k.castShadow){const V=k.shadow,z=e.get(k);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=k.shadow.matrix,w++}i.point[p]=N,p++}else if(k.isHemisphereLight){const N=t.get(k);N.skyColor.copy(k.color).multiplyScalar(B),N.groundColor.copy(k.groundColor).multiplyScalar(B),i.hemi[M]=N,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=d;const S=i.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==p||S.spotLength!==b||S.rectAreaLength!==P||S.hemiLength!==M||S.numSunShadows!==g||S.numDirectionalShadows!==R||S.numPointShadows!==w||S.numSpotShadows!==O||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=P,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=O,i.spotShadowMap.length=O,i.spotLightMatrix.length=O+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=x,S.sunLength=f,S.directionalLength=m,S.pointLength=p,S.spotLength=b,S.rectAreaLength=P,S.hemiLength=M,S.numSunShadows=g,S.numDirectionalShadows=R,S.numPointShadows=w,S.numSpotShadows=O,S.numSpotMaps=y,S.numLightProbes=x,i.version=px++)}function c(u,l){let h=0,d=0,f=0,g=0,_=0,m=0;const p=l.matrixWorldInverse;for(let b=0,P=u.length;b<P;b++){const M=u[b];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(M.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:i}}function Wd(n){const t=new gx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function u(){t.setup(e)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:u,setupLightsView:l,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function vx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Wd(n),t.set(s,[a])):r>=o.length?(a=new Wd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`,yx=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Mx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],$d=new tn,Mr=new $,pl=new $;function bx(n,t,e){let i=new fu;const s=new ee,r=new ee,o=new Je,a=new Sm,c=new wm,u={},l=e.maxTextureSize,h={[ys]:Jn,[Jn]:ys,[li]:li},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:_x,fragmentShader:xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new dn;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new de(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let p=this.type;this.render=function(w,O,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Jp&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);const v=n.getRenderTarget(),x=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Li),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==this.type;F&&O.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(L=>L.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,L=w.length;k<L;k++){const B=w[k],C=B.shadow;if(C===void 0){ve("WebGLShadowMap:",B,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const U=C.getFrameExtents();s.multiply(U),r.copy(C.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/U.x),s.x=r.x*U.x,C.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/U.y),s.y=r.y*U.y,C.mapSize.y=r.y));const N=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=N,C.map===null||F===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Dr){if(B.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Dn(s.x,s.y,{format:bs,type:On,minFilter:_n,magFilter:_n,generateMipmaps:!1}),C.map.texture.name=B.name+".shadowMap",C.map.depthTexture=new Kr(s.x,s.y,Ci),C.map.depthTexture.name=B.name+".shadowMapDepth",C.map.depthTexture.format=$i,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Pn,C.map.depthTexture.magFilter=Pn}else B.isPointLight?(C.map=new Lf(s.x),C.map.depthTexture=new _m(s.x,Ii)):(C.map=new Dn(s.x,s.y),C.map.depthTexture=new Kr(s.x,s.y,Ii)),C.map.depthTexture.name=B.name+".shadowMap",C.map.depthTexture.format=$i,this.type===Fr?(C.map.depthTexture.compareFunction=N?cu:lu,C.map.depthTexture.minFilter=_n,C.map.depthTexture.magFilter=_n):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Pn,C.map.depthTexture.magFilter=Pn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const V=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();B.isPointLight!==!0&&C.updateMatrices(B,y);for(let z=0;z<V;z++){const it=C.getCamera(z);if(B.isPointLight){const rt=C.camera,Lt=C.matrix,Dt=B.distance||rt.far;Dt!==rt.far&&(rt.far=Dt,rt.updateProjectionMatrix()),Mr.setFromMatrixPosition(B.matrixWorld),rt.position.copy(Mr),pl.copy(rt.position),pl.add(yx[z]),rt.up.copy(Mx[z]),rt.lookAt(pl),rt.updateMatrixWorld(),Lt.makeTranslation(-Mr.x,-Mr.y,-Mr.z),$d.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),C._frustum.setFromProjectionMatrix($d,rt.coordinateSystem,rt.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,z),n.clear();else{z===0&&(n.setRenderTarget(C.map),n.clear());const rt=C.getViewport(z);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),I.viewport(o)}i=C.getFrustum(z),M(O,y,it,B,this.type)}C.isPointLightShadow!==!0&&this.type===Dr&&b(C,y),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,x,S)};function b(w,O){const y=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(s.x,s.y,{format:bs,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(O,null,y,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(O,null,y,f,_,null)}function P(w,O,y,v){let x=null;const S=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)x=S;else if(x=y.isPointLight===!0?c:a,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const I=x.uuid,F=O.uuid;let k=u[I];k===void 0&&(k={},u[I]=k);let L=k[F];L===void 0&&(L=x.clone(),k[F]=L,O.addEventListener("dispose",R)),x=L}if(x.visible=O.visible,x.wireframe=O.wireframe,v===Dr?x.side=O.shadowSide!==null?O.shadowSide:O.side:x.side=O.shadowSide!==null?O.shadowSide:h[O.side],x.alphaMap=O.alphaMap,x.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,x.map=O.map,x.clipShadows=O.clipShadows,x.clippingPlanes=O.clippingPlanes,x.clipIntersection=O.clipIntersection,x.displacementMap=O.displacementMap,x.displacementScale=O.displacementScale,x.displacementBias=O.displacementBias,x.wireframeLinewidth=O.wireframeLinewidth,x.linewidth=O.linewidth,y.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=n.properties.get(x);I.light=y}return x}function M(w,O,y,v,x){if(w.visible===!1)return;if(w.layers.test(O.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Dr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const F=t.update(w),k=w.material;if(Array.isArray(k)){const L=F.groups;for(let B=0,C=L.length;B<C;B++){const U=L[B],N=k[U.materialIndex];if(N&&N.visible){const V=P(w,N,v,x);w.onBeforeShadow(n,w,O,y,F,V,U),n.renderBufferDirect(y,null,F,V,w,U),w.onAfterShadow(n,w,O,y,F,V,U)}}}else if(k.visible){const L=P(w,k,v,x);w.onBeforeShadow(n,w,O,y,F,L,null),n.renderBufferDirect(y,null,F,L,w,null),w.onAfterShadow(n,w,O,y,F,L,null)}}const I=w.children;for(let F=0,k=I.length;F<k;F++)M(I[F],O,y,v,x)}function R(w){w.target.removeEventListener("dispose",R);for(const y in u){const v=u[y],x=w.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}function Sx(n,t){function e(){let Z=!1;const Bt=new Je;let pt=null;const zt=new Je(0,0,0,0);return{setMask:function(Gt){pt!==Gt&&!Z&&(n.colorMask(Gt,Gt,Gt,Gt),pt=Gt)},setLocked:function(Gt){Z=Gt},setClear:function(Gt,bt,oe,Xt,He){He===!0&&(Gt*=Xt,bt*=Xt,oe*=Xt),Bt.set(Gt,bt,oe,Xt),zt.equals(Bt)===!1&&(n.clearColor(Gt,bt,oe,Xt),zt.copy(Bt))},reset:function(){Z=!1,pt=null,zt.set(-1,0,0,0)}}}function i(){let Z=!1,Bt=!1,pt=null,zt=null,Gt=null;return{setReversed:function(bt){if(Bt!==bt){const oe=t.get("EXT_clip_control");bt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Bt=bt;const Xt=Gt;Gt=null,this.setClear(Xt)}},getReversed:function(){return Bt},setTest:function(bt){bt?J(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(bt){pt!==bt&&!Z&&(n.depthMask(bt),pt=bt)},setFunc:function(bt){if(Bt&&(bt=L0[bt]),zt!==bt){switch(bt){case $l:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Yl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}zt=bt}},setLocked:function(bt){Z=bt},setClear:function(bt){Gt!==bt&&(Gt=bt,Bt&&(bt=1-bt),n.clearDepth(bt))},reset:function(){Z=!1,pt=null,zt=null,Gt=null,Bt=!1}}}function s(){let Z=!1,Bt=null,pt=null,zt=null,Gt=null,bt=null,oe=null,Xt=null,He=null;return{setTest:function(Pe){Z||(Pe?J(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Pe){Bt!==Pe&&!Z&&(n.stencilMask(Pe),Bt=Pe)},setFunc:function(Pe,hn,En){(pt!==Pe||zt!==hn||Gt!==En)&&(n.stencilFunc(Pe,hn,En),pt=Pe,zt=hn,Gt=En)},setOp:function(Pe,hn,En){(bt!==Pe||oe!==hn||Xt!==En)&&(n.stencilOp(Pe,hn,En),bt=Pe,oe=hn,Xt=En)},setLocked:function(Pe){Z=Pe},setClear:function(Pe){He!==Pe&&(n.clearStencil(Pe),He=Pe)},reset:function(){Z=!1,Bt=null,pt=null,zt=null,Gt=null,bt=null,oe=null,Xt=null,He=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,u=new WeakMap;let l={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,P=null,M=null,R=null,w=null,O=null,y=new Jt(0,0,0),v=0,x=!1,S=null,I=null,F=null,k=null,L=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,U=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=U>=2);let V=null,z={};const it=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),Lt=new Je().fromArray(it),Dt=new Je().fromArray(rt);function $t(Z,Bt,pt,zt){const Gt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(Z,bt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<pt;oe++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Bt,0,n.RGBA,1,1,zt,0,n.RGBA,n.UNSIGNED_BYTE,Gt):n.texImage2D(Bt+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Gt);return bt}const q={};q[n.TEXTURE_2D]=$t(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=$t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=$t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=$t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Wr),xe(!1),Ge(Wu),J(n.CULL_FACE),he(Li);function J(Z){l[Z]!==!0&&(n.enable(Z),l[Z]=!0)}function St(Z){l[Z]!==!1&&(n.disable(Z),l[Z]=!1)}function Kt(Z,Bt){return d[Z]!==Bt?(n.bindFramebuffer(Z,Bt),d[Z]=Bt,Z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Bt),Z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Nt(Z,Bt){let pt=g,zt=!1;if(Z){pt=f.get(Bt),pt===void 0&&(pt=[],f.set(Bt,pt));const Gt=Z.textures;if(pt.length!==Gt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,oe=Gt.length;bt<oe;bt++)pt[bt]=n.COLOR_ATTACHMENT0+bt;pt.length=Gt.length,zt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,zt=!0);zt&&n.drawBuffers(pt)}function _e(Z){return _!==Z?(n.useProgram(Z),_=Z,!0):!1}const ze={[Zs]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[t0]:n.FUNC_REVERSE_SUBTRACT};ze[e0]=n.MIN,ze[n0]=n.MAX;const fe={[i0]:n.ZERO,[s0]:n.ONE,[r0]:n.SRC_COLOR,[ef]:n.SRC_ALPHA,[d0]:n.SRC_ALPHA_SATURATE,[c0]:n.DST_COLOR,[a0]:n.DST_ALPHA,[o0]:n.ONE_MINUS_SRC_COLOR,[nf]:n.ONE_MINUS_SRC_ALPHA,[u0]:n.ONE_MINUS_DST_COLOR,[l0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[f0]:n.ONE_MINUS_CONSTANT_COLOR,[p0]:n.CONSTANT_ALPHA,[m0]:n.ONE_MINUS_CONSTANT_ALPHA};function he(Z,Bt,pt,zt,Gt,bt,oe,Xt,He,Pe){if(Z===Li){m===!0&&(St(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),Z!==jp){if(Z!==p||Pe!==x){if((b!==Zs||R!==Zs)&&(n.blendEquation(n.FUNC_ADD),b=Zs,R=Zs),Pe)switch(Z){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $u:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",Z);break}P=null,M=null,w=null,O=null,y.set(0,0,0),v=0,p=Z,x=Pe}return}Gt=Gt||Bt,bt=bt||pt,oe=oe||zt,(Bt!==b||Gt!==R)&&(n.blendEquationSeparate(ze[Bt],ze[Gt]),b=Bt,R=Gt),(pt!==P||zt!==M||bt!==w||oe!==O)&&(n.blendFuncSeparate(fe[pt],fe[zt],fe[bt],fe[oe]),P=pt,M=zt,w=bt,O=oe),(Xt.equals(y)===!1||He!==v)&&(n.blendColor(Xt.r,Xt.g,Xt.b,He),y.copy(Xt),v=He),p=Z,x=!1}function Fe(Z,Bt){Z.side===li?St(n.CULL_FACE):J(n.CULL_FACE);let pt=Z.side===Jn;Bt&&(pt=!pt),xe(pt),Z.blending===Or&&Z.transparent===!1?he(Li):he(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);const zt=Z.stencilWrite;a.setTest(zt),zt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ve(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(Z){S!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),S=Z)}function Ge(Z){Z!==Kp?(J(n.CULL_FACE),Z!==I&&(Z===Wu?n.cullFace(n.BACK):Z===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),I=Z}function rn(Z){Z!==F&&(C&&n.lineWidth(Z),F=Z)}function Ve(Z,Bt,pt){Z?(J(n.POLYGON_OFFSET_FILL),(k!==Bt||L!==pt)&&(k=Bt,L=pt,o.getReversed()&&(Bt=-Bt),n.polygonOffset(Bt,pt))):St(n.POLYGON_OFFSET_FILL)}function Be(Z){Z?J(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Ke(Z){Z===void 0&&(Z=n.TEXTURE0+B-1),V!==Z&&(n.activeTexture(Z),V=Z)}function Q(Z,Bt,pt){pt===void 0&&(V===null?pt=n.TEXTURE0+B-1:pt=V);let zt=z[pt];zt===void 0&&(zt={type:void 0,texture:void 0},z[pt]=zt),(zt.type!==Z||zt.texture!==Bt)&&(V!==pt&&(n.activeTexture(pt),V=pt),n.bindTexture(Z,Bt||q[Z]),zt.type=Z,zt.texture=Bt)}function sn(){const Z=z[V];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function A(){try{n.texSubImage2D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function tt(){try{n.texSubImage3D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function It(){try{n.texStorage2D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function Ft(){try{n.texStorage3D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function ft(){try{n.texImage2D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function mt(){try{n.texImage3D(...arguments)}catch(Z){Oe("WebGLState:",Z)}}function Et(Z){return h[Z]!==void 0?h[Z]:n.getParameter(Z)}function Yt(Z,Bt){h[Z]!==Bt&&(n.pixelStorei(Z,Bt),h[Z]=Bt)}function kt(Z){Lt.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),Lt.copy(Z))}function Ct(Z){Dt.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),Dt.copy(Z))}function Zt(Z,Bt){let pt=u.get(Bt);pt===void 0&&(pt=new WeakMap,u.set(Bt,pt));let zt=pt.get(Z);zt===void 0&&(zt=n.getUniformBlockIndex(Bt,Z.name),pt.set(Z,zt))}function ue(Z,Bt){const zt=u.get(Bt).get(Z);c.get(Bt)!==zt&&(n.uniformBlockBinding(Bt,zt,Z.__bindingPointIndex),c.set(Bt,zt))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},V=null,z={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,b=null,P=null,M=null,R=null,w=null,O=null,y=new Jt(0,0,0),v=0,x=!1,S=null,I=null,F=null,k=null,L=null,Lt.set(0,0,n.canvas.width,n.canvas.height),Dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:St,bindFramebuffer:Kt,drawBuffers:Nt,useProgram:_e,setBlending:he,setMaterial:Fe,setFlipSided:xe,setCullFace:Ge,setLineWidth:rn,setPolygonOffset:Ve,setScissorTest:Be,activeTexture:Ke,bindTexture:Q,unbindTexture:sn,compressedTexImage2D:pe,compressedTexImage3D:G,texImage2D:ft,texImage3D:mt,pixelStorei:Yt,getParameter:Et,updateUBOMapping:Zt,uniformBlockBinding:ue,texStorage2D:It,texStorage3D:Ft,texSubImage2D:A,texSubImage3D:tt,compressedTexSubImage2D:ct,compressedTexSubImage3D:dt,scissor:kt,viewport:Ct,reset:ye}}function wx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ee,l=new WeakMap,h=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(G,A){return g?new OffscreenCanvas(G,A):da("canvas")}function m(G,A,tt){let ct=1;const dt=pe(G);if((dt.width>tt||dt.height>tt)&&(ct=tt/Math.max(dt.width,dt.height)),ct<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const It=Math.floor(ct*dt.width),Ft=Math.floor(ct*dt.height);d===void 0&&(d=_(It,Ft));const ft=A?_(It,Ft):d;return ft.width=It,ft.height=Ft,ft.getContext("2d").drawImage(G,0,0,It,Ft),ve("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+It+"x"+Ft+")."),ft}else return"data"in G&&ve("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),G;return G}function p(G){return G.generateMipmaps}function b(G){n.generateMipmap(G)}function P(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,A,tt,ct,dt,It=!1){if(G!==null){if(n[G]!==void 0)return n[G];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ft;ct&&(Ft=t.get("EXT_texture_norm16"),Ft||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=A;if(A===n.RED&&(tt===n.FLOAT&&(ft=n.R32F),tt===n.HALF_FLOAT&&(ft=n.R16F),tt===n.UNSIGNED_BYTE&&(ft=n.R8),tt===n.UNSIGNED_SHORT&&Ft&&(ft=Ft.R16_EXT),tt===n.SHORT&&Ft&&(ft=Ft.R16_SNORM_EXT)),A===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.R8UI),tt===n.UNSIGNED_SHORT&&(ft=n.R16UI),tt===n.UNSIGNED_INT&&(ft=n.R32UI),tt===n.BYTE&&(ft=n.R8I),tt===n.SHORT&&(ft=n.R16I),tt===n.INT&&(ft=n.R32I)),A===n.RG&&(tt===n.FLOAT&&(ft=n.RG32F),tt===n.HALF_FLOAT&&(ft=n.RG16F),tt===n.UNSIGNED_BYTE&&(ft=n.RG8),tt===n.UNSIGNED_SHORT&&Ft&&(ft=Ft.RG16_EXT),tt===n.SHORT&&Ft&&(ft=Ft.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.RG8UI),tt===n.UNSIGNED_SHORT&&(ft=n.RG16UI),tt===n.UNSIGNED_INT&&(ft=n.RG32UI),tt===n.BYTE&&(ft=n.RG8I),tt===n.SHORT&&(ft=n.RG16I),tt===n.INT&&(ft=n.RG32I)),A===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),tt===n.UNSIGNED_INT&&(ft=n.RGB32UI),tt===n.BYTE&&(ft=n.RGB8I),tt===n.SHORT&&(ft=n.RGB16I),tt===n.INT&&(ft=n.RGB32I)),A===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),tt===n.UNSIGNED_INT&&(ft=n.RGBA32UI),tt===n.BYTE&&(ft=n.RGBA8I),tt===n.SHORT&&(ft=n.RGBA16I),tt===n.INT&&(ft=n.RGBA32I)),A===n.RGB&&(tt===n.UNSIGNED_SHORT&&Ft&&(ft=Ft.RGB16_EXT),tt===n.SHORT&&Ft&&(ft=Ft.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),A===n.RGBA){const mt=It?ua:De.getTransfer(dt);tt===n.FLOAT&&(ft=n.RGBA32F),tt===n.HALF_FLOAT&&(ft=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(ft=mt===$e?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Ft&&(ft=Ft.RGBA16_EXT),tt===n.SHORT&&Ft&&(ft=Ft.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function R(G,A){let tt;return G?A===null||A===Ii||A===Xr?tt=n.DEPTH24_STENCIL8:A===Ci?tt=n.DEPTH32F_STENCIL8:A===$r&&(tt=n.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ii||A===Xr?tt=n.DEPTH_COMPONENT24:A===Ci?tt=n.DEPTH_COMPONENT32F:A===$r&&(tt=n.DEPTH_COMPONENT16),tt}function w(G,A){return p(G)===!0||G.isFramebufferTexture&&G.minFilter!==Pn&&G.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function O(G){const A=G.target;A.removeEventListener("dispose",O),v(A),A.isVideoTexture&&l.delete(A),A.isHTMLTexture&&h.delete(A)}function y(G){const A=G.target;A.removeEventListener("dispose",y),S(A)}function v(G){const A=i.get(G);if(A.__webglInit===void 0)return;const tt=G.source,ct=f.get(tt);if(ct){const dt=ct[A.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&x(G),Object.keys(ct).length===0&&f.delete(tt)}i.remove(G)}function x(G){const A=i.get(G);n.deleteTexture(A.__webglTexture);const tt=G.source,ct=f.get(tt);delete ct[A.__cacheKey],o.memory.textures--}function S(G){const A=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let dt=0;dt<A.__webglFramebuffer[ct].length;dt++)n.deleteFramebuffer(A.__webglFramebuffer[ct][dt]);else n.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)n.deleteFramebuffer(A.__webglFramebuffer[ct]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const tt=G.textures;for(let ct=0,dt=tt.length;ct<dt;ct++){const It=i.get(tt[ct]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(tt[ct])}i.remove(G)}let I=0;function F(){I=0}function k(){return I}function L(G){I=G}function B(){const G=I;return G>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,G}function C(G){const A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function U(G,A){const tt=i.get(G);if(G.isVideoTexture&&Q(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&tt.__version!==G.version){const ct=G.image;if(ct===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{St(tt,G,A);return}}else G.isExternalTexture&&(tt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+A)}function N(G,A){const tt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&tt.__version!==G.version){St(tt,G,A);return}else G.isExternalTexture&&(tt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+A)}function V(G,A){const tt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&tt.__version!==G.version){St(tt,G,A);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+A)}function z(G,A){const tt=i.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&tt.__version!==G.version){Kt(tt,G,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+A)}const it={[oa]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},rt={[Pn]:n.NEAREST,[_0]:n.NEAREST_MIPMAP_NEAREST,[co]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},Lt={[b0]:n.NEVER,[A0]:n.ALWAYS,[S0]:n.LESS,[lu]:n.LEQUAL,[w0]:n.EQUAL,[cu]:n.GEQUAL,[E0]:n.GREATER,[T0]:n.NOTEQUAL};function Dt(G,A){if(A.type===Ci&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===ka||A.magFilter===co||A.magFilter===gs||A.minFilter===_n||A.minFilter===ka||A.minFilter===co||A.minFilter===gs)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,it[A.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,it[A.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,it[A.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,rt[A.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,rt[A.minFilter]),A.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==co&&A.minFilter!==gs||A.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function $t(G,A){let tt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",O));const ct=A.source;let dt=f.get(ct);dt===void 0&&(dt={},f.set(ct,dt));const It=C(A);if(It!==G.__cacheKey){dt[It]===void 0&&(dt[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),dt[It].usedTimes++;const Ft=dt[G.__cacheKey];Ft!==void 0&&(dt[G.__cacheKey].usedTimes--,Ft.usedTimes===0&&x(A)),G.__cacheKey=It,G.__webglTexture=dt[It].texture}return tt}function q(G,A,tt){return Math.floor(Math.floor(G/tt)/A)}function J(G,A,tt,ct){const It=G.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,tt,ct,A.data);else{It.sort((Yt,kt)=>Yt.start-kt.start);let Ft=0;for(let Yt=1;Yt<It.length;Yt++){const kt=It[Ft],Ct=It[Yt],Zt=kt.start+kt.count,ue=q(Ct.start,A.width,4),ye=q(kt.start,A.width,4);Ct.start<=Zt+1&&ue===ye&&q(Ct.start+Ct.count-1,A.width,4)===ue?kt.count=Math.max(kt.count,Ct.start+Ct.count-kt.start):(++Ft,It[Ft]=Ct)}It.length=Ft+1;const ft=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Et=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Yt=0,kt=It.length;Yt<kt;Yt++){const Ct=It[Yt],Zt=Math.floor(Ct.start/4),ue=Math.ceil(Ct.count/4),ye=Zt%A.width,Z=Math.floor(Zt/A.width),Bt=ue,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(n.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(n.TEXTURE_2D,0,ye,Z,Bt,pt,tt,ct,A.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ft),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function St(G,A,tt){let ct=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ct=n.TEXTURE_3D);const dt=$t(G,A),It=A.source;e.bindTexture(ct,G.__webglTexture,n.TEXTURE0+tt);const Ft=i.get(It);if(It.version!==Ft.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const pt=De.getPrimaries(De.workingColorSpace),zt=A.colorSpace===ns?null:De.getPrimaries(A.colorSpace),Gt=A.colorSpace===ns||pt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let mt=m(A.image,!1,s.maxTextureSize);mt=sn(A,mt);const Et=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type);let kt=M(A.internalFormat,Et,Yt,A.normalized,A.colorSpace,A.isVideoTexture);Dt(ct,A);let Ct;const Zt=A.mipmaps,ue=A.isVideoTexture!==!0,ye=Ft.__version===void 0||dt===!0,Z=It.dataReady,Bt=w(A,mt);if(A.isDepthTexture)kt=R(A.format===vs,A.type),ye&&(ue?e.texStorage2D(n.TEXTURE_2D,1,kt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,kt,mt.width,mt.height,0,Et,Yt,null));else if(A.isDataTexture)if(Zt.length>0){ue&&ye&&e.texStorage2D(n.TEXTURE_2D,Bt,kt,Zt[0].width,Zt[0].height);for(let pt=0,zt=Zt.length;pt<zt;pt++)Ct=Zt[pt],ue?Z&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Et,Yt,Ct.data):e.texImage2D(n.TEXTURE_2D,pt,kt,Ct.width,Ct.height,0,Et,Yt,Ct.data);A.generateMipmaps=!1}else ue?(ye&&e.texStorage2D(n.TEXTURE_2D,Bt,kt,mt.width,mt.height),Z&&J(A,mt,Et,Yt)):e.texImage2D(n.TEXTURE_2D,0,kt,mt.width,mt.height,0,Et,Yt,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,kt,Zt[0].width,Zt[0].height,mt.depth);for(let pt=0,zt=Zt.length;pt<zt;pt++)if(Ct=Zt[pt],A.format!==vi)if(Et!==null)if(ue){if(Z)if(A.layerUpdates.size>0){const Gt=Sd(Ct.width,Ct.height,A.format,A.type);for(const bt of A.layerUpdates){const oe=Ct.data.subarray(bt*Gt/Ct.data.BYTES_PER_ELEMENT,(bt+1)*Gt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,bt,Ct.width,Ct.height,1,Et,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,mt.depth,Et,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,kt,Ct.width,Ct.height,mt.depth,0,Ct.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,mt.depth,Et,Yt,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,kt,Ct.width,Ct.height,mt.depth,0,Et,Yt,Ct.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ue&&ye&&e.texStorage2D(n.TEXTURE_2D,Bt,kt,Zt[0].width,Zt[0].height);for(let pt=0,zt=Zt.length;pt<zt;pt++)Ct=Zt[pt],A.format!==vi?Et!==null?ue?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Et,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,kt,Ct.width,Ct.height,0,Ct.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Z&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Et,Yt,Ct.data):e.texImage2D(n.TEXTURE_2D,pt,kt,Ct.width,Ct.height,0,Et,Yt,Ct.data)}else if(A.isDataArrayTexture)if(ue){if(ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,kt,mt.width,mt.height,mt.depth),Z)if(A.layerUpdates.size>0){const pt=Sd(mt.width,mt.height,A.format,A.type);for(const zt of A.layerUpdates){const Gt=mt.data.subarray(zt*pt/mt.data.BYTES_PER_ELEMENT,(zt+1)*pt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,mt.width,mt.height,1,Et,Yt,Gt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,Yt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,mt.width,mt.height,mt.depth,0,Et,Yt,mt.data);else if(A.isData3DTexture)ue?(ye&&e.texStorage3D(n.TEXTURE_3D,Bt,kt,mt.width,mt.height,mt.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,Yt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,mt.width,mt.height,mt.depth,0,Et,Yt,mt.data);else if(A.isFramebufferTexture){if(ye)if(ue)e.texStorage2D(n.TEXTURE_2D,Bt,kt,mt.width,mt.height);else{let pt=mt.width,zt=mt.height;for(let Gt=0;Gt<Bt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,kt,pt,zt,0,Et,Yt,null),pt>>=1,zt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const pt=n.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),mt.parentNode!==pt){pt.appendChild(mt),h.add(A),pt.onpaint=zt=>{const Gt=zt.changedElements;for(const bt of h)Gt.includes(bt.image)&&(bt.needsUpdate=!0)},pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,mt);else{const Gt=n.RGBA,bt=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Gt,bt,oe,mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Zt.length>0){if(ue&&ye){const pt=pe(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Bt,kt,pt.width,pt.height)}for(let pt=0,zt=Zt.length;pt<zt;pt++)Ct=Zt[pt],ue?Z&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Et,Yt,Ct):e.texImage2D(n.TEXTURE_2D,pt,kt,Et,Yt,Ct);A.generateMipmaps=!1}else if(ue){if(ye){const pt=pe(mt);e.texStorage2D(n.TEXTURE_2D,Bt,kt,pt.width,pt.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Yt,mt)}else e.texImage2D(n.TEXTURE_2D,0,kt,Et,Yt,mt);p(A)&&b(ct),Ft.__version=It.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Kt(G,A,tt){if(A.image.length!==6)return;const ct=$t(G,A),dt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+tt);const It=i.get(dt);if(dt.version!==It.__version||ct===!0){e.activeTexture(n.TEXTURE0+tt);const Ft=De.getPrimaries(De.workingColorSpace),ft=A.colorSpace===ns?null:De.getPrimaries(A.colorSpace),mt=A.colorSpace===ns||Ft===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Et=A.isCompressedTexture||A.image[0].isCompressedTexture,Yt=A.image[0]&&A.image[0].isDataTexture,kt=[];for(let bt=0;bt<6;bt++)!Et&&!Yt?kt[bt]=m(A.image[bt],!0,s.maxCubemapSize):kt[bt]=Yt?A.image[bt].image:A.image[bt],kt[bt]=sn(A,kt[bt]);const Ct=kt[0],Zt=r.convert(A.format,A.colorSpace),ue=r.convert(A.type),ye=M(A.internalFormat,Zt,ue,A.normalized,A.colorSpace),Z=A.isVideoTexture!==!0,Bt=It.__version===void 0||ct===!0,pt=dt.dataReady;let zt=w(A,Ct);Dt(n.TEXTURE_CUBE_MAP,A);let Gt;if(Et){Z&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,ye,Ct.width,Ct.height);for(let bt=0;bt<6;bt++){Gt=kt[bt].mipmaps;for(let oe=0;oe<Gt.length;oe++){const Xt=Gt[oe];A.format!==vi?Zt!==null?Z?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,0,0,Xt.width,Xt.height,Zt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,ye,Xt.width,Xt.height,0,Xt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,0,0,Xt.width,Xt.height,Zt,ue,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,ye,Xt.width,Xt.height,0,Zt,ue,Xt.data)}}}else{if(Gt=A.mipmaps,Z&&Bt){Gt.length>0&&zt++;const bt=pe(kt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,ye,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Yt){Z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,kt[bt].width,kt[bt].height,Zt,ue,kt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ye,kt[bt].width,kt[bt].height,0,Zt,ue,kt[bt].data);for(let oe=0;oe<Gt.length;oe++){const He=Gt[oe].image[bt].image;Z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,0,0,He.width,He.height,Zt,ue,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,ye,He.width,He.height,0,Zt,ue,He.data)}}else{Z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Zt,ue,kt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ye,Zt,ue,kt[bt]);for(let oe=0;oe<Gt.length;oe++){const Xt=Gt[oe];Z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,0,0,Zt,ue,Xt.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,ye,Zt,ue,Xt.image[bt])}}}p(A)&&b(n.TEXTURE_CUBE_MAP),It.__version=dt.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Nt(G,A,tt,ct,dt,It){const Ft=r.convert(tt.format,tt.colorSpace),ft=r.convert(tt.type),mt=M(tt.internalFormat,Ft,ft,tt.normalized,tt.colorSpace),Et=i.get(A),Yt=i.get(tt);if(Yt.__renderTarget=A,!Et.__hasExternalTextures){const kt=Math.max(1,A.width>>It),Ct=Math.max(1,A.height>>It);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,It,mt,kt,Ct,A.depth,0,Ft,ft,null):e.texImage2D(dt,It,mt,kt,Ct,0,Ft,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Ke(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,dt,Yt.__webglTexture,0,Be(A)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,dt,Yt.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(G,A,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,G),A.depthBuffer){const ct=A.depthTexture,dt=ct&&ct.isDepthTexture?ct.type:null,It=R(A.stencilBuffer,dt),Ft=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ke(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(A),It,A.width,A.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(A),It,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,It,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,G)}else{const ct=A.textures;for(let dt=0;dt<ct.length;dt++){const It=ct[dt],Ft=r.convert(It.format,It.colorSpace),ft=r.convert(It.type),mt=M(It.internalFormat,Ft,ft,It.normalized,It.colorSpace);Ke(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(A),mt,A.width,A.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(A),mt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,mt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(G,A,tt){const ct=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const dt=i.get(A.depthTexture);if(dt.__renderTarget=A,(!dt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct){if(dt.__webglInit===void 0&&(dt.__webglInit=!0,A.depthTexture.addEventListener("dispose",O)),dt.__webglTexture===void 0){dt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,A.depthTexture);const Et=r.convert(A.depthTexture.format),Yt=r.convert(A.depthTexture.type);let kt;A.depthTexture.format===$i?kt=n.DEPTH_COMPONENT24:A.depthTexture.format===vs&&(kt=n.DEPTH24_STENCIL8);for(let Ct=0;Ct<6;Ct++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,kt,A.width,A.height,0,Et,Yt,null)}}else U(A.depthTexture,0);const It=dt.__webglTexture,Ft=Be(A),ft=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,mt=A.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===$i)Ke(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ft,It,0,Ft):n.framebufferTexture2D(n.FRAMEBUFFER,mt,ft,It,0);else if(A.depthTexture.format===vs)Ke(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ft,It,0,Ft):n.framebufferTexture2D(n.FRAMEBUFFER,mt,ft,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(G){const A=i.get(G),tt=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){const ct=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ct){const dt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ct.removeEventListener("dispose",dt)};ct.addEventListener("dispose",dt),A.__depthDisposeCallback=dt}A.__boundDepthTexture=ct}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(tt)for(let ct=0;ct<6;ct++)ze(A.__webglFramebuffer[ct],G,ct);else{const ct=G.texture.mipmaps;ct&&ct.length>0?ze(A.__webglFramebuffer[0],G,0):ze(A.__webglFramebuffer,G,0)}else if(tt){A.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ct]),A.__webglDepthbuffer[ct]===void 0)A.__webglDepthbuffer[ct]=n.createRenderbuffer(),_e(A.__webglDepthbuffer[ct],G,!1);else{const dt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,It)}}else{const ct=G.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),_e(A.__webglDepthbuffer,G,!1);else{const dt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,It)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(G,A,tt){const ct=i.get(G);A!==void 0&&Nt(ct.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&fe(G)}function Fe(G){const A=G.texture,tt=i.get(G),ct=i.get(A);G.addEventListener("dispose",y);const dt=G.textures,It=G.isWebGLCubeRenderTarget===!0,Ft=dt.length>1;if(Ft||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=A.version,o.memory.textures++),It){tt.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer[ft]=[];for(let mt=0;mt<A.mipmaps.length;mt++)tt.__webglFramebuffer[ft][mt]=n.createFramebuffer()}else tt.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)tt.__webglFramebuffer[ft]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let ft=0,mt=dt.length;ft<mt;ft++){const Et=i.get(dt[ft]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Ke(G)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ft=0;ft<dt.length;ft++){const mt=dt[ft];tt.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[ft]);const Et=r.convert(mt.format,mt.colorSpace),Yt=r.convert(mt.type),kt=M(mt.internalFormat,Et,Yt,mt.normalized,mt.colorSpace,G.isXRRenderTarget===!0),Ct=Be(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,kt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(tt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)Nt(tt.__webglFramebuffer[ft][mt],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else Nt(tt.__webglFramebuffer[ft],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(A)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let ft=0,mt=dt.length;ft<mt;ft++){const Et=dt[ft],Yt=i.get(Et);let kt=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(kt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(kt,Yt.__webglTexture),Dt(kt,Et),Nt(tt.__webglFramebuffer,G,Et,n.COLOR_ATTACHMENT0+ft,kt,0),p(Et)&&b(kt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ft=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,ct.__webglTexture),Dt(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)Nt(tt.__webglFramebuffer[mt],G,A,n.COLOR_ATTACHMENT0,ft,mt);else Nt(tt.__webglFramebuffer,G,A,n.COLOR_ATTACHMENT0,ft,0);p(A)&&b(ft),e.unbindTexture()}G.depthBuffer&&fe(G)}function xe(G){const A=G.textures;for(let tt=0,ct=A.length;tt<ct;tt++){const dt=A[tt];if(p(dt)){const It=P(G),Ft=i.get(dt).__webglTexture;e.bindTexture(It,Ft),b(It),e.unbindTexture()}}}const Ge=[],rn=[];function Ve(G){if(G.samples>0){if(Ke(G)===!1){const A=G.textures,tt=G.width,ct=G.height;let dt=n.COLOR_BUFFER_BIT;const It=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(G),ft=A.length>1;if(ft)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);const mt=G.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Et]);const Yt=i.get(A[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,tt,ct,0,0,tt,ct,dt,n.NEAREST),c===!0&&(Ge.length=0,rn.length=0,Ge.push(n.COLOR_ATTACHMENT0+Et),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(Ge.push(It),rn.push(It),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Et]);const Yt=i.get(A[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&c){const A=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Be(G){return Math.min(s.maxSamples,G.samples)}function Ke(G){const A=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Q(G){const A=o.render.frame;l.get(G)!==A&&(l.set(G,A),G.update())}function sn(G,A){const tt=G.colorSpace,ct=G.format,dt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||tt!==ca&&tt!==ns&&(De.getTransfer(tt)===$e?(ct!==vi||dt!==ni)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",tt)),A}function pe(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(u.width=G.naturalWidth||G.width,u.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(u.width=G.displayWidth,u.height=G.displayHeight):(u.width=G.width,u.height=G.height),u}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.getTextureUnits=k,this.setTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=he,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ke,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ex(n,t){function e(i,s=ns){let r;const o=De.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===of)return n.BYTE;if(i===af)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===nu)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===uf)return n.ALPHA;if(i===df)return n.RGB;if(i===vi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===hf)return n.RED;if(i===ru)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===ou)return n.RG_INTEGER;if(i===au)return n.RGBA_INTEGER;if(i===Ko||i===Zo||i===Jo||i===jo)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc||i===oc||i===ac||i===aa||i===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oc)return r.COMPRESSED_R11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===uc||i===dc||i===hc||i===fc||i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===yc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sc||i===wc||i===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sc)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tc||i===Ac||i===la||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`;class Cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Sf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new xn({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rx extends ws{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,u=null,l=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Cx,p={},b=e.getContextAttributes();let P=null,M=null;const R=[],w=[],O=new ee;let y=null,v=null;const x=new Yn;x.viewport=new Je;const S=new Yn;S.viewport=new Je;const I=[x,S],F=new Lm;let k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=R[q];return J===void 0&&(J=new $a,R[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=R[q];return J===void 0&&(J=new $a,R[q]=J),J.getGripSpace()},this.getHand=function(q){let J=R[q];return J===void 0&&(J=new $a,R[q]=J),J.getHandSpace()};function B(q){const J=w.indexOf(q.inputSource);if(J===-1)return;const St=R[J];St!==void 0&&(St.update(q.inputSource,q.frame,u||o),St.dispatchEvent({type:q.type,data:q.inputSource}))}function C(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",U);for(let q=0;q<R.length;q++){const J=w[q];J!==null&&(w[q]=null,R[q].disconnect(J))}k=null,L=null,m.reset();for(const q in p)delete p[q];if(t.setRenderTarget(P),f=null,d=null,h=null,s=null,M=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(O.width,O.height,!1),v!==null){const q=v.camera;q.fov=v.fov,q.zoom=v.zoom,q.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",C),s.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(O),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Kt=null,Nt=null;b.depth&&(Nt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=b.stencil?vs:$i,Kt=b.stencil?Xr:Ii);const _e={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:vi,type:ni,depthTexture:new Kr(d.textureWidth,d.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Dn(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(q){for(let J=0;J<q.removed.length;J++){const St=q.removed[J],Kt=w.indexOf(St);Kt>=0&&(w[Kt]=null,R[Kt].disconnect(St))}for(let J=0;J<q.added.length;J++){const St=q.added[J];let Kt=w.indexOf(St);if(Kt===-1){for(let _e=0;_e<R.length;_e++)if(_e>=w.length){w.push(St),Kt=_e;break}else if(w[_e]===null){w[_e]=St,Kt=_e;break}if(Kt===-1)break}const Nt=R[Kt];Nt&&Nt.connect(St)}}const N=new $,V=new $;function z(q,J,St){N.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(St.matrixWorld);const Kt=N.distanceTo(V),Nt=J.projectionMatrix.elements,_e=St.projectionMatrix.elements,ze=Nt[14]/(Nt[10]-1),fe=Nt[14]/(Nt[10]+1),he=(Nt[9]+1)/Nt[5],Fe=(Nt[9]-1)/Nt[5],xe=(Nt[8]-1)/Nt[0],Ge=(_e[8]+1)/_e[0],rn=ze*xe,Ve=ze*Ge,Be=Kt/(-xe+Ge),Ke=Be*-xe;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ke),q.translateZ(Be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Nt[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Q=ze+Be,sn=fe+Be,pe=rn-Ke,G=Ve+(Kt-Ke),A=he*fe/sn*Q,tt=Fe*fe/sn*Q;q.projectionMatrix.makePerspective(pe,G,A,tt,Q,sn),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,St=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(St=m.depthFar)),F.near=S.near=x.near=J,F.far=S.far=x.far=St,(k!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,L=F.far),F.layers.mask=q.layers.mask|6,x.layers.mask=F.layers.mask&-5,S.layers.mask=F.layers.mask&-3;const Kt=q.parent,Nt=F.cameras;it(F,Kt);for(let _e=0;_e<Nt.length;_e++)it(Nt[_e],Kt);Nt.length===2?z(F,x,S):F.projectionMatrix.copy(x.projectionMatrix),v===null&&q.isPerspectiveCamera&&(v={camera:q,fov:q.fov,zoom:q.zoom}),rt(q,F,Kt)};function rt(q,J,St){St===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(St.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let Lt=null;function Dt(q,J){if(l=J.getViewerPose(u||o),g=J,l!==null){const St=l.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Kt=!1;St.length!==F.cameras.length&&(F.cameras.length=0,Kt=!0);for(let fe=0;fe<St.length;fe++){const he=St[fe];let Fe=null;if(f!==null)Fe=f.getViewport(he);else{const Ge=h.getViewSubImage(d,he);Fe=Ge.viewport,fe===0&&(t.setRenderTargetTextures(M,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(M))}let xe=I[fe];xe===void 0&&(xe=new Yn,xe.layers.enable(fe),xe.viewport=new Je,I[fe]=xe),xe.matrix.fromArray(he.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(he.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),fe===0&&(F.matrix.copy(xe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Kt===!0&&F.cameras.push(xe)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const fe=h.getDepthInformation(St[0]);fe&&fe.isValid&&fe.texture&&m.init(fe,s.renderState)}if(Nt&&Nt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<St.length;fe++){const he=St[fe].camera;if(he){let Fe=p[he];Fe||(Fe=new Sf,p[he]=Fe);const xe=h.getCameraImage(he);Fe.sourceTexture=xe}}}}for(let St=0;St<R.length;St++){const Kt=w[St],Nt=R[St];Kt!==null&&Nt!==void 0&&Nt.update(Kt,J,u||o)}Lt&&Lt(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const $t=new Rf;$t.setAnimationLoop(Dt),this.setAnimationLoop=function(q){Lt=q},this.dispose=function(){}}}const Px=new tn,Ff=new Me;Ff.set(-1,0,0,0,1,0,0,0,1);function Lx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,P,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,P):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),P=b.envMap,M=b.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ff),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=P*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,R){const w=R.program;i.uniformBlockBinding(M,w)}function u(M,R){let w=s[M.id];w===void 0&&(m(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",b));const O=R.program;i.updateUBOMapping(M,O);const y=t.render.frame;r[M.id]!==y&&(d(M),r[M.id]=y)}function l(M){const R=h();M.__bindingPointIndex=R;const w=n.createBuffer(),O=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,O,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,w),w}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const R=s[M.id],w=M.uniforms,O=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let y=0,v=w.length;y<v;y++){const x=w[y];if(Array.isArray(x))for(let S=0,I=x.length;S<I;S++)f(x[S],y,S,O);else f(x,y,0,O)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,R,w,O){if(_(M,R,w,O)===!0){const y=M.__offset,v=M.value;if(Array.isArray(v)){let x=0;for(let S=0;S<v.length;S++){const I=v[S],F=p(I);g(I,M.__data,x),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(x+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function g(M,R,w){typeof M=="number"||typeof M=="boolean"?R[0]=M:M.isMatrix3?(R[0]=M.elements[0],R[1]=M.elements[1],R[2]=M.elements[2],R[3]=0,R[4]=M.elements[3],R[5]=M.elements[4],R[6]=M.elements[5],R[7]=0,R[8]=M.elements[6],R[9]=M.elements[7],R[10]=M.elements[8],R[11]=0):ArrayBuffer.isView(M)?R.set(new M.constructor(M.buffer,M.byteOffset,R.length)):M.toArray(R,w)}function _(M,R,w,O){const y=M.value,v=R+"_"+w;if(O[v]===void 0)return typeof y=="number"||typeof y=="boolean"?O[v]=y:ArrayBuffer.isView(y)?O[v]=y.slice():O[v]=y.clone(),!0;{const x=O[v];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return O[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(x.equals(y)===!1)return x.copy(y),!0}}return!1}function m(M){const R=M.uniforms;let w=0;const O=16;for(let v=0,x=R.length;v<x;v++){const S=Array.isArray(R[v])?R[v]:[R[v]];for(let I=0,F=S.length;I<F;I++){const k=S[I],L=Array.isArray(k.value)?k.value:[k.value];for(let B=0,C=L.length;B<C;B++){const U=L[B],N=p(U),V=w%O,z=V%N.boundary,it=V+z;w+=z,it!==0&&O-it<N.storage&&(w+=O-it),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=N.storage}}}const y=w%O;return y>0&&(w+=O-y),M.__size=w,M.__cache={},this}function p(M){const R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=48,R.storage=48):M.isMatrix4?(R.boundary=64,R.storage=64):M.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",M),R}function b(M){const R=M.target;R.removeEventListener("dispose",b);const w=o.indexOf(R.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function P(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:u,dispose:P}}const Ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function Ux(){return bi===null&&(bi=new mm(Ix,16,16,bs,On),bi.name="DFG_LUT",bi.minFilter=_n,bi.magFilter=_n,bi.wrapS=Gi,bi.wrapT=Gi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class Nx{constructor(t={}){const{canvas:e=R0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=f,m=new Set([au,ou,ru]),p=new Set([ni,Ii,$r,Xr,iu,su]),b=new Uint32Array(4),P=new Int32Array(4),M=new $;let R=null,w=null;const O=[],y=[];let v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1,I=null,F=null,k=null,L=null;this._outputColorSpace=vn;let B=0,C=0,U=null,N=-1,V=null;const z=new Je,it=new Je;let rt=null;const Lt=new Jt(0);let Dt=0,$t=e.width,q=e.height,J=1,St=null,Kt=null;const Nt=new Je(0,0,$t,q),_e=new Je(0,0,$t,q);let ze=!1;const fe=new fu;let he=!1,Fe=!1;const xe=new tn,Ge=new $,rn=new Je,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Ke(){return U===null?J:1}let Q=i;function sn(E,X){return e.getContext(E,X)}let pe,G,A,tt,ct,dt,It,Ft,ft,mt,Et,Yt,kt,Ct,Zt,ue,ye,Z,Bt,pt,zt,Gt,bt;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kc}`),e.addEventListener("webglcontextlost",He,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",hn,!1),Q===null){const X="webgl2";if(Q=sn(X,E),Q===null)throw sn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(E){throw e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",hn,!1),Oe("WebGLRenderer: "+E.message),E}function oe(){pe=new U_(Q),pe.init(),zt=new Ex(Q,pe),G=new w_(Q,pe,t,zt),A=new Sx(Q,pe),G.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),F=Q.createFramebuffer(),k=Q.createFramebuffer(),L=Q.createFramebuffer(),tt=new O_(Q),ct=new cx,dt=new wx(Q,pe,A,ct,G,zt,tt),It=new I_(x),Ft=new Bm(Q),Gt=new b_(Q,Ft),ft=new N_(Q,Ft,tt,Gt),mt=new B_(Q,ft,Ft,Gt,tt),Z=new k_(Q,G,dt),Zt=new E_(ct),Et=new lx(x,It,pe,G,Gt,Zt),Yt=new Lx(x,ct),kt=new dx,Ct=new vx(pe),ye=new M_(x,It,A,mt,g,c),ue=new bx(x,mt,G),bt=new Dx(Q,tt,G,A),Bt=new S_(Q,pe,tt),pt=new F_(Q,pe,tt),tt.programs=Et.programs,x.capabilities=G,x.extensions=pe,x.properties=ct,x.renderLists=kt,x.shadowMap=ue,x.state=A,x.info=tt}_!==ni&&(v=new H_(_,e.width,e.height,a,s,r));const Xt=new Rx(x,Q);this.xr=Xt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize($t,q,!1))},this.getSize=function(E){return E.set($t,q)},this.setSize=function(E,X,st=!0){if(Xt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}$t=E,q=X,e.width=Math.floor(E*J),e.height=Math.floor(X*J),st===!0&&(e.style.width=E+"px",e.style.height=X+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set($t*J,q*J).floor()},this.setDrawingBufferSize=function(E,X,st){$t=E,q=X,J=st,e.width=Math.floor(E*st),e.height=Math.floor(X*st),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(_===ni){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,X,st,et){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,X,st,et),A.viewport(z.copy(Nt).multiplyScalar(J).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,X,st,et){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,X,st,et),A.scissor(it.copy(_e).multiplyScalar(J).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){A.setScissorTest(ze=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){Kt=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,st=!0){let et=0;if(E){let K=!1;if(U!==null){const xt=U.texture.format;K=m.has(xt)}if(K){const xt=U.texture.type,ut=p.has(xt),yt=ye.getClearColor(),Mt=ye.getClearAlpha(),Pt=yt.r,le=yt.g,ie=yt.b;ut?(b[0]=Pt,b[1]=le,b[2]=ie,b[3]=Mt,Q.clearBufferuiv(Q.COLOR,0,b)):(P[0]=Pt,P[1]=le,P[2]=ie,P[3]=Mt,Q.clearBufferiv(Q.COLOR,0,P))}else et|=Q.COLOR_BUFFER_BIT}X&&(et|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(et|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Q.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",hn,!1),ye.dispose(),kt.dispose(),Ct.dispose(),ct.dispose(),It.dispose(),mt.dispose(),Gt.dispose(),bt.dispose(),Et.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",gt),Xt.removeEventListener("sessionend",Ot),j.stop()};function He(E){E.preventDefault(),ha("WebGLRenderer: Context Lost."),S=!0}function Pe(){ha("WebGLRenderer: Context Restored."),S=!1;const E=tt.autoReset,X=ue.enabled,st=ue.autoUpdate,et=ue.needsUpdate,K=ue.type;oe(),tt.autoReset=E,ue.enabled=X,ue.autoUpdate=st,ue.needsUpdate=et,ue.type=K}function hn(E){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function En(E){const X=E.target;X.removeEventListener("dispose",En),qi(X)}function qi(E){rs(E),ct.remove(E)}function rs(E){const X=ct.get(E).programs;X!==void 0&&(X.forEach(function(st){Et.releaseProgram(st)}),E.isShaderMaterial&&Et.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,st,et,K,xt){X===null&&(X=Ve);const ut=K.isMesh&&K.matrixWorld.determinantAffine()<0,yt=Xe(E,X,st,et,K);A.setMaterial(et,ut);let Mt=st.index,Pt=1;if(et.wireframe===!0){if(Mt=ft.getWireframeAttribute(st),Mt===void 0)return;Pt=2}const le=st.drawRange,ie=st.attributes.position;let vt=le.start*Pt,te=(le.start+le.count)*Pt;xt!==null&&(vt=Math.max(vt,xt.start*Pt),te=Math.min(te,(xt.start+xt.count)*Pt)),Mt!==null?(vt=Math.max(vt,0),te=Math.min(te,Mt.count)):ie!=null&&(vt=Math.max(vt,0),te=Math.min(te,ie.count));const Ee=te-vt;if(Ee<0||Ee===1/0)return;Gt.setup(K,et,yt,st,Mt);let Ce,be=Bt;if(Mt!==null&&(Ce=Ft.get(Mt),be=pt,be.setIndex(Ce)),K.isMesh)et.wireframe===!0?(A.setLineWidth(et.wireframeLinewidth*Ke()),be.setMode(Q.LINES)):be.setMode(Q.TRIANGLES);else if(K.isLine){let qe=et.linewidth;qe===void 0&&(qe=1),A.setLineWidth(qe*Ke()),K.isLineSegments?be.setMode(Q.LINES):K.isLineLoop?be.setMode(Q.LINE_LOOP):be.setMode(Q.LINE_STRIP)}else K.isPoints?be.setMode(Q.POINTS):K.isSprite&&be.setMode(Q.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const qe=K._multiDrawStarts,Vt=K._multiDrawCounts,en=K._multiDrawCount,ce=Mt?Ft.get(Mt).bytesPerElement:1,We=ct.get(et).currentProgram.getUniforms();for(let fn=0;fn<en;fn++)We.setValue(Q,"_gl_DrawID",fn),be.render(qe[fn]/ce,Vt[fn])}else if(K.isInstancedMesh)be.renderInstances(vt,Ee,K.count);else if(st.isInstancedBufferGeometry){const qe=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Vt=Math.min(st.instanceCount,qe);be.renderInstances(vt,Ee,Vt)}else be.render(vt,Ee)};function jn(E,X,st,et){I!==null&&E.isNodeMaterial&&I.setObject(et,E),he===!0&&Zt.setState(E,st,!1),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,jt(E,X,et),E.side=ys,E.needsUpdate=!0,jt(E,X,et),E.side=li):jt(E,X,et)}this.compile=function(E,X,st=null){st===null&&(st=E),I!==null&&I.renderStart(E,X,st),w=Ct.get(st),w.init(X),y.push(w),st.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==st&&E.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Fe=this.localClippingEnabled,he=Zt.init(this.clippingPlanes,Fe),he===!0&&Zt.setGlobalState(this.clippingPlanes,X),I!==null&&ue.render(w.state.shadowsArray,st,X);const et=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xt=K.material;if(xt)if(Array.isArray(xt))for(let ut=0;ut<xt.length;ut++){const yt=xt[ut];jn(yt,st,X,K),et.add(yt)}else jn(xt,st,X,K),et.add(xt)}),w=y.pop(),I!==null&&I.renderEnd(),et},this.compileAsync=function(E,X,st=null){const et=this.compile(E,X,st);return new Promise(K=>{function xt(){if(et.forEach(function(ut){const Mt=ct.get(ut).currentProgram;(Mt===void 0||Mt.isReady())&&et.delete(ut)}),et.size===0){K(E);return}setTimeout(xt,10)}pe.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let H=null;function lt(E){H&&H(E)}function gt(){j.stop()}function Ot(){j.start()}const j=new Rf;j.setAnimationLoop(lt),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(E){H=E,Xt.setAnimationLoop(E),E===null?j.stop():j.start()},Xt.addEventListener("sessionstart",gt),Xt.addEventListener("sessionend",Ot),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;I!==null&&I.renderStart(E,X);const st=Xt.enabled===!0&&Xt.isPresenting===!0,et=v!==null&&(U===null||st)&&v.begin(x,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(X),X=Xt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,X,U),w=Ct.get(E,y.length),w.init(X),w.state.textureUnits=dt.getTextureUnits(),y.push(w),xe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),fe.setFromProjectionMatrix(xe,Ri,X.reversedDepth),Fe=this.localClippingEnabled,he=Zt.init(this.clippingPlanes,Fe),R=kt.get(E,O.length),R.init(),O.push(R),Xt.enabled===!0&&Xt.isPresenting===!0){const ut=x.xr.getDepthSensingMesh();ut!==null&&Tt(ut,X,-1/0,x.sortObjects)}Tt(E,X,0,x.sortObjects),R.finish(),I!==null&&I.updateLights(w.state.lightsArray),x.sortObjects===!0&&R.sort(St,Kt),Be=Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1,Be&&ye.addToRenderList(R,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),he===!0&&Zt.beginShadows();const K=w.state.shadowsArray;if(ue.render(K,E,X),he===!0&&Zt.endShadows(),(et&&v.hasRenderPass())===!1){const ut=R.opaque,yt=R.transmissive;if(w.setupLights(),X.isArrayCamera){const Mt=X.cameras;if(yt.length>0)for(let Pt=0,le=Mt.length;Pt<le;Pt++){const ie=Mt[Pt];At(ut,yt,E,ie)}Be&&ye.render(E);for(let Pt=0,le=Mt.length;Pt<le;Pt++){const ie=Mt[Pt];Rt(R,E,ie,ie.viewport)}}else yt.length>0&&At(ut,yt,E,X),Be&&ye.render(E),Rt(R,E,X)}U!==null&&C===0&&(dt.updateMultisampleRenderTarget(U),dt.updateRenderTargetMipmap(U)),et&&v.end(x),E.isScene===!0&&E.onAfterRender(x,E,X),Gt.resetDefaultState(),N=-1,V=null,y.pop(),y.length>0?(w=y[y.length-1],dt.setTextureUnits(w.state.textureUnits),he===!0&&Zt.setGlobalState(x.clippingPlanes,w.state.camera)):w=null,O.pop(),O.length>0?R=O[O.length-1]:R=null,I!==null&&I.renderEnd()};function Tt(E,X,st,et){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)st=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(fe)){et&&rn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);const ut=mt.update(E),yt=E.material;yt.visible&&R.push(E,ut,yt,st,rn.z,null,X)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(fe))){const ut=mt.update(E),yt=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),rn.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),rn.copy(ut.boundingSphere.center)),rn.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(yt)){const Mt=ut.groups;for(let Pt=0,le=Mt.length;Pt<le;Pt++){const ie=Mt[Pt],vt=yt[ie.materialIndex];vt&&vt.visible&&R.push(E,ut,vt,st,rn.z,ie,X)}}else yt.visible&&R.push(E,ut,yt,st,rn.z,null,X)}}const xt=E.children;for(let ut=0,yt=xt.length;ut<yt;ut++)Tt(xt[ut],X,st,et)}function Rt(E,X,st,et){const{opaque:K,transmissive:xt,transparent:ut}=E;w.setupLightsView(st),he===!0&&Zt.setGlobalState(x.clippingPlanes,st),et&&A.viewport(z.copy(et)),K.length>0&&wt(K,X,st),xt.length>0&&wt(xt,X,st),ut.length>0&&wt(ut,X,st),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function At(E,X,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[et.id]===void 0){const vt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[et.id]=new Dn(1,1,{generateMipmaps:!0,type:vt?On:ni,minFilter:gs,samples:Math.max(4,G.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}const xt=w.state.transmissionRenderTarget[et.id],ut=et.viewport||z;xt.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const yt=x.getRenderTarget(),Mt=x.getActiveCubeFace(),Pt=x.getActiveMipmapLevel();x.setRenderTarget(xt),x.getClearColor(Lt),Dt=x.getClearAlpha(),Dt<1&&x.setClearColor(16777215,.5),x.clear(),Be&&ye.render(st);const le=x.toneMapping;x.toneMapping=Di;const ie=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),w.setupLightsView(et),he===!0&&Zt.setGlobalState(x.clippingPlanes,et),wt(E,st,et),dt.updateMultisampleRenderTarget(xt),dt.updateRenderTargetMipmap(xt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let te=0,Ee=X.length;te<Ee;te++){const Ce=X[te],{object:be,geometry:qe,material:Vt,group:en}=Ce;if(Vt.side===li&&be.layers.test(et.layers)){const ce=Vt.side;Vt.side=Jn,Vt.needsUpdate=!0,se(be,st,et,qe,Vt,en),Vt.side=ce,Vt.needsUpdate=!0,vt=!0}}vt===!0&&(dt.updateMultisampleRenderTarget(xt),dt.updateRenderTargetMipmap(xt))}x.setRenderTarget(yt,Mt,Pt),x.setClearColor(Lt,Dt),ie!==void 0&&(et.viewport=ie),x.toneMapping=le}function wt(E,X,st){const et=X.isScene===!0?X.overrideMaterial:null;for(let K=0,xt=E.length;K<xt;K++){const ut=E[K],{object:yt,geometry:Mt,group:Pt}=ut;let le=ut.material;le.allowOverride===!0&&et!==null&&(le=et),yt.layers.test(st.layers)&&se(yt,X,st,Mt,le,Pt)}}function se(E,X,st,et,K,xt){I!==null&&K.isNodeMaterial&&I.setObject(E,K),E.onBeforeRender(x,X,st,et,K,xt),E.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(x,X,st,et,E,xt),K.transparent===!0&&K.side===li&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,x.renderBufferDirect(st,X,et,K,E,xt),K.side=ys,K.needsUpdate=!0,x.renderBufferDirect(st,X,et,K,E,xt),K.side=li):x.renderBufferDirect(st,X,et,K,E,xt),E.onAfterRender(x,X,st,et,K,xt)}function jt(E,X,st){X.isScene!==!0&&(X=Ve);const et=ct.get(E),K=w.state.lights,xt=w.state.shadowsArray,ut=K.state.version,yt=Et.getParameters(E,K.state,xt,X,st,w.state.lightProbeGridArray),Mt=Et.getProgramCacheKey(yt);let Pt=et.programs;et.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;const le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;et.envMap=It.get(E.envMap||et.environment,le),et.envMapRotation=et.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",En),Pt=new Map,et.programs=Pt);let ie=Pt.get(Mt);if(ie!==void 0){if(et.currentProgram===ie&&et.lightsStateVersion===ut)return me(E,yt),ie}else yt.uniforms=Et.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,st,yt),E.onBeforeCompile(yt,x),ie=Et.acquireProgram(yt,Mt),Pt.set(Mt,ie),et.uniforms=yt.uniforms;const vt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(vt.clippingPlanes=Zt.uniform),me(E,yt),et.needsLights=on(E),et.lightsStateVersion=ut,et.needsLights&&(vt.ambientLightColor.value=K.state.ambient,vt.lightProbe.value=K.state.probe,vt.sunLights.value=K.state.sun,vt.sunLightShadows.value=K.state.sunShadow,vt.directionalLights.value=K.state.directional,vt.directionalLightShadows.value=K.state.directionalShadow,vt.spotLights.value=K.state.spot,vt.spotLightShadows.value=K.state.spotShadow,vt.rectAreaLights.value=K.state.rectArea,vt.ltc_1.value=K.state.rectAreaLTC1,vt.ltc_2.value=K.state.rectAreaLTC2,vt.pointLights.value=K.state.point,vt.pointLightShadows.value=K.state.pointShadow,vt.hemisphereLights.value=K.state.hemi,vt.sunShadowMatrix.value=K.state.sunShadowMatrix,vt.sunShadowCascade.value=K.state.sunShadowCascade,vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,vt.spotLightMatrix.value=K.state.spotLightMatrix,vt.spotLightMap.value=K.state.spotLightMap,vt.pointShadowMatrix.value=K.state.pointShadowMatrix),et.lightProbeGrid=w.state.lightProbeGridArray.length>0,et.currentProgram=ie,et.uniformsList=null,ie}function ne(E){if(E.uniformsList===null){const X=E.currentProgram.getUniforms();E.uniformsList=Qo.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function me(E,X){const st=ct.get(E);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Le(E,X){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;M.setFromMatrixPosition(X.matrixWorld);for(let st=0,et=E.length;st<et;st++){const K=E[st];if(K.texture!==null&&K.boundingBox.containsPoint(M))return K}return null}function Xe(E,X,st,et,K){X.isScene!==!0&&(X=Ve),dt.resetTextureUnits();const xt=X.fog,ut=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,yt=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:De.workingColorSpace,Mt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Pt=It.get(et.envMap||ut,Mt),le=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ie=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),vt=!!st.morphAttributes.position,te=!!st.morphAttributes.normal,Ee=!!st.morphAttributes.color;let Ce=Di;et.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ce=x.toneMapping);const be=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,qe=be!==void 0?be.length:0,Vt=ct.get(et),en=w.state.lights;if(he===!0&&(Fe===!0||E!==V)){const Ie=E===V&&et.id===N;Zt.setState(et,E,Ie)}let ce=!1;et.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==en.state.version||Vt.outputColorSpace!==yt||K.isBatchedMesh&&Vt.batching===!1||!K.isBatchedMesh&&Vt.batching===!0||K.isBatchedMesh&&Vt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Vt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Vt.instancing===!1||!K.isInstancedMesh&&Vt.instancing===!0||K.isSkinnedMesh&&Vt.skinning===!1||!K.isSkinnedMesh&&Vt.skinning===!0||K.isInstancedMesh&&Vt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Vt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Vt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Vt.instancingMorph===!1&&K.morphTexture!==null||Vt.envMap!==Pt||et.fog===!0&&Vt.fog!==xt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Zt.numPlanes||Vt.numIntersection!==Zt.numIntersection)||Vt.vertexAlphas!==le||Vt.vertexTangents!==ie||Vt.morphTargets!==vt||Vt.morphNormals!==te||Vt.morphColors!==Ee||Vt.toneMapping!==Ce||Vt.morphTargetsCount!==qe||!!Vt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Vt.__version=et.version);let We=Vt.currentProgram;ce===!0&&(We=jt(et,X,K),I&&et.isNodeMaterial&&I.onUpdateProgram(et,We,Vt));let fn=!1,Se=!1,Qe=!1;const Ae=We.getUniforms(),Ze=Vt.uniforms;if(A.useProgram(We.program)&&(fn=!0,Se=!0,Qe=!0),et.id!==N&&(N=et.id,Se=!0),Vt.needsLights){const Ie=Le(w.state.lightProbeGridArray,K);Vt.lightProbeGrid!==Ie&&(Vt.lightProbeGrid=Ie,Se=!0)}if(fn||V!==E){A.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(Q,"projectionMatrix",E.projectionMatrix),Ae.setValue(Q,"viewMatrix",E.matrixWorldInverse);const Bn=Ae.map.cameraPosition;Bn!==void 0&&Bn.setValue(Q,Ge.setFromMatrixPosition(E.matrixWorld)),G.logarithmicDepthBuffer&&Ae.setValue(Q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ae.setValue(Q,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,Se=!0,Qe=!0)}if(Vt.needsLights&&(en.state.sunShadowMap.length>0&&Ae.setValue(Q,"sunShadowMap",en.state.sunShadowMap,dt),en.state.directionalShadowMap.length>0&&Ae.setValue(Q,"directionalShadowMap",en.state.directionalShadowMap,dt),en.state.spotShadowMap.length>0&&Ae.setValue(Q,"spotShadowMap",en.state.spotShadowMap,dt),en.state.pointShadowMap.length>0&&Ae.setValue(Q,"pointShadowMap",en.state.pointShadowMap,dt)),K.isSkinnedMesh){Ae.setOptional(Q,K,"bindMatrix"),Ae.setOptional(Q,K,"bindMatrixInverse");const Ie=K.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Ae.setValue(Q,"boneTexture",Ie.boneTexture,dt))}K.isBatchedMesh&&(Ae.setOptional(Q,K,"batchingTexture"),Ae.setValue(Q,"batchingTexture",K._matricesTexture,dt),Ae.setOptional(Q,K,"batchingIdTexture"),Ae.setValue(Q,"batchingIdTexture",K._indirectTexture,dt),Ae.setOptional(Q,K,"batchingColorTexture"),K._colorsTexture!==null&&Ae.setValue(Q,"batchingColorTexture",K._colorsTexture,dt));const kn=st.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Z.update(K,st,We),(Se||Vt.receiveShadow!==K.receiveShadow)&&(Vt.receiveShadow=K.receiveShadow,Ae.setValue(Q,"receiveShadow",K.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(Ze.envMapIntensity.value=X.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Ux()),Se){if(Ae.setValue(Q,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&je(Ze,Qe),xt&&et.fog===!0&&Yt.refreshFogUniforms(Ze,xt),Yt.refreshMaterialUniforms(Ze,et,J,q,w.state.transmissionRenderTarget[E.id]),Vt.needsLights&&Vt.lightProbeGrid){const Ie=Vt.lightProbeGrid;Ze.probesSH.value=Ie.texture,Ze.probesMin.value.copy(Ie.boundingBox.min),Ze.probesMax.value.copy(Ie.boundingBox.max),Ze.probesResolution.value.copy(Ie.resolution)}Qo.upload(Q,ne(Vt),Ze,dt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Qo.upload(Q,ne(Vt),Ze,dt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ae.setValue(Q,"center",K.center),Ae.setValue(Q,"modelViewMatrix",K.modelViewMatrix),Ae.setValue(Q,"normalMatrix",K.normalMatrix),Ae.setValue(Q,"modelMatrix",K.matrixWorld),et.uniformsGroups!==void 0){const Ie=et.uniformsGroups;for(let Bn=0,yi=Ie.length;Bn<yi;Bn++){const jr=Ie[Bn];bt.update(jr,We),bt.bind(jr,We)}}return We}function je(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function on(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,X,st){const et=ct.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ct.get(E.texture).__webglTexture=X,ct.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){const st=ct.get(E);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,st=0){U=E,B=X,C=st;let et=null,K=!1,xt=!1;if(E){const yt=ct.get(E);if(yt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(Q.FRAMEBUFFER,yt.__webglFramebuffer),z.copy(E.viewport),it.copy(E.scissor),rt=E.scissorTest,A.viewport(z),A.scissor(it),A.setScissorTest(rt),N=-1;return}else if(yt.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(yt.__hasExternalTextures)dt.rebindTextures(E,ct.get(E.texture).__webglTexture,ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const le=E.depthTexture;if(yt.__boundDepthTexture!==le){if(le!==null&&ct.has(le)&&(E.width!==le.image.width||E.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}const Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(xt=!0);const Pt=ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[X])?et=Pt[X][st]:et=Pt[X],K=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?et=ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?et=Pt[st]:et=Pt,z.copy(E.viewport),it.copy(E.scissor),rt=E.scissorTest}else z.copy(Nt).multiplyScalar(J).floor(),it.copy(_e).multiplyScalar(J).floor(),rt=ze;if(st!==0&&(et=F),A.bindFramebuffer(Q.FRAMEBUFFER,et)&&A.drawBuffers(E,et),A.viewport(z),A.scissor(it),A.setScissorTest(rt),K){const yt=ct.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+X,yt.__webglTexture,st)}else if(xt){const yt=X;for(let Mt=0;Mt<E.textures.length;Mt++){const Pt=ct.get(E.textures[Mt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,st,yt)}}else if(E!==null&&st!==0){const yt=ct.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,yt.__webglTexture,st)}N=-1};function ln(E){const X=ct.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=G.textureFormatReadable(E.format),X.__typeReadable=G.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,st,et,K,xt,ut,yt=0){if(!(E&&E.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(Mt=Mt[ut]),Mt){A.bindFramebuffer(Q.FRAMEBUFFER,Mt);try{const Pt=E.textures[yt],le=Pt.format,ie=Pt.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+yt);const vt=ln(Pt);if(vt.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-et&&st>=0&&st<=E.height-K&&Q.readPixels(X,st,et,K,zt.convert(le),zt.convert(ie),xt)}finally{const Pt=U!==null?ct.get(U).__webglFramebuffer:null;A.bindFramebuffer(Q.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,X,st,et,K,xt,ut,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(Mt=Mt[ut]),Mt)if(X>=0&&X<=E.width-et&&st>=0&&st<=E.height-K){A.bindFramebuffer(Q.FRAMEBUFFER,Mt);const Pt=E.textures[yt],le=Pt.format,ie=Pt.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+yt);const vt=ln(Pt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,te),Q.bufferData(Q.PIXEL_PACK_BUFFER,xt.byteLength,Q.STREAM_READ),Q.readPixels(X,st,et,K,zt.convert(le),zt.convert(ie),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Ee=U!==null?ct.get(U).__webglFramebuffer:null;A.bindFramebuffer(Q.FRAMEBUFFER,Ee);const Ce=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await P0(Q,Ce,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,te),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,xt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(te),Q.deleteSync(Ce),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,st=0){const et=Math.pow(2,-st),K=Math.floor(E.image.width*et),xt=Math.floor(E.image.height*et),ut=X!==null?X.x:0,yt=X!==null?X.y:0;dt.setTexture2D(E,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,st,0,0,ut,yt,K,xt),A.unbindTexture()},this.copyTextureToTexture=function(E,X,st=null,et=null,K=0,xt=0){let ut,yt,Mt,Pt,le,ie,vt,te,Ee;const Ce=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(st!==null)ut=st.max.x-st.min.x,yt=st.max.y-st.min.y,Mt=st.isBox3?st.max.z-st.min.z:1,Pt=st.min.x,le=st.min.y,ie=st.isBox3?st.min.z:0;else{const Ze=Math.pow(2,-K);ut=Math.floor(Ce.width*Ze),yt=Math.floor(Ce.height*Ze),E.isDataArrayTexture?Mt=Ce.depth:E.isData3DTexture?Mt=Math.floor(Ce.depth*Ze):Mt=1,Pt=0,le=0,ie=0}et!==null?(vt=et.x,te=et.y,Ee=et.z):(vt=0,te=0,Ee=0);const be=zt.convert(X.format),qe=zt.convert(X.type);let Vt;X.isData3DTexture?(dt.setTexture3D(X,0),Vt=Q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(dt.setTexture2DArray(X,0),Vt=Q.TEXTURE_2D_ARRAY):(dt.setTexture2D(X,0),Vt=Q.TEXTURE_2D),A.activeTexture(Q.TEXTURE0),A.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(Q.UNPACK_ALIGNMENT,X.unpackAlignment);const en=A.getParameter(Q.UNPACK_ROW_LENGTH),ce=A.getParameter(Q.UNPACK_IMAGE_HEIGHT),We=A.getParameter(Q.UNPACK_SKIP_PIXELS),fn=A.getParameter(Q.UNPACK_SKIP_ROWS),Se=A.getParameter(Q.UNPACK_SKIP_IMAGES);A.pixelStorei(Q.UNPACK_ROW_LENGTH,Ce.width),A.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ce.height),A.pixelStorei(Q.UNPACK_SKIP_PIXELS,Pt),A.pixelStorei(Q.UNPACK_SKIP_ROWS,le),A.pixelStorei(Q.UNPACK_SKIP_IMAGES,ie);const Qe=E.isDataArrayTexture||E.isData3DTexture,Ae=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){const Ze=ct.get(E),kn=ct.get(X),Ie=ct.get(Ze.__renderTarget),Bn=ct.get(kn.__renderTarget);A.bindFramebuffer(Q.READ_FRAMEBUFFER,Ie.__webglFramebuffer),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let yi=0;yi<Mt;yi++)Qe&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ct.get(E).__webglTexture,K,ie+yi),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ct.get(X).__webglTexture,xt,Ee+yi)),Q.blitFramebuffer(Pt,le,ut,yt,vt,te,ut,yt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);A.bindFramebuffer(Q.READ_FRAMEBUFFER,null),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||ct.has(E)){const Ze=ct.get(E),kn=ct.get(X);A.bindFramebuffer(Q.READ_FRAMEBUFFER,k),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,L);for(let Ie=0;Ie<Mt;Ie++)Qe?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ze.__webglTexture,K,ie+Ie):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ze.__webglTexture,K),Ae?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,kn.__webglTexture,xt,Ee+Ie):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,kn.__webglTexture,xt),K!==0?Q.blitFramebuffer(Pt,le,ut,yt,vt,te,ut,yt,Q.COLOR_BUFFER_BIT,Q.NEAREST):Ae?Q.copyTexSubImage3D(Vt,xt,vt,te,Ee+Ie,Pt,le,ut,yt):Q.copyTexSubImage2D(Vt,xt,vt,te,Pt,le,ut,yt);A.bindFramebuffer(Q.READ_FRAMEBUFFER,null),A.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?Q.texSubImage3D(Vt,xt,vt,te,Ee,ut,yt,Mt,be,qe,Ce.data):X.isCompressedArrayTexture?Q.compressedTexSubImage3D(Vt,xt,vt,te,Ee,ut,yt,Mt,be,Ce.data):Q.texSubImage3D(Vt,xt,vt,te,Ee,ut,yt,Mt,be,qe,Ce):E.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,xt,vt,te,ut,yt,be,qe,Ce.data):E.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,xt,vt,te,Ce.width,Ce.height,be,Ce.data):Q.texSubImage2D(Q.TEXTURE_2D,xt,vt,te,ut,yt,be,qe,Ce);A.pixelStorei(Q.UNPACK_ROW_LENGTH,en),A.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ce),A.pixelStorei(Q.UNPACK_SKIP_PIXELS,We),A.pixelStorei(Q.UNPACK_SKIP_ROWS,fn),A.pixelStorei(Q.UNPACK_SKIP_IMAGES,Se),xt===0&&X.generateMipmaps&&Q.generateMipmap(Vt),A.unbindTexture()},this.initRenderTarget=function(E){ct.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),A.unbindTexture()},this.resetState=function(){B=0,C=0,U=null,A.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}}const ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ur{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fx=new Sa(-1,1,1,-1,0,1);class Ox extends dn{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}}const kx=new Ox;class Ta{constructor(t){this._mesh=new de(kx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Bx extends ur{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof xn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ss.clone(t.uniforms),this.material=new xn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ta(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xd extends ur{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class zx extends ur{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Hx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ee);this._width=i.width,this._height=i.height,e=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bx(ta),this.copyPass.material.blending=Li,this.timer=new Dm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xd!==void 0&&(o instanceof Xd?i=!0:o instanceof zx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gx extends ur{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Jt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Vx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rr extends ur{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ee(t.x,t.y):new ee(256,256),this.clearColor=new Jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const h=new Dn(r,o,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+l,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Dn(r,o,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Vx;this.highPassUniforms=Ss.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ss.clone(ta.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:ra,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Jt,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new Ta(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=rr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=rr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<t;o+=2){const a=e[o],c=o+1<t?e[o+1]:0,u=a+c;s.push((o*a+(o+1)*c)/u),r.push(u)}return new xn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new xn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}rr.BlurDirectionX=new ee(1,0);rr.BlurDirectionY=new ee(0,1);const Fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Wx extends ur{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ss.clone(Fo.uniforms),this.material=new Ef({name:Fo.name,uniforms:this.uniforms,vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader}),this._fsQuad=new Ta(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const br=new $;function ai(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;br.copy(t),br[i]=0,br.normalize();const u=.5*o/(o+a),l=1-br.angleTo(n)/c;return Math.sign(br[e])===1?l*u:a/(o+a)+u+u*(1-l)}class yu extends $n{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new $,u=new $,l=new $(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new $,m=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(c.fromArray(h,p),u.copy(c),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),h[p+0]=l.x*Math.sign(c.x)+u.x*r,h[p+1]=l.y*Math.sign(c.y)+u.y*r,h[p+2]=l.z*Math.sign(c.z)+u.z*r,d[p+0]=u.x,d[p+1]=u.y,d[p+2]=u.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[b+0]=ai(_,u,"z","y",r,i),f[b+1]=1-ai(_,u,"y","z",r,e);break;case 1:_.set(-1,0,0),f[b+0]=1-ai(_,u,"z","y",r,i),f[b+1]=1-ai(_,u,"y","z",r,e);break;case 2:_.set(0,1,0),f[b+0]=1-ai(_,u,"x","z",r,t),f[b+1]=ai(_,u,"z","x",r,i);break;case 3:_.set(0,-1,0),f[b+0]=1-ai(_,u,"x","z",r,t),f[b+1]=1-ai(_,u,"z","x",r,i);break;case 4:_.set(0,0,1),f[b+0]=1-ai(_,u,"x","y",r,t),f[b+1]=1-ai(_,u,"y","x",r,e);break;case 5:_.set(0,0,-1),f[b+0]=ai(_,u,"x","y",r,t),f[b+1]=1-ai(_,u,"y","x",r,e);break}}static fromJSON(t){return new yu(t.width,t.height,t.depth,t.segments,t.radius)}}const qd=new Map,Mu=new WeakSet,$x=n=>Mu.has(n);function ot(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:r=1}={}){const o=[n,t,e,i,s,r].join("|");let a=qd.get(o);return a||(a=new xi({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Jt(i),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),Mu.add(a),qd.set(o,a)),a}function at(n,t,e,i,{r:s=.02}={}){const r=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),o=r>.002?new yu(n,t,e,2,r):new $n(n,t,e);return o.translate(0,t/2,0),new de(o,i)}function re(n,t,e,i,s=28){const r=new Xn(n,t,e,s);return r.translate(0,e/2,0),new de(r,i)}function W(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function or(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Yd=2.4;function Aa(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Es(e);return i.wrapS=i.wrapT=oa,i.colorSpace=vn,i.anisotropy=8,i}function Ca(n,t){const e=new Jt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function Kd(n){return Aa(1024,(t,e)=>{const i=or(n.length*97+n.charCodeAt(3)),s=16,r=e/s;for(let o=0;o<s;o++){let a=-i()*e*.5;for(;a<e;){const c=e*(.35+i()*.35);t.fillStyle=Ca(n,(i()-.5)*.09),t.fillRect(a,o*r,c,r),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,o*r,1.5,r),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const l=o*r+i()*r;t.beginPath(),t.moveTo(a,l),t.lineTo(a+c,l+(i()-.5)*3),t.stroke()}a+=c}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,o*r,e,1.5)}})}function Zd(n,t,e){return Aa(512,(i,s)=>{const r=or(t*31+n.charCodeAt(2)),o=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let c=0;c<t;c++)i.fillStyle=Ca(n,(r()-.5)*.05),i.fillRect(a*o+2,c*o+2,o-4,o-4)})}function Xx(){return Aa(512,(n,t)=>{const e=or(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,r=t/i;for(let o=0;o<i;o++){const a=o%2?s/2:0;for(let c=-s;c<t+s;c+=s)n.fillStyle=Ca("#9b958c",(e()-.5)*.08),n.fillRect(c+a+1.5,o*r+1.5,s-3,r-3)}})}function qx(){return Aa(512,(n,t)=>{const e=or(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=Ca("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}const Jd={paving:Xx,grass:qx,oak:()=>Kd("#c7a47c"),walnut:()=>Kd("#94705a"),tile:()=>Zd("#d5dade",4,"#aab0b8"),stone:()=>Zd("#a2a7ae",3,"#7c828b")},Oo=new Map;function Yx(n){const t=Jd[n]?n:"oak";return Oo.has(t)||(Oo.set(t,new xi({map:Jd[t](),roughness:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"?.95:.75})),Mu.add(Oo.get(t))),Oo.get(t)}function Kx(n,t){const e=new Ui(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let o=0;o<i.count;o++)s.setXY(o,i.getX(o)/Yd,i.getZ(o)/Yd);const r=new de(e,Yx(t));return r.receiveShadow=!0,r}const Js=.2,Of=.1,jd=.14,qs=1e-4,Qd=.15,th=.05,Zx=.28,Sr=n=>Math.round(n*1e3);function Jx(n){const t=new Map,e=(a,c)=>{const u=`${a}:${Sr(c)}`;return t.has(u)||t.set(u,{axis:a,c,edges:[],openings:[]}),t.get(u)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const c=a.from[1]===a.to[1],u=c?`x:${Sr(a.from[1])}`:`z:${Sr(a.from[0])}`,l=t.get(u);if(!l)continue;const h=c?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];l.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const c=[...new Set([...a.edges,...a.openings].flatMap(l=>[Sr(l.a),Sr(l.b)]))].sort((l,h)=>l-h).map(l=>l/1e3),u=[];for(let l=0;l<c.length-1;l++){const h=(c[l]+c[l+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:c[l],b:c[l+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},g=u[u.length-1];g&&Math.abs(g.b-f.a)<qs&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:u.push(f)}u.forEach((l,h)=>{l.freeA=!(u[h-1]&&Math.abs(u[h-1].b-l.a)<qs),l.freeB=!(u[h+1]&&Math.abs(u[h+1].a-l.b)<qs)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",r=a=>(a.kind==="exterior"?Js:Of)/2,o=(a,c)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-c)<qs&&u.a-qs<=a.c&&a.c<=u.b+qs);for(const a of i)a.extA=a.freeA?Math.max(0,...o(a,a.a).map(r)):0,a.extB=a.freeB?Math.max(0,...o(a,a.b).map(r)):0;return i}function jx(n){const t=[];for(const{x:i,z:s,w:r,d:o}of n){const a=[[i,s,i+r,s,"h",-1],[i,s+o,i+r,s+o,"h",1],[i,s,i,s+o,"v",-1],[i+r,s,i+r,s+o,"v",1]];for(const[c,u,l,h,d,f]of a){const g=d==="h"?u:c;let _=[[d==="h"?c:u,d==="h"?l:h]];for(const m of n){if(!(d==="h"?f<0?Math.abs(m.z+m.d-g)<1e-6:Math.abs(m.z-g)<1e-6:f<0?Math.abs(m.x+m.w-g)<1e-6:Math.abs(m.x-g)<1e-6))continue;const[b,P]=d==="h"?[m.x,m.x+m.w]:[m.z,m.z+m.d];_=_.flatMap(([M,R])=>[[M,Math.min(R,b)],[Math.max(M,P),R]].filter(([w,O])=>O-w>1e-6))}for(const[m,p]of _)t.push(d==="h"?[m,g,p,g]:[g,m,g,p])}}return t}function Qx(n,t=n.levels[0]){const e=new ke,i=[],s=t.wallHeight,r=Math.min(n.interiorWallHeight,s),o=n.roomParts.filter(x=>x.level===t.id),a=n.openings.filter(x=>x.level===t.id),{minX:c,minZ:u,maxX:l,maxZ:h}=t.bounds;if(t.elevation===0){const x=at(l-c+.7,.3,h-u+.7,ot("#141927",{rough:.9}),{r:.12});W(x,(c+l)/2,-.305,(u+h)/2),x.receiveShadow=!0,e.add(x)}else{const x=ot("#1d2232",{rough:.9});for(const S of o){const I=at(S.w+Js,sa-.01,S.d+Js,x,{r:0});W(I,S.x+S.w/2,-sa,S.z+S.d/2),I.receiveShadow=!0,e.add(I)}}for(const x of o){const S=Kx(x,x.floor);S.userData={kind:"room",id:x.id},i.push(S),e.add(S)}const d=new ui({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:li}),f=r+.06;for(const x of new Set(o.filter(S=>S.active===!1).map(S=>S.id))){const S=o.filter(I=>I.id===x);for(const I of S){const F=new de(new Ui(I.w,I.d),d);F.rotation.x=-Math.PI/2,F.position.set(I.x+I.w/2,f+.002,I.z+I.d/2),F.renderOrder=5,e.add(F)}for(const[I,F,k,L]of jx(S)){const B=Math.hypot(k-I,L-F),C=new de(new Ui(B,f),d);C.position.set((I+k)/2,f/2+.002,(F+L)/2),F===L?C.rotation.y=0:C.rotation.y=Math.PI/2,C.renderOrder=5,e.add(C)}}const g=ot("#e7e3db",{rough:.95}),_=ot("#262b3a",{rough:.8}),m=[g,g,_,g,g,g],p=new ui({colorWrite:!1,depthWrite:!1}),b=new xi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),P=ot("#2c3142",{rough:.6}),M=(x,S,I,F,k,L,B=m,C=e)=>{const U=I-S,N=x.axis==="x"?new $n(U,k-F,L):new $n(L,k-F,U),V=new de(N,B),z=(S+I)/2;return V.position.set(x.axis==="x"?z:x.c,(F+k)/2,x.axis==="x"?x.c:z),V.castShadow=V.receiveShadow=!0,C.add(V),V},R=new Map,w=(x,S)=>{const I=`${x},${S}`;if(!R.has(I)){const F={nx:x,nz:S,tall:new ke,curb:new ke,near:null,up:1};e.add(F.tall,F.curb),R.set(I,F)}return R.get(I)},O=o.filter(x=>!x.outdoor);for(const x of Jx({roomParts:O,openings:a})){const S=x.kind==="exterior",I=S?Js:Of,F=x.a-x.extA,k=x.b+x.extB,L=x.opening?.type;let B=e;if(S&&L!=="open"){const U=(N,V)=>{const z=M(x,F,k,N,V,I+.02,p,e);z.receiveShadow=!1};L==="window"?(U(0,x.opening.sill),U(Math.min(x.opening.head,s),s+.05)):U(0,s+.05)}if(S){const U=w(x.axis==="z"?-x.inside:0,x.axis==="x"?-x.inside:0);L!=="door"&&M(x,F,k,0,jd,I,m,U.curb),B=U.tall}if(L==="door"||L==="open")continue;const C=S?s:r;if(L==="window"&&S){const{sill:U,head:N}=x.opening;M(x,F,k,0,U,I,m,B),M(x,F,k,Math.min(N,s),s,I,m,B);const V=M(x,F,k,U,N,.03,b,B);V.castShadow=!1;const z=.05,it=[[F,F+z,U,N],[k-z,k,U,N],[F,k,U,U+z],[F,k,N-z,N]];k-F>1.2&&it.push([(F+k)/2-z/2,(F+k)/2+z/2,U,N]);for(const[rt,Lt,Dt,$t]of it)M(x,rt,Lt,Dt,$t,.07,P,B);continue}L!=="window"&&(M(x,F,k,0,C,I,m,B),!S&&r<s&&(M(x,F,k,r,s,.04,p).receiveShadow=!1))}for(const x of O){const S=new de(new $n(x.w+Js,.06,x.d+Js),p);S.position.set(x.x+x.w/2,s+.03,x.z+x.d/2),S.castShadow=!0,e.add(S)}const y=jd/s,v=x=>{const S=x.up===0;x.curb.visible=S,x.tall.visible=!S,x.tall.scale.y=y+(1-y)*x.up*x.up*(3-2*x.up)};return{group:e,floors:i,glass:b,view(x,S){for(const I of R.values()){const F=I.nx*x+I.nz*S;I.near===null?(I.near=F>Qd,I.up=I.near?0:1,v(I)):I.near=F>Qd+(I.near?-th:th)}},update(x){let S=!1,I=!1;for(const F of R.values()){const k=F.near?0:1;if(F.up===k)continue;const L=x/Zx;F.up=k>F.up?Math.min(k,F.up+L):Math.max(k,F.up-L),v(F),F.up===k?I=!0:S=!0}return S?"moving":I?"stopped":null}}}const ds="#a98459",Ys="#5a4334",ts="#eceae5",wn="#1b1c21",wr="#9a9fa8",cn=(...n)=>{const t=new ke;return t.add(...n.flat().filter(Boolean)),t};function ea(n,t=.75){return`#${new Jt(n).multiplyScalar(t).getHexString()}`}function Ei(n,t,e,i,s=.06,r=.022){const o=[];for(const a of[-1,1])for(const c of[-1,1])o.push(W(re(r,r*.8,e,i,10),a*(n/2-s),0,c*(t/2-s)));return o}function eh(n,t,e,i){const s=ot(e,{rough:1}),r=ot(ea(e,.82),{rough:1}),o=.2,a=n-o*2,c=[...Ei(n,t,.1,ot(wn,{rough:.5}),.08),W(at(n,.2,t,r,{r:.05}),0,.1,0),W(at(a,.52,.24,r,{r:.09}),0,.3,-t/2+.12)];for(const l of[-1,1])c.push(W(at(o,.36,t,r,{r:.08}),l*(n/2-o/2),.3,0));const u=a/i;for(let l=0;l<i;l++){const h=-a/2+u*(l+.5);c.push(W(at(u-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const d=W(at(u-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);d.rotation.x=-.14,c.push(d)}return cn(c)}function nh(n=wn){const t=ot(n,{rough:.7}),e=W(at(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,cn(...Ei(.42,.42,.44,t,.04,.015),W(at(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function hs(n,t,e,i,s,r){const o=[];for(let a=1;a<s;a++)o.push(W(at(.008,t,.006,r,{r:0}),-n/2+n/s*a,e,i));return o}const kf={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=cn(W(at(n[0],.016,n[1],ot(t,{rough:1}),{r:.006}),0,0,0),W(at(n[0]-.24,.018,n[1]-.24,ot(ea(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=eh(n,.95,t,n>2?3:2),i=W(at(.36,.36,.12,ot("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return eh(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=ot(ds,{rough:.6});return cn(W(at(n,.04,.58,t,{r:.015}),0,.36,0),W(at(n-.16,.02,.44,ot(wn,{rough:.5}),{r:.008}),0,.14,0),...Ei(n,.58,.36,ot(wn,{rough:.5}),.07,.015),W(at(.24,.035,.17,ot("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),W(re(.05,.04,.09,ot(ts,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new xi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return cn(W(at(n,.36,.4,ot(Ys,{rough:.6}),{r:.015}),0,.1,0),...Ei(n,.4,.1,ot(wn),.08,.015),...hs(n,.3,.13,.2,3,ot(wn)),W(at(t+.03,e+.03,.035,ot(wn,{rough:.4}),{r:.008}),0,.72,-.15),W(at(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),W(at(.5,.07,.09,ot("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return cn(W(at(n,.36,.4,ot(Ys,{rough:.6}),{r:.015}),0,.1,0),...Ei(n,.4,.1,ot(wn),.08,.015),...hs(n,.3,.13,.2,3,ot(wn)))},sideboard({width:n=1.6}){return cn(...Ei(n,.42,.16,ot(wn),.07,.015),W(at(n,.6,.42,ot(ds,{rough:.6}),{r:.015}),0,.16,0),...hs(n,.54,.19,.21,4,ot(Ys)),W(re(.07,.05,.26,ot("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),W(at(.3,.05,.2,ot("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=ot("#b48d63",{rough:.55}),s=cn(W(at(n,.05,.95,i,{r:.02}),0,.71,0),...Ei(n,.95,.71,ot(wn,{rough:.5}),.1,.028),W(re(.16,.1,.07,ot(ts,{rough:.4})),0,.76,0)),r=Math.ceil(t/2);for(let o=0;o<t;o++){const a=o<r?1:-1,c=o<r?o:o-r,u=o<r?r:t-r,l=nh("#2b2e37");l.position.set(-n/2+n/u*(c+.5),0,a*(.95/2+.12)),l.rotation.y=a>0?Math.PI:0,s.add(l)}return s},island({width:n=2,stools:t=3}){const e=cn(W(at(n-.12,.88,.62,ot("#39424f",{rough:.7}),{r:.015}),0,0,-.04),W(at(n,.05,.86,ot("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(cn(W(re(.16,.16,.012,ot(wn,{rough:.4})),s,0,.62),W(re(.015,.015,.64,ot(wr,{rough:.3,metal:.8}),10),s,0,.62),W(re(.17,.15,.05,ot("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=ot("#e4e1da",{rough:.6}),i=ot("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),r=cn(W(at(n,.86,.6,e,{r:.008}),0,0,0),...hs(n,.78,.06,.3,s,i),W(at(n+.02,.04,.63,ot("#33363d",{rough:.35}),{r:.008}),0,.86,.005),W(at(.58,.012,.5,ot("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),W(at(.5,.012,.38,ot(wr,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),W(re(.015,.015,.24,ot(wr,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&r.add(W(at(n,.72,.35,e,{r:.008}),0,1.48,-.125),...hs(n,.66,1.51,.05,s,i),W(at(.7,.1,.42,ot("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),r},fridge(){const n=ot("#c5c9d0",{rough:.35,metal:.5});return cn(W(at(.7,1.92,.68,n,{r:.025}),0,0,0),W(at(.66,.008,.005,ot("#7c8088"),{r:0}),0,1.25,.34),W(at(.02,.5,.03,ot("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),W(at(.02,.4,.03,ot("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=ot("#f1efea",{rough:1}),s=cn(W(at(n+.1,.26,2.1+.04,ot(Ys,{rough:.7}),{r:.03}),0,.04,0),W(at(n+.16,1.02,.1,ot(ea(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),W(at(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),W(at(n+.05,.13,2.1*.63,ot(t,{rough:1}),{r:.06}),0,.4,2.1*.17),W(at(n+.06,.05,.3,ot(ea(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const r of[-1,1]){const o=W(at(n/2-.14,.13,.42,i,{r:.06}),r*n/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return cn(W(at(.46,.44,.4,ot(ds,{rough:.6}),{r:.015}),0,.06,0),...Ei(.46,.4,.06,ot(wn),.06,.014),W(at(.4,.006,.005,ot(Ys),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=cn(...Ei(n,.45,.1,ot(wn),.06,.015),W(at(n,.74,.45,ot(ts,{rough:.6}),{r:.015}),0,.1,0),W(re(.09,.07,.18,ot("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(W(at(n-.06,.006,.005,ot("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=or(Math.round(n*1e3)),e=[ot("#3f7d52",{rough:.9}),ot("#4f9462",{rough:.9}),ot("#35694a",{rough:.9})],i=cn(W(re(.17,.12,.3,ot("#d7d0c4",{rough:.8})),0,0,0),W(re(.15,.15,.02,ot("#3a2c22",{rough:1})),0,.285,0),W(re(.015,.02,n*.55,ot("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let r=0;r<s;r++){const o=r/(s-1),a=.5+o*(n-.62),c=.28*Math.sin(Math.PI*(.25+o*.7)),u=t()*Math.PI*2,l=new de(new gu(.13+t()*.1,1),e[r%3]);l.position.set(Math.cos(u)*c*t(),a,Math.sin(u)*c*t()),l.scale.y=.75+t()*.3,i.add(l)}return i},vanity({width:n=1}){const t=new xi({color:"#b9c7dc",roughness:.12,metalness:.9});return cn(W(at(n,.62,.48,ot(ds,{rough:.6}),{r:.012}),0,.2,0),...hs(n,.56,.23,.24,2,ot(Ys)),W(at(n+.03,.04,.5,ot(ts,{rough:.25}),{r:.012}),0,.82,0),W(re(.19,.15,.1,ot(ts,{rough:.2})),0,.86,.02),W(re(.012,.012,.2,ot(wr,{rough:.2,metal:.9}),10),0,.86,-.18),W(at(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return cn(W(at(1.7,.56,.78,ot(ts,{rough:.25}),{r:.1}),0,0,0),W(at(1.5,.02,.58,ot("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),W(re(.014,.014,.2,ot(wr,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=ot(ts,{rough:.25}),t=W(re(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=W(re(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,cn(W(at(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4}){const t=nh("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,cn(W(at(n,.04,.65,ot(ds,{rough:.55}),{r:.012}),0,.72,0),...Ei(n,.65,.72,ot(wn),.06,.02),W(at(.56,.34,.025,ot(wn,{rough:.3}),{r:.008}),0,.86,-.18),W(at(.2,.1,.12,ot(wn),{r:.008}),0,.76,-.18),t)},wardrobe({width:n=1.6,height:t=2.1}){return cn(W(at(n,t,.6,ot(ts,{rough:.6}),{r:.015}),0,0,0),...hs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),ot("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=or(Math.round(n*100+t*7)),i=ot(ds,{rough:.6}),s=cn(W(at(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(W(at(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const r=Math.round(t/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){const c=(t-.03)*(a/r);if(s.add(W(at(n,.03,.32,i,{r:0}),0,c,0)),a===r)break;let u=-n/2+.06;for(;u<n/2-.12;){const l=.03+e()*.04,h=.2+e()*.1;s.add(W(at(l,h,.2,ot(o[Math.floor(e()*o.length)],{rough:.9}),{r:0}),u+l/2,c+.03,0)),u+=l+.004,e()<.12&&(u+=.12)}}return s},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,r=t/i,o=ot("#d9d4cb",{rough:.9}),a=ot(ds,{rough:.6}),c=new ke;for(let f=0;f<i;f++){const g=t/2-r*(f+.5);c.add(W(at(n,s*f+s-.03,r,o,{r:0}),0,0,g)),c.add(W(at(n+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const u=ot(wn,{rough:.5}),l=Math.atan2(e,t),h=Math.hypot(e,t),d=W(at(.04,.04,h,u,{r:.015}),n/2-.03,e/2+.9,0);d.rotation.x=l,c.add(d);for(const f of[.1,.5,.9])c.add(W(at(.025,.9,.025,u,{r:0}),n/2-.03,e*f,t/2-t*f));return c}},pa=Object.keys(kf);function ty(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];default:return[.6,.6]}}function ey(n){const t=new ke;for(const e of n){const i=kf[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=Xi.degToRad(e.rot||0);const r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),t.add(s)}return t}const ml=n=>n==null?[]:Array.isArray(n)?n:[n],gl=n=>n.split(".")[1]||"",ny=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),iy={s:1,sec:1,min:60,h:3600};function ih(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function sy(n){const t=un(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},r=new Map;for(const[m,p]of Object.entries(s))p?.device_id&&r.set(p.device_id,[...r.get(p.device_id)||[],m]);const o=m=>s[m]?.device_id?r.get(s[m].device_id)||[]:[],a=m=>s[m]?.translation_key,c=new Map,u=Object.keys(i).filter(m=>m.startsWith("automation.")),l=await Promise.all(u.map(m=>t.callWS?.({type:"automation/config",entity_id:m}).then(p=>[m,p?.config],()=>[m,null])));let h=null;if(l.some(([,m])=>m&&JSON.stringify(m).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(m=>[m.id,m.entity_id]))}catch{h=new Map}const f=m=>typeof m!="string"?null:m.includes(".")?m:h?.get(m)||null,g=m=>ml(m).map(f).filter(Boolean),_=(m,p)=>{const b=m.action??m.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...g(m.target?.entity_id),...g(m.entity_id),...g(m.data?.entity_id)].includes(p):m.type==="turn_off"&&f(m.entity_id)===p};for(const[m,p]of l){if(!p)continue;const b=ml(p.actions??p.action).filter(P=>P&&P.enabled!==!1);for(const P of ml(p.triggers??p.trigger)){if(!P||P.enabled===!1)continue;const M=P.trigger??P.platform;if(M==="state"&&String(P.to)==="on"||M==="device"&&P.type==="turned_on")for(const w of g(P.entity_id)){const O=b.findIndex(x=>_(x,w));if(O<0)continue;const y=ih(P.for);let v=null;if(y)v={mode:"for",delay:y};else{const x=b.slice(0,O).filter(S=>S.delay!=null).reduce((S,I)=>S+(ih(I.delay)??NaN),0);x>0&&(v={mode:"delay",delay:x})}v&&c.set(w,[...c.get(w)||[],{...v,automation:m,name:i[m]?.attributes?.friendly_name||p.alias||m}])}}}for(const m of n.lights){const p=m.link?.service==="homeassistant"?m.link.id:null;if(!p)continue;const b=o(p),P=gl(p),M=(x,S)=>b.find(I=>a(I)===x)||(i[S]?S:null),R={entity:p,autos:c.get(p)||[]},w=M("auto_off_at",`sensor.${P}_auto_off_at`);w&&(R.tplink={at:w,enabled:M("auto_off_enabled",`switch.${P}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${P}_turn_off_in`)});const O=b.filter(x=>x.startsWith("number.")&&/timer|countdown/i.test(`${x} ${s[x]?.name||""}`)),y=(x,S)=>{let I=0;for(;I<x.length&&x[I]===S[I];)I++;return I},v=O.sort((x,S)=>y(gl(S),P)-y(gl(x),P))[0];v&&(R.countdown=v),(R.tplink||R.countdown||R.autos.length)&&e.set(m.id,R)}return e}function ry(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!ny(s))return null;const r=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const c=Date.parse(t[n.tplink.at]?.state),u=Number(t[n.tplink.minutes]?.state);c>e&&r.push({ends:c,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const c=t[n.countdown],u=Number(c?.state)*(iy[c?.attributes?.unit_of_measurement]||1);if(u>0){const l=Date.parse(c.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),l>e&&r.push({ends:l,total:d,how:"Timer"})}}for(const c of n.autos){const u=t[c.automation];if(!u||u.state!=="on")continue;let l=null;if(c.mode==="for")l=Date.parse(s.last_changed)+c.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(l=h+c.delay*1e3)}l>e&&r.push({ends:l,total:c.delay,how:c.name})}if(!r.length)return null;const o=r.sort((c,u)=>c.ends-u.ends)[0],a=(o.ends-e)/1e3;return{left:a,total:Math.max(o.total,a),how:o.how}}function Bf(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function oy(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=r=>String(r).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function vl(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function ay(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const r=new Map;let o=!1;const a=async()=>{try{s=await sy(n)}catch{s=new Map}o||t?.(s)};a();const c=setInterval(a,600*1e3),u=setInterval(()=>{const l=un()?.states;if(!l||!s.size)return;const h=new Map;for(const[d,f]of s){const g=ry(f,l,Date.now(),r);g&&h.set(d,g)}e?.(h)},i);return()=>{o=!0,clearInterval(u),clearInterval(c)}}const ko=128,ly=.024;function cy(){const n=document.createElement("canvas");n.width=n.height=ko;const t=n.getContext("2d"),e=new Es(n);e.colorSpace=vn;const i=new fa(new Yr({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(ly),i.renderOrder=11,i.visible=!1;let s="";function r(o){const a=Math.max(0,Math.min(1,o.left/(o.total||o.left||1))),c=Bf(o.left),u=o.left<60,l=`${c}|${Math.round(a*240)}|${u}`;if(l===s)return!1;s=l;const h=ko/2;return t.clearRect(0,0,ko,ko),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=u?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${c.length>3?30:36}px system-ui, sans-serif`,t.fillText(c,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:r}}const uy=new URL("media/tv-film.mp4",document.baseURI).href;class dy{constructor(){const t=document.createElement("video");t.src=uy,t.muted=!0,t.loop=!0,t.playsInline=!0,t.preload="auto",t.crossOrigin="anonymous",this.video=t,this.texture=new vm(t),this.texture.colorSpace=vn,this.color=new Jt("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const e=()=>{this.fresh=!0,this.playing&&(this.cb=t.requestVideoFrameCallback?.(e))};this.onFrame=e}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const t=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||t-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=t,t>this.sampleAt&&this.video.readyState>=2){this.sampleAt=t+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,r=0,o=0;for(let c=0;c<i.length;c+=4)s+=i[c],r+=i[c+1],o+=i[c+2];const a=i.length/4;this.color.setRGB(s/a/255,r/a/255,o/a/255,vn).multiplyScalar(1.6)}catch{}}return!0}}const Er=[[2200,new Jt("#ff9438")],[3e3,new Jt("#ffbd7a")],[4200,new Jt("#ffe2c2")],[6500,new Jt("#dfe9ff")]];function hy(n,t=new Jt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<Er.length-1;i++){const[s,r]=Er[i],[o,a]=Er[i+1];if(e<=o)return t.copy(r).lerp(a,(e-s)/(o-s))}return t.copy(Er[Er.length-1][1])}function na(n,t=new Jt){return n.color?t.set(n.color):hy(n.temp,t)}const zi="#23262e";function Ue(){return new xi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ks(n,t){const e=new Af(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function gn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:r=0}={}){const o=new ba(16777215,0,i,2);return o.position.set(s,t,r),e&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=n,o.userData.canShadow=o.castShadow,o}const fy={ceiling(n,t){const e=n.y??t-.14;return{parts:[W(re(.012,.012,t-e-.05,ot(zi),8),0,e+.05,0)],glow:[W(re(.27,.27,.055,Ue(),40),0,e,0)],lights:[Ks(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new de(new is(.17,32,20),Ue());return i.position.set(0,e,0),{parts:[W(re(.006,.006,t-e-.15,ot(zi),6),0,e+.15,0),W(re(.04,.05,.05,ot(zi,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Ks(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>W(re(.055,.045,.1,Ue(),20),s,e-.05,0));return{parts:[W(at(.95,.03,.05,ot(zi,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Ks(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=re(.14,.19,.3,Ue(),32);return{parts:[W(re(.15,.16,.025,ot(zi,{rough:.4,metal:.5})),0,0,0),W(re(.011,.011,1.3,ot(zi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[W(t,0,1.28,0)],lights:[gn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[W(re(.065,.075,.02,ot(zi,{rough:.4,metal:.5})),0,t,0),W(re(.01,.01,.18,ot(zi,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[W(re(.085,.125,.17,Ue(),28),0,t+.18,0)],lights:[gn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let r=0;r<i;r++){const o=-e/2+e/i*(r+.5);s.push(gn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[W(at(e,.022,.022,Ue(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=ot("#c9a25a",{rough:.28,metal:.85}),s=Ue(),r=[W(re(.008,.008,t-e-.12,i,8),0,e+.12,0),W(re(.07,.03,.06,i,20),0,t-.06,0),W(new de(new is(.075,24,16),i),0,e+.05,0),W(re(.02,.05,.12,i,16),0,e-.1,0)],o=new de(new mi(.4,.008,8,64),i);o.rotation.x=Math.PI/2,r.push(W(o,0,e-.02,0));const a=[],c=6;for(let u=0;u<c;u++){const l=u/c*Math.PI*2,h=Math.cos(l)*.4,d=Math.sin(l)*.4,f=at(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-l,r.push(W(f,0,e+.03,0)),r.push(W(re(.028,.02,.05,i,14),h,e+.03,d));const g=new de(new is(.038,16,12),s);g.scale.y=1.35,a.push(W(g,h,e+.12,d))}for(let u=0;u<12;u++){const l=(u+.5)/12*Math.PI*2,h=new de(new vu(.022),s);h.scale.y=1.8,a.push(W(h,Math.cos(l)*.4,e-.09,Math.sin(l)*.4))}return{parts:r,glow:a,lights:[gn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=ot("#b8925a",{rough:.35,metal:.75});return{parts:[W(at(.07,.16,.02,e,{r:.006}),0,t-.08,.11),W(at(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[W(re(.05,.05,.2,Ue(),24),0,t-.1,.2)],lights:[gn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),gn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let r=0;r<i;r++){const o=-e/2+e/i*(r+.5);s.push(gn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:o,z:.35}))}return{parts:[W(at(e,.045,.04,ot("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[W(at(e-.02,.014,.012,Ue(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=ot("#1d1f24",{rough:.45,metal:.4}),r=Math.max(2,Math.round(i/.55)),o=[W(at(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let l=0;l<r;l++){const h=-i/2+i/r*(l+.5);o.push(W(re(.008,.008,.05,s,8),h,e-.085,0)),o.push(W(re(.035,.04,.12,s,18),h,e-.2,0)),a.push(W(re(.03,.03,.006,Ue(),18),h,e-.206,0))}const c=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let l=0;l<c;l++){const h=-i/2+i/c*(l+.5),d=Ks((n.intensity??18)/c,e-.22);d.position.x=h,d.target.position.x=h,l>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:o,glow:a,lights:u,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(gn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[W(at(i,.02,.07,ot("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[W(at(i-.02,.008,.05,Ue(),{r:.002}),0,e-.026,0)],lights:r,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(gn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[W(at(i,.1,.035,ot("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),W(at(i,.02,.16,ot("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[W(at(i-.04,.012,.012,Ue(),{r:.003}),0,e+.03,-.02)],lights:r,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=ot("#2b2e33",{rough:.55,metal:.35});return{parts:[W(re(.05,.06,.5,e,20),0,t,0),W(re(.075,.075,.025,e,24),0,t+.58,0)],glow:[W(re(.052,.052,.08,Ue(),20),0,t+.5,0)],lights:[gn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[W(re(.065,.065,.012,ot("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[W(re(.047,.047,.006,Ue(),24),0,e-.017,0)],lights:[Ks(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=ot("#b8925a",{rough:.3,metal:.8}),s=at(.02,.02,.14,i,{r:.006});return{parts:[W(at(.06,.08,.015,i,{r:.006}),0,t-.04,.11),W(s,0,t-.01,.18),W(at(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[W(at(e-.04,.006,.03,Ue(),{r:.002}),0,t-.021,.255)],lights:[gn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[W(at(.12,.07,.015,ot("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[W(at(.09,.012,.01,Ue(),{r:.003}),0,t-.026,.118)],lights:[gn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[W(re(.075,.075,.012,ot("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[W(re(.055,.055,.014,Ue(),24),0,t+.001,0)],lights:[gn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=ot("#1f2125",{rough:.5,metal:.4}),i=re(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[W(at(.06,.16,.02,e,{r:.006}),0,t-.08,.11),W(at(.03,.03,.1,e,{r:.006}),0,t+.02,.16),W(at(.17,.02,.17,e,{r:.004}),0,t-.3,.27),W(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,r])=>W(at(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+r*.078))],glow:[W(at(.13,.22,.13,Ue(),{r:.01}),0,t-.27,.27)],lights:[gn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=ot("#1d1f24",{rough:.5}),s=[W(re(.12,.12,.025,i,28),0,t-.025,0)],r=[],o=Ue(),a=[0,.18,.08,.26,.12];return a.forEach((c,u)=>{const l=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(l)*h,f=Math.sin(l)*h,g=e+.15-c;s.push(W(re(.004,.004,t-g-.07,i,6),d,g+.07,f)),r.push(W(new de(new is(.075,24,16),o),d,g,f))}),{parts:s,glow:r,lights:[gn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new de(new mi(i,.022,12,96),Ue());s.rotation.x=Math.PI/2;const r=[];for(let o=0;o<3;o++){const a=o/3*Math.PI*2;r.push(W(re(.003,.003,t-e,ot("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:r,glow:[W(s,0,e,0)],lights:[gn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=ot("#2a2c30",{rough:.45,metal:.5}),i=new ke;i.add(W(at(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(W(at(.2,.13,.01,Ue(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],r=Ks(n.intensity??14,t-.1);return r.position.z=.3,r.target.position.set(0,0,3.2),{parts:[W(at(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[r],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=ot("#eceef0",{rough:.35}),i=ot("#18191d",{rough:.6}),s=new de(new mi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const r=new de(new mi(.045,.008,8,40),Ue());return{parts:[W(at(.24,.36,.1,e,{r:.03}),0,t-.18,.16),W(at(.19,.3,.004,i,{r:.02}),0,t-.15,.211),W(s,.17,t-.06,.16),W(at(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[W(r,0,t+.02,.215)],lights:[gn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){const t=ot(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=ot("#1b2633",{rough:.08,metal:.4}),i=ot("#141518",{rough:.8}),s=ot("#b9bdc3",{rough:.3,metal:.85}),r=[W(at(1.86,.5,4.6,t,{r:.16}),0,.2,0),W(at(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),W(at(1.5,.06,2,t,{r:.03}),0,1.11,-.3),W(at(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),W(at(1.66,.12,.04,ot("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),W(at(1.66,.06,.04,ot("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const c of[-1,1]){for(const u of[-1,1]){const l=re(.34,.34,.24,i,28);l.geometry.translate(0,-.12,0),l.rotation.z=Math.PI/2,r.push(W(l,c*.82,.34,u*1.45));const h=re(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,r.push(W(h,c*.95,.34,u*1.45))}r.push(W(at(.08,.06,.2,t,{r:.02}),c*.95,.78,.55))}const o=at(.02,.09,.14,Ue(),{r:.01}),a=at(1.2,.015,.02,Ue(),{r:.006});return{parts:r,glow:[W(o,-.935,.66,-1.5),W(a,0,.74,.7)],lights:[gn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=ot(n.color||"#d8cbb8",{rough:.95}),r=re(.014,.014,e+.2,ot("#2a2b2f",{rough:.4,metal:.6}),10);r.geometry.translate(0,-(e+.2)/2,0),r.rotation.z=Math.PI/2;const o=u=>{const l=new ke,h=8,d=e/2/h;for(let f=0;f<h;f++){const g=(f+.5)*d*-u;l.add(W(at(d*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return l.position.x=u*e/2,l.userData.anim=!0,l},a=o(-1),c=o(1);return{parts:[W(r,0,i+.02,.2),a,c],glow:[],lights:[],cover:u=>{const l=1-.82*u;a.scale.x=l,c.scale.x=l},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=ot("#e6e4df",{rough:.5}),r=ot("#d9d7d1",{rough:.55}),o=.06,a=Math.max(1,Math.round(i/o)),c=new ke;c.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=W(at(t,o-.008,.02,r,{r:.006}),0,e-.18-(h+1)*o,.2);u.push(d),c.add(d)}const l=W(at(t,.035,.03,s,{r:.008}),0,0,.2);return c.add(l),{parts:[W(at(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),W(at(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),W(at(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),c],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,g)=>{f.visible=g<d}),l.position.y=e-.18-d*o-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[W(at(.085,.125,.012,ot("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[W(at(.032,.062,.014,Ue(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=ot("#3a3d44",{rough:.6});return{parts:[W(at(.075,.12,.012,ot("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),W(at(.03,.028,.004,e,{r:.003}),0,t+.014,.118),W(at(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[W(at(.012,.012,.006,Ue(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=ot("#9aa0a8",{rough:.35,metal:.7}),s=new ke;for(let r=0;r<4;r++){const o=W(at(.62,.012,.13,ot("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new ke;a.add(o),a.rotation.y=r*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[W(re(.012,.012,t-e-.12,i,8),0,e+.12,0),W(re(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[W(new de(new is(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ue()),0,e+.04,0)],lights:n.hasLight===!1?[]:[gn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=ot("#1c1e22",{rough:.55}),r=ot("#2c3036",{rough:.45,metal:.3}),o=(_,m,p,b,P)=>{const M=new de(_,m);return M.position.set(p,b,P),M},a=(_,m,p,b=r)=>o(new mi(_,m,6,48),b,0,e,p),c=o(new Xn(i,i,.11,48,1,!0),s,0,e,0);c.rotation.x=Math.PI/2,c.material=s.clone(),c.material.side=li;const u=_=>Array.from({length:8},(m,p)=>{const b=o(new Xn(.0025,.0025,i*2-.01,4),r,0,e,_);return b.rotation.z=p*Math.PI/8,b}),l=o(new Xn(.065,.075,.07,28),s,0,e,-.085);l.rotation.x=Math.PI/2;const h=o(new Xn(.035,.035,.008,24),ot("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const d=new ke;for(let _=0;_<3;_++){const m=new ke;m.add(W(at(.12,.075,.006,ot("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),m.rotation.z=_*Math.PI*2/3,d.add(m)}d.position.set(0,e,.012);const f=_=>W(at(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),g=_=>{const m=o(new Xn(.026,.026,.02,20),r,_,e,0);return m.rotation.z=Math.PI/2,m};return{parts:[W(at(.38,.035,.2,s,{r:.016}),0,t,-.01),W(re(.022,.022,.014,r,20),.12,t+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),c,l,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=ot(zi,{rough:.5,metal:.3}),e=new ke;for(let i=0;i<3;i++){const s=new ke;s.add(W(at(.16,.06,.01,ot("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[W(re(.16,.18,.03,t,24),0,0,0),W(re(.015,.015,.97,t,8),0,.03,0),W(re(.07,.07,.12,t,20),0,1,0),W(new de(new mi(.2,.008,6,40),t),0,1.05,.09),e],glow:[W(at(.02,.02,.01,Ue()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new xi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new dy;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[W(at(e+.03,e*.58,.04,ot("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[W(at(.3,.02,.18,ot("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),W(at(.06,.03,.03,ot("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[W(at(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?1.1:.3,lights:[gn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[W(at(e,.065,.12,ot("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),W(at(e-.04,.045,.004,ot("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[W(at(.05,.008,.004,Ue(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=ot("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[W(re(.11,.12,.02,e,20),0,0,0),W(re(.012,.012,t-.1,e,8),0,.02,0)],W(at(.14,.2,.13,e,{r:.015}),0,t-.1,0),W(re(.045,.045,.006,ot("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),W(re(.018,.018,.006,ot("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[W(at(.012,.012,.004,Ue()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return sh(n,"#9cc8ff")},fridge(){const n=ot("#c5c9d0",{rough:.35,metal:.5}),t=ot("#70747c",{metal:.7,rough:.3});return{parts:[W(at(.7,1.92,.68,n,{r:.025}),0,0,0),W(at(.66,.008,.005,ot("#7c8088"),{r:0}),0,1.25,.34),W(at(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),W(at(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[W(at(.06,.02,.006,Ue(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return sh(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[W(at(.07,.05,.025,ot("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[W(at(.012,.012,.004,Ue(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},bike(){const n=ot("#2b3038",{rough:.35,metal:.6}),t=ot("#15171b",{rough:.8}),e=ot("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,r=.57,o=(w,O,y=.022,v=n)=>{const x=new $(0,w[0],w[1]),S=new $(0,O[0],O[1]),I=new de(new Xn(y,y,x.distanceTo(S),12),v);return I.position.copy(x).add(S).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new $(0,1,0),S.clone().sub(x).normalize()),I},a=w=>{const O=[],y=new de(new mi(i,.03,10,48),t),v=new de(new mi(i-.035,.011,8,48),e);for(const S of[y,v])S.rotation.y=Math.PI/2,S.position.set(0,s,w),O.push(S);for(let S=0;S<8;S++){const I=new de(new Xn(.003,.003,(i-.04)*2,4),e);I.rotation.x=S*Math.PI/8,I.position.set(0,s,w),O.push(I)}const x=new de(new Xn(.03,.03,.1,16),e);return x.rotation.z=Math.PI/2,x.position.set(0,s,w),O.push(x),O},c=[.3,-.05],u=[.8,-.2],l=[.9,.4],h=[.7,.46],d=new de(new Xn(.075,.075,.07,24),ot("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-r);const f=new de(new Xn(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,c[0],c[1]);const g=o([c[0]+.16,c[1]+.03],[c[0]-.16,c[1]-.03],.012,e);g.position.x=.07;const _=Math.atan2(h[1]-c[1],h[0]-c[0]),m=[(c[0]+h[0])/2,(c[1]+h[1])/2],p=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new de(new $n(.09,.4,.085),ot("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,m[0]+p[0]*.9,m[1]+p[1]*.9);const P=new de(new $n(.094,.16,.012),Ue());P.rotation.x=_,P.position.set(0,m[0]+p[0]*1.55,m[1]+p[1]*1.55);const M=W(at(.15,.05,.26,t,{r:.02}),0,.93,-.28),R=new de(new Xn(.014,.014,.62,12),t);return R.rotation.z=Math.PI/2,R.position.set(0,1.02,.34),{parts:[...a(-r),...a(r),d,f,g,b,M,R,o(c,h,.03),o(c,u,.024),o(u,l,.022),o(h,l,.03),o(c,[s,-r],.015),o([u[0]-.03,u[1]-.01],[s,-r],.014),o(h,[s,r],.018),o(u,[.93,-.25],.014,e),o(l,[1.02,.34],.016)],glow:[P],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[W(at(t,t,t,ot("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[W(at(.03,.03,.006,Ue()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function sh(n,t){const r=ot("#eef0f2",{rough:.45}),o=ot("#b9bec7",{rough:.25,metal:.8}),a=ot("#2a2e36",{rough:.5}),c=new ke,u=new xi({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),l=W(new de(new mu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=W(at(.025,.1,.01,ot("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new ke;g.add(f),g.rotation.z=d*Math.PI*2/3,c.add(g)}c.position.set(0,.4,.6/2+.012);const h=new de(new mi(.17,.022,10,40),o);return h.position.set(0,.4,.6/2+.012),{parts:[W(at(.6,.85,.6,r,{r:.03}),0,0,0),W(at(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),W(re(.03,.03,.02,o,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,c],glow:[l,W(at(.03,.012,.006,Ue(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:c,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Tr=null;function py(){if(Tr)return Tr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),Tr=new Es(n),Tr.userData.shared=!0,Tr}const rh=new Jt,oh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class my{constructor(t,e){this.cfg=t,this.id=t.id;const i=fy[t.type](t,e);this.group=new ke,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Xi.degToRad(t.rot||0),this.model=new ke,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const c of[...i.parts,...i.glow])c.parent||(c.position.y-=this.pivotY,c.castShadow=!1,c.receiveShadow=!1,this.model.add(c));this.group.add(this.model),this.glow=i.glow.map(c=>c.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const c of this.glow)c.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new fa(new Yr({map:py(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],oh[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,oh[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const c of this.lights)this.group.add(c),c.target&&this.group.add(c.target);const[s,r,o,a]=i.hit;this.hit=new de(new $n(s,r,o),new ui),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Jt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,na(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=cy(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(rh.set("#5b6b93")),s.color.copy(rh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}const ah=new _i,Bo=new $;class zf extends Rm{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ne(t,3)),this.setAttribute("uv",new Ne(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Pc(e,6,1);return this.setAttribute("instanceStart",new Pi(i,3,0)),this.setAttribute("instanceEnd",new Pi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Pc(e,6,1);return this.setAttribute("instanceColorStart",new Pi(i,3,0)),this.setAttribute("instanceColorEnd",new Pi(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new xm(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),ah.setFromBufferAttribute(e),this.boundingBox.union(ah))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Bo.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bo)),Bo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ht.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Kn.line={uniforms:Ss.merge([Ht.common,Ht.fog,Ht.line]),vertexShader:`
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
		`};class Hf extends xn{constructor(t){super({type:"LineMaterial",uniforms:Ss.clone(Kn.line.uniforms),vertexShader:Kn.line.vertexShader,fragmentShader:Kn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const _l=new Je,lh=new $,ch=new $,An=new Je,Cn=new Je,Si=new Je,xl=new $,yl=new tn,Rn=new Om,uh=new $,zo=new _i,Ho=new Jr,wi=new Je;let Ai,_s;function dh(n,t,e){return wi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),wi.multiplyScalar(1/wi.w),wi.x=_s/e.width,wi.y=_s/e.height,wi.applyMatrix4(n.projectionMatrixInverse),wi.multiplyScalar(1/wi.w),Math.abs(Math.max(wi.x,wi.y))}function gy(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Rn.start.fromBufferAttribute(s,a),Rn.end.fromBufferAttribute(r,a),Rn.applyMatrix4(e);const u=new $,l=new $;Ai.distanceSqToSegment(Rn.start,Rn.end,l,u),l.distanceTo(u)<_s*.5&&t.push({point:l,pointOnLine:u,distance:Ai.origin.distanceTo(l),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function vy(n,t,e){const i=t.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,u=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),h=-t.near;Ai.at(1,Si),Si.w=1,Si.applyMatrix4(t.matrixWorldInverse),Si.applyMatrix4(i),Si.multiplyScalar(1/Si.w),Si.x*=r.x/2,Si.y*=r.y/2,Si.z=0,xl.copy(Si),yl.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=l;d<f;d++){if(An.fromBufferAttribute(c,d),Cn.fromBufferAttribute(u,d),An.w=1,Cn.w=1,An.applyMatrix4(yl),Cn.applyMatrix4(yl),An.z>h&&Cn.z>h)continue;if(An.z>h){const P=An.z-Cn.z,M=(An.z-h)/P;An.lerp(Cn,M)}else if(Cn.z>h){const P=Cn.z-An.z,M=(Cn.z-h)/P;Cn.lerp(An,M)}An.applyMatrix4(i),Cn.applyMatrix4(i),An.multiplyScalar(1/An.w),Cn.multiplyScalar(1/Cn.w),An.x*=r.x/2,An.y*=r.y/2,Cn.x*=r.x/2,Cn.y*=r.y/2,Rn.start.copy(An),Rn.start.z=0,Rn.end.copy(Cn),Rn.end.z=0;const _=Rn.closestPointToPointParameter(xl,!0);Rn.at(_,uh);const m=Xi.lerp(An.z,Cn.z,_),p=m>=-1&&m<=1,b=xl.distanceTo(uh)<_s*.5;if(p&&b){Rn.start.fromBufferAttribute(c,d),Rn.end.fromBufferAttribute(u,d),Rn.start.applyMatrix4(o),Rn.end.applyMatrix4(o);const P=new $,M=new $;Ai.distanceSqToSegment(Rn.start,Rn.end,M,P),e.push({point:M,pointOnLine:P,distance:Ai.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class hh extends de{constructor(t=new zf,e=new Hf({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)lh.fromBufferAttribute(e,o),ch.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+lh.distanceTo(ch);const r=new Pc(s,2,1);return t.setAttribute("instanceDistanceStart",new Pi(r,1,0)),t.setAttribute("instanceDistanceEnd",new Pi(r,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ai=t.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;_s=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ho.copy(a.boundingSphere).applyMatrix4(o);let u;if(i)u=_s*.5;else{const h=Math.max(s.near,Ho.distanceToPoint(Ai.origin));u=dh(s,h,c.resolution)}if(Ho.radius+=u,Ai.intersectsSphere(Ho)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),zo.copy(a.boundingBox).applyMatrix4(o);let l;if(i)l=_s*.5;else{const h=Math.max(s.near,zo.distanceToPoint(Ai.origin));l=dh(s,h,c.resolution)}zo.expandByScalar(l),Ai.intersectsBox(zo)!==!1&&(i?gy(this,e):vy(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(_l),this.material.uniforms.resolution.value.set(_l.z,_l.w))}}const Vn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Ml={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},_y={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Gf={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Go=72,xy=2.5,fh=.02;class yy{constructor(t){this.cfg=t,this.id=t.id,this.group=new ke,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Gf[t.wall];const e=new ke;e.position.z=.1+.105;const i=ot("#f3f4f6",{rough:.35});this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=at(.8,.012,.075,ot("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new ke,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Es(this.canvas),this.tex.colorSpace=vn;const s=ot("#fbfbfc",{rough:.18}),r=ot("#d9dce1",{rough:.5}),o=[];for(let u=0;u<7;u++)o.push(W(at(.84,.004,.008,r,{r:0}),0,.145,-.075+u*.022));this.screen=new de(new Ui(.1,.0375),new ui({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(W(at(.94,.29,.21,i,{r:.05}),0,-.145,0),W(at(.9,.2,.012,s,{r:.006}),0,-.075,.104),W(at(.82,.03,.09,ot("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),W(at(.94,.006,.012,ot("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...o,W(at(.115,.05,.004,ot("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),W(this.screen,.3,.005,.1135),W(at(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:r}),this.shown=null,this.drawScreen({on:!1}),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new ba(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const c=new zf;if(c.setPositions(new Float32Array(Go*6)),c.setColors(new Float32Array(Go*6)),this.flowPos=c.attributes.instanceStart.data,this.flowCol=c.attributes.instanceColorStart.data,this.flowPos.setUsage(qu),this.flowCol.setUsage(qu),this.flow=new hh(c,new Hf({linewidth:2.4,vertexColors:!0,blending:ra,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=fh-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const l=new ke;l.rotation.y=u*Math.PI/2;const h=new hh(c,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,l.add(h),this.group.add(l),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=fh-(t.y+this.flow.position.y),this.seeds=Array.from({length:Go},(u,l)=>({phase:l*.618034%1,u:l*.381966%1*2-1,speed:.8+l*.7548%1*.5,wobble:l*2.399%(Math.PI*2)})),this.hit=new de(new $n(1.2,.6,.6),new ui),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Jt(Vn.cool),this.goalColor=this.color.clone(),this.speed=Ml.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:r}){const o=ot("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(W(at(.64,.035,.64,s,{r:.012}),0,-.035,0),W(at(.38,.004,.38,r,{r:.004}),0,-.038,0),W(this.screen,.2,-.039,.2),W(at(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const c=at(.46,.006,.05,o,{r:.004}),u=new ke;u.rotation.y=a*Math.PI/2,u.add(W(c,0,-.04,.25)),e.add(u)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(W(at(1.2,.02,.16,s,{r:.006}),0,-.02,0),W(at(1.12,.004,.1,o,{r:.002}),0,-.022,0),W(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(W(at(1.1,.006,.006,r,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(W(at(.52,1.76,.3,i,{r:.05}),0,0,0),W(at(.48,1.3,.012,s,{r:.01}),0,.08,.15),W(at(.42,.2,.012,o,{r:.01}),0,1.42,.152),W(this.screen,0,1.2,.158),W(at(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Jt(Vn[t.mode]||Vn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Vn[t.mode]||Vn.cool),this.speed=Ml[t.fan]??Ml.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:_y[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=Xi.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=Xi.degToRad(this.angle),s=Math.sin(i),r=Math.cos(i),{r:o,g:a,b:c}=this.color,u=(l,h,d,f)=>{const g=xy*h,_=.36+.5*h,m=Math.sin(this.clock*1.6+l.wobble+h*5)*.035*h,p=-s*g-.35*h*h,b=Math.max(0,this.floorY-p);d[f]=l.u*(_+b*.5)+m,d[f+1]=p+b,d[f+2]=r*g+b*.6};for(let l=0;l<Go;l++){const h=this.seeds[l],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,t.array,l*6),u(h,f,t.array,l*6+3);const g=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[l*6]=o*g,e.array[l*6+1]=a*g,e.array[l*6+2]=c*g,e.array[l*6+3]=o*g*.1,e.array[l*6+4]=a*g*.1,e.array[l*6+5]=c*g*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class My{constructor(t){this.cfg=t,this.id=t.id,this.group=new ke,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Gf[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Es(this.canvas),this.tex.colorSpace=vn;const e=new ke;e.position.z=.11,this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(W(at(.11,.14,.022,ot("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),W(new de(new Ui(.084,.105),new ui({map:this.tex,toneMapped:!1})),0,.008,.0125),W(at(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new ba(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new de(new $n(.45,.45,.4),new ui),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Jt(Vn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Jt(Vn[t.mode]||Vn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Vn[t.mode]||Vn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const by=n=>n.type==="thermostat"?new My(n):new yy(n),ma=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Nn=.04,Sy=1/0,wy=.45,ph=.6;function mh(n,t,e,i){const s=2*i+1;let r=Float32Array.from(n);const o=new Float32Array(t*e);for(let a=0;a<3;a++){for(let c=0;c<e;c++){const u=c*t;let l=0;for(let h=0;h<=i&&h<t;h++)l+=r[u+h];for(let h=0;h<t;h++)o[u+h]=l/s,h+i+1<t&&(l+=r[u+h+i+1]),h-i>=0&&(l-=r[u+h-i])}for(let c=0;c<t;c++){let u=0;for(let l=0;l<=i&&l<e;l++)u+=o[l*t+c];for(let l=0;l<e;l++)r[l*t+c]=u/s,l+i+1<e&&(u+=o[(l+i+1)*t+c]),l-i>=0&&(u-=o[(l-i)*t+c])}}return r}const gh=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Ey(n,t,e){const i=new ke,s=new Map,{minX:r,minZ:o,maxX:a,maxZ:c}=e.bounds,u=Math.max(1,Math.ceil((a-r)/Nn)),l=Math.max(1,Math.ceil((c-o)/Nn)),h=n.roomParts.filter(R=>R.level===e.id),d=[...new Set(h.map(R=>R.id))],f=new Int16Array(u*l).fill(-1);for(const R of h){const w=d.indexOf(R.id),O=Math.max(0,Math.floor((R.x-r)/Nn)),y=Math.min(u,Math.ceil((R.x+R.w-r)/Nn)),v=Math.max(0,Math.floor((R.z-o)/Nn)),x=Math.min(l,Math.ceil((R.z+R.d-o)/Nn));for(let S=v;S<x;S++)f.fill(w,S*u+O,S*u+y)}const g=new Set(t.flatMap(R=>R.members)),_=n.lights.filter(R=>R.level===e.id&&!R.plate&&(g.has(R.id)||!R.dumb&&!R.device));if(!_.length)return{group:i,meshes:s};const m=_.map(R=>d.indexOf(R.room)),p=d.map((R,w)=>_.map((O,y)=>y).filter(O=>m[O]===w)),b=new Int16Array(u*l).fill(-1),P=new Float32Array(u*l).fill(1/0);for(let R=0;R<l;R++){const w=o+(R+.5)*Nn;for(let O=0;O<u;O++){const y=f[R*u+O];if(y<0)continue;const v=r+(O+.5)*Nn;let x=1/0,S=-1;for(const I of p[y]){const F=v-_[I].pos[0],k=w-_[I].pos[1],L=F*F+k*k;L<x&&(x=L,S=I)}b[R*u+O]=S,P[R*u+O]=Math.sqrt(x)}}const M=Math.max(1,Math.round(wy/Nn));return t.forEach((R,w)=>{const O=new Set(_.map((q,J)=>R.members.includes(q.id)?J:-1).filter(q=>q>=0));if(!O.size)return;const y=new Set([...O].map(q=>d.indexOf(_[q].room)));let v=0;const x=[...O];for(let q=0;q<x.length;q++)for(let J=q+1;J<x.length;J++)v=Math.max(v,Math.hypot(_[x[q]].pos[0]-_[x[J]].pos[0],_[x[q]].pos[1]-_[x[J]].pos[1]));const S=Math.max(ph+.3,Math.min(Sy,1.05*v/2)),I=new Float32Array(u*l);for(let q=0;q<u*l;q++)O.has(b[q])&&P[q]<S&&y.has(f[q])&&(I[q]=1);for(const q of O){const[J,St]=_[q].pos,Kt=Math.ceil(ph/Nn),Nt=Math.round((J-r)/Nn),_e=Math.round((St-o)/Nn);for(let ze=Math.max(0,_e-Kt);ze<Math.min(l,_e+Kt+1);ze++)for(let fe=Math.max(0,Nt-Kt);fe<Math.min(u,Nt+Kt+1);fe++)(fe-Nt)**2+(ze-_e)**2<=Kt*Kt&&y.has(f[ze*u+fe])&&(I[ze*u+fe]=1)}const F=new Float32Array(u*l);for(let q=0;q<u*l;q++)y.has(f[q])&&(F[q]=1);const k=mh(I,u,l,M),L=mh(F,u,l,M),B=new Float32Array(u*l);for(let q=0;q<u*l;q++)B[q]=F[q]&&L[q]>.001?k[q]/L[q]:0;const C=document.createElement("canvas");C.width=u,C.height=l;const U=C.getContext("2d"),N=U.createImageData(u,l),V=new Jt(R.color||ma[w%ma.length]),[z,it,rt]=[V.r*255,V.g*255,V.b*255];for(let q=0;q<u*l;q++){const J=B[q],St=gh(.4,.5,J),Kt=St*(1-gh(.5,.62,J)),Nt=St*.32+Kt*.68;N.data[q*4]=z,N.data[q*4+1]=it,N.data[q*4+2]=rt,N.data[q*4+3]=Math.round(Nt*255)}U.putImageData(N,0,0);const Lt=new Es(C);Lt.colorSpace=vn;const Dt=new de(new Ui(u*Nn,l*Nn),new ui({map:Lt,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Dt.rotation.x=-Math.PI/2,Dt.position.set(r+u*Nn/2,.008+(t.length-w)*.002,o+l*Nn/2),Dt.renderOrder=2+t.length-w;const $t=new Uint8Array(u*l);for(let q=0;q<u*l;q++)$t[q]=B[q]>.45?1:0;Dt.userData={kind:"zone",id:R.id,level:0,goal:0,mask:$t,W:u,H:l},i.add(Dt),s.set(R.id,Dt)}),{group:i,meshes:s}}const Ty=4;function Ay(){const n=new xi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new de(new pu(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new de(new is(.12,20,14),n);e.position.y=1.08+.12;const i=new ke;i.add(t,e);const s=new de(new _u(.22,.3,40),new ui({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:li}));s.rotation.x=-Math.PI/2,s.position.y=.01;const r=new ke;return r.add(i,s),r.visible=!1,{g:r,person:i,mat:n,ring:s}}function Cy(n,t){const e=new Map,i=n.furniture.filter(c=>c.type==="bed"&&Array.isArray(c.pos)),s=c=>n.roomParts.filter(u=>u.id===c),r=new Set(n.rooms.filter(c=>c.showHuman===!1).map(c=>c.id)),o=(c,u,l)=>c.find(h=>u>=h.x&&u<=h.x+h.w&&l>=h.z&&l<=h.z+h.d);for(const c of n.lights.filter(u=>u.type==="presence")){const u=Ay();t(c.level)?.add(u.g),e.set(c.id,{cfg:c,...u,state:null,level:0,goal:0,clock:0,target:new $,lying:!1})}function a(c,u){const{cfg:l}=c,h=s(l.room);if(u.inBed){const m=i.filter(p=>o(h,p.pos[0],p.pos[1])).sort((p,b)=>Math.hypot(p.pos[0]-l.pos[0],p.pos[1]-l.pos[1])-Math.hypot(b.pos[0]-l.pos[0],b.pos[1]-l.pos[1]))[0];if(m)return c.lying=!0,c.target.set(m.pos[0],.5,m.pos[1]),c.yaw=Xi.degToRad(m.rot||0),!0}c.lying=!1;const d=Xi.degToRad(l.rot||0);let f,g;if(Number.isFinite(u.distance)&&u.distance>0)f=l.pos[0]+Math.sin(d)*u.distance,g=l.pos[1]+Math.cos(d)*u.distance;else{const m=h[0];f=m?m.x+m.w/2:l.pos[0],g=m?m.z+m.d/2:l.pos[1]}let _=null;for(const m of h){const p=Math.min(Math.max(f,m.x+.3),m.x+m.w-.3),b=Math.min(Math.max(g,m.z+.3),m.z+m.d-.3),P=Math.hypot(p-f,b-g);(!_||P<_.d)&&(_={d:P,cx:p,cz:b})}return _&&(f=_.cx,g=_.cz),c.target.set(f,0,g),c.yaw=Math.atan2(l.pos[0]-f,l.pos[1]-g),!0}return{figures:e,set(c,u){const l=e.get(c);if(!l)return;l.state=u;const h=!r.has(l.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(l,u);l.goal=h?1:0,h&&l.level<.01&&l.g.position.copy(l.target)},update(c){let u=!1;for(const l of e.values()){const h=1-Math.exp(-c*Ty);if(Math.abs(l.goal-l.level)>.003?(l.level+=(l.goal-l.level)*h,u=!0):l.level=l.goal,l.g.visible=l.level>.01,!l.g.visible)continue;l.mat.opacity=.85*l.level,l.ring.material.opacity=(l.lying?0:.55)*l.level;const d=l.target.clone().sub(l.g.position);d.length()>.005&&(l.g.position.addScaledVector(d,1-Math.exp(-c*3)),u=!0),l.g.rotation.y=l.yaw||0,l.person.rotation.x=l.lying?-Math.PI/2:0,l.person.position.set(0,l.lying?.18:0,l.lying?.66:0),l.state?.moving&&!l.lying?(l.clock+=c,l.person.rotation.z=Math.sin(l.clock*3.2)*.06,l.person.position.y=Math.abs(Math.sin(l.clock*3.2))*.03,u=!0):l.person.rotation.z=0}return u}}}const Vf=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],Ry=n=>Vf.some(t=>n[t]),Py=n=>n.userData?.live===!0;function Wf(n){return!Py(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function Ly(n){return Wf(n)?["bake",n.type,...Vf.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function bl(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(d,f)=>{for(let g=d;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},r=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&r.push(d)});const o=new Map,a=[],c=[],u=new tn;for(const d of r){if(t(d)||e(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const g=d.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();c.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const m=u.determinant()<0,p=_.attributes.position.count,b=[].concat(d.material),P=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:p,materialIndex:0}];let M=!1;for(const R of P){const w=b[R.materialIndex];if(!w)continue;const O=Math.min(R.count,p-R.start);if(O<=0)continue;const y=`${Ly(w)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;o.has(f)||o.set(f,new Map);const v=o.get(f);v.has(y)||v.set(y,{mat:w,bake:Wf(w),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),v.get(y).parts.push({g:_,start:R.start,count:O,color:w.color,vc:w.vertexColors,flip:m}),M=!0}M&&a.push(d)}const l=[],h=[];for(const[d,f]of o)for(const g of f.values()){const _=g.parts.reduce((v,x)=>v+x.count,0),m=Ry(g.mat),p=new Float32Array(_*3),b=new Float32Array(_*3),P=m?new Float32Array(_*2):null,M=g.bake?new Float32Array(_*3):null;let R=0;for(const v of g.parts){const x=v.g.attributes.position,S=v.g.attributes.normal,I=v.g.attributes.uv,F=v.g.attributes.color;for(let k=0;k<v.count;k++){let L=v.start+k;if(v.flip){const C=k%3;C&&(L+=C===1?1:-1)}const B=R+k;if(p[B*3]=x.getX(L),p[B*3+1]=x.getY(L),p[B*3+2]=x.getZ(L),b[B*3]=S.getX(L),b[B*3+1]=S.getY(L),b[B*3+2]=S.getZ(L),P&&(P[B*2]=I?I.getX(L):0,P[B*2+1]=I?I.getY(L):0),M){let C=v.color.r,U=v.color.g,N=v.color.b;v.vc&&F&&(C*=F.getX(L),U*=F.getY(L),N*=F.getZ(L)),M[B*3]=C,M[B*3+1]=U,M[B*3+2]=N}}R+=v.count}const w=new dn;w.setAttribute("position",new Zn(p,3)),w.setAttribute("normal",new Zn(b,3)),P&&w.setAttribute("uv",new Zn(P,2)),M&&w.setAttribute("color",new Zn(M,3)),w.computeBoundingSphere(),w.computeBoundingBox(),h.push(w);let O=g.mat;g.bake&&(O=g.mat.clone(),O.vertexColors=!0,O.color.setRGB(1,1,1),h.push(O));const y=new de(w,O);y.castShadow=g.cast,y.receiveShadow=g.recv,y.renderOrder=g.order,y.layers.mask=g.layers,y.userData.batched=!0,g.mat.colorWrite===!1&&(y.userData.blocker=!0),y.matrixAutoUpdate=!1,d.add(y),l.push(y)}for(const d of c)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:l,originals:a,dispose(){for(const d of l)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();l.length=0}}}const Sl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Dy=`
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
}`,Iy=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,Uy=`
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
}`,Vo=(n,t,e={})=>new Dn(Math.max(1,n),Math.max(1,t),{type:On,minFilter:_n,magFilter:_n,depthBuffer:!1,...e});class Ny{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:r=0}={}){this.renderer=t,this.samples=r,this.sceneA=Vo(4,4,{depthBuffer:!0,samples:r}),this.sceneB=Vo(4,4,{depthBuffer:!0,samples:r}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Vo(4,4),b:Vo(4,4)})),this.down=new xn({uniforms:{tex:{value:null},texel:{value:new ee},threshold:{value:i},knee:{value:s}},vertexShader:Sl,fragmentShader:Dy,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new xn({uniforms:{tex:{value:null},dir:{value:new ee}},vertexShader:Sl,fragmentShader:Iy,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new xn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Sl,fragmentShader:Uy,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Ta(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),r=Math.ceil(e/4);for(const o of this.levels)o.a.setSize(s,r),o.b.setSize(s,r),s=Math.max(1,Math.ceil(s/2)),r=Math.max(1,Math.ceil(r/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const r=this.down.uniforms,o=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const l=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;r.tex.value=h.texture,r.texel.value.set(1/h.width,1/h.height),r.threshold.value=u===0?this.threshold:0,this.pass(this.down,l.a),o.tex.value=l.a.texture,o.dir.value.set(1/l.a.width,0),this.pass(this.blur,l.b),o.tex.value=l.b.texture,o.dir.value.set(0,1/l.b.height),this.pass(this.blur,l.a)}const a=this.comp.uniforms;let c=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:c=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=c,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Uc=null;const Nc={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},vh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function Fy(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const r=n.indexOf("#pragma unroll_loop_end",s),o=n.indexOf(e,s),a=n.indexOf(vh,o);if(r<0||o<0||o>r||a<0||a>r)return null;const c=o+e.length,u=a+vh.length;return`${n.slice(0,c)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(c,u)}
		} /* house3d */${n.slice(u)}`}function Oy({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(Uc)return;Uc={lightCull:n,oneTapLampShadows:t};const e=Te;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[r,o,a,c]of s){const u=Fy(i,o,a,c);u?(i=u,Nc[r]=!0):console.warn(`[house3d] lightCull: ${r} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),r=s<0?-1:i.indexOf("float getPointShadow(",s+10),o=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=o<0?-1:i.indexOf(") * 0.2;",o);o>0&&a>o&&(r<0||a<r)?(e.shadowmap_pars_fragment=`${i.slice(0,o)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Nc.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const ky=()=>Uc,Fc="house3d.quality",By=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function zy(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function Hy(){try{const n=localStorage.getItem(Fc);return n==="low"||n==="high"?n:null}catch{return null}}function Gy(n){try{n==="low"||n==="high"?localStorage.setItem(Fc,n):localStorage.removeItem(Fc)}catch{}}function Vy(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&Gy(n==="auto"?null:n);const t=zy(),e=Hy();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:By.test(t)||i,source:"auto",gpu:t}}const xs=Vy();console.info(`[house3d] quality: ${xs.low?"low":"high"} (${xs.source}; GPU: ${xs.gpu||"unknown"})`);const $f="house3d:layout",bu="house3d.gfx",Xf=n=>{try{return localStorage.getItem(n)}catch{return null}},Su=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function qf(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=Xf($f);return t==="split"||t==="stack"?t:null}function Wy(n){Su($f,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Yf={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Kf={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},$y=xs.low?{...Yf}:{...Kf},_h={low:{...Yf},full:{...Kf}};function wu(){try{return JSON.parse(Xf(bu)||"{}")||{}}catch{return{}}}const ei=()=>({...$y,...wu()});function xh(n){return Su(bu,JSON.stringify({...wu(),...n})),ei()}function Xy(){return Su(bu,null),ei()}const qy=()=>Object.keys(wu()).length>0;function Oc(){document.documentElement.classList.toggle("lowpower",!!ei().flatUI)}const Yy="#0a0e1a",Hn=Xi.degToRad,Wo=Xi.clamp,Ky=6,Zy=89,Jy=.3,jy=1.2,$o=1,Qy=.35;function Zf(n,t,e,{onHover:i,onPick:s,onHold:r=null,onAmbiguous:o=null,onLevel:a=()=>{},onView:c=()=>{},level:u,background:l=Yy,renderer:h=null,graphics:d=null}){const f={...ei(),...d};Oy({lightCull:!!f.lightCull,oneTapLampShadows:!!f.fastShaders});const g=ky(),_=h||new Nx({canvas:n,antialias:f.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,p=(D,Y,nt={})=>n.addEventListener(D,Y,{...nt,signal:m.signal});_.setPixelRatio(Math.min(window.devicePixelRatio||1,f.pixelRatio)),_.toneMapping=_a,_.toneMappingExposure=1.05,_.shadowMap.enabled=!0,_.shadowMap.type=Fr,_.shadowMap.autoUpdate=!1;const b=new am;b.background=new Jt(l);const P=new Yn(24,1,.5,120),{minX:M,minZ:R,maxX:w,maxZ:O}=t.bounds,y=new $((M+w)/2,0,(R+O)/2),v=Math.max(w-M,O-R),x=new Map(t.levels.map(D=>[D.id,D]));let S=x.get(u)||t.levels[0];const I=t.camera.azimuth,F=t.camera.elevation,k=[];let L=null,B=3,C=!1;const U=new Map,N=new Map;let V=null;const z=.15;for(const D of t.levels){const Y=new ke;Y.position.y=D.elevation;const nt=Qx(t,D),ht=ey(t.furniture.filter(_t=>_t.level===D.id));Y.add(nt.group,ht),b.add(Y),U.set(D.id,{group:Y,house:nt}),f.batch&&(k.push(bl(nt.group,{isScope:_t=>_t.parent===nt.group&&_t.isGroup})),k.push(bl(ht)))}const it=k.flatMap(D=>D.made.filter(Y=>Y.userData.blocker));for(const D of it)D.visible=!1;const rt=new Map,Lt=Cy(t,D=>U.get(D)?.group),Dt=[],$t=[];for(const D of t.lights){const Y=new my(D,x.get(D.level).wallHeight);rt.set(D.id,Y),U.get(D.level).group.add(Y.group);for(const nt of Y.lights)nt.userData.canShadow&&(nt.shadow.autoUpdate=!1,Dt.push(nt.shadow),$t.push(nt))}const q=[...rt.values()].filter(D=>D.movie),J={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},St=Math.max(1,Math.min(8,_.capabilities.maxTextures-7)),Kt=()=>f.lampShadows?Math.max(0,Math.min(St,f.lampShadowCap??St)):0,Nt=D=>D.lights.some(Y=>Y.intensity>0);function _e(D){if(f.shadowMix!==!1)return null;if(L?.castShadow)return"SpotLight";for(const Y of D){const nt=Y.lights.find(ht=>ht.userData.canShadow);if(nt)return nt.type}return null}const ze=(D,Y)=>D.lights.some(nt=>nt.userData.canShadow&&(!Y||nt.type===Y));function fe(){const D=[...rt.values()].filter(_t=>_t.cfg.level===S.id).sort((_t,qt)=>(f.lightBudget?Nt(qt)-Nt(_t):0)||(J[_t.cfg.type]??9)-(J[qt.cfg.type]??9)),Y=_e(D),nt=[],ht=new Set;for(const _t of D){if(nt.length>=Kt())break;ze(_t,Y)&&!ht.has(_t.cfg.room)&&(nt.push(_t),ht.add(_t.cfg.room))}for(const _t of D){if(nt.length>=Kt())break;ze(_t,Y)&&!nt.includes(_t)&&nt.push(_t)}for(const _t of rt.values()){const qt=nt.includes(_t);for(const Wt of _t.lights)Wt.userData.canShadow&&(Wt.castShadow=qt&&(!Y||Wt.type===Y))}}const he=new Map;for(const D of t.acs){const Y=by(D);he.set(D.id,Y),U.get(D.level).group.add(Y.group)}if(f.batch){const D=Y=>Y.userData?.anim===!0;for(const Y of[...rt.values(),...he.values()])k.push(bl(Y.group,{isScope:D}))}let Fe=[];function xe(){for(const[D,{group:Y}]of U)Y.visible=x.get(D).elevation<=S.elevation;for(const D of[...rt.values(),...he.values()])D.group.visible=D.cfg.level===S.id;Fe=[...[...rt.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...he.values()].filter(D=>D.group.visible).map(D=>D.hit),...U.get(S.id).house.floors],fe(),Ve.target.position.set(y.x,S.elevation,y.z),V?.(),B=3}function Ge(D){const Y=Hn(I),nt=Math.sin(Y)*3.2+1.5,ht=Math.cos(Y)*3.2-1.5,_t=Hn(D-I),qt=Math.cos(_t),Wt=Math.sin(_t);Ve.position.set(y.x+nt*qt+ht*Wt,S.elevation+10,y.z+ht*qt-nt*Wt)}const rn=new Em(9348863,724503,.42);b.add(rn);const Ve=new xd(11124991,.6);Ve.castShadow=!1,Ve.shadow.mapSize.set(2048,2048);const Be=Ve.shadow.camera;Be.left=Be.bottom=-v*.85,Be.right=Be.top=v*.85,Be.near=1,Be.far=30,xe(),Ve.shadow.bias=-8e-4,Ve.shadow.normalBias=.04,Ve.shadow.radius=4,b.add(Ve,Ve.target);const Ke=Hn(t.north||0),Q=new $(Math.sin(Ke),0,-Math.cos(Ke)),sn=new $(Math.cos(Ke),0,Math.sin(Ke)),pe=new xd(16771010,0);pe.castShadow=!0,L=pe,pe.shadow.mapSize.setScalar(f.sunDetail),Object.assign(pe.shadow.camera,{left:-v*.85,bottom:-v*.85,right:v*.85,top:v*.85,near:1,far:40}),pe.shadow.bias=-8e-4,pe.shadow.normalBias=.04,pe.shadow.radius=3,b.add(pe,pe.target);const G=new Map;for(const D of t.openings){if(D.type!=="window")continue;const Y=D.from[1]===D.to[1],nt=Math.abs(Y?D.to[0]-D.from[0]:D.to[1]-D.from[1]),ht=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],_t=(qt,Wt)=>t.roomParts.find(Qt=>Qt.level===D.level&&qt>Qt.x&&qt<Qt.x+Qt.w&&Wt>Qt.z&&Wt<Qt.z+Qt.d);for(const qt of[1,-1]){const Wt=Y?0:qt,Qt=Y?qt:0,ae=_t(ht[0]-Wt*.15,ht[1]-Qt*.15);!ae||_t(ht[0]+Wt*.15,ht[1]+Qt*.15)||(G.has(ae.id)||G.set(ae.id,[]),G.get(ae.id).push({nx:Wt,nz:Qt,area:nt*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:ht,len:nt,sill:D.sill??.85,head:D.head??2.1}))}}const A=[];for(const[D,Y]of G){const nt=t.roomParts.filter(Re=>Re.id===D),ht=Math.min(...nt.map(Re=>Re.x)),_t=Math.max(...nt.map(Re=>Re.x+Re.w)),qt=Math.min(...nt.map(Re=>Re.z)),Wt=Math.max(...nt.map(Re=>Re.z+Re.d)),Qt=x.get(nt[0].level),ae=new ba(16773596,0,Math.max(_t-ht,Wt-qt)*1.3,1.4);ae.position.set((ht+_t)/2,Qt.elevation+Qt.wallHeight*.75,(qt+Wt)/2),b.add(ae),A.push({light:ae,wins:Y,level:Qt.id})}const tt=[];for(const D of G.values())for(const Y of D){const nt=x.get(Y.level),ht=nt.elevation+(Y.sill+Y.head)/2,_t=new Af(14674687,0,7,1.05,1,1.6);_t.position.set(Y.mid[0]+Y.nx*.25,ht,Y.mid[1]+Y.nz*.25),_t.target.position.set(Y.mid[0]-Y.nx*2.4,nt.elevation,Y.mid[1]-Y.nz*2.4),_t.castShadow=!1,_t.visible=f.windowLight,b.add(_t,_t.target),tt.push({beam:_t,w:Y,level:nt.id})}const ct=(D,Y=null)=>{const nt=document.createElement("canvas");nt.width=nt.height=128;const ht=nt.getContext("2d");if(Y)ht.fillStyle="rgba(10,14,24,.75)",ht.beginPath(),ht.arc(64,64,46,0,Math.PI*2),ht.fill(),ht.fillStyle=D,ht.font="bold 64px system-ui, sans-serif",ht.textAlign="center",ht.textBaseline="middle",ht.fillText(Y,64,68);else{const qt=ht.createRadialGradient(64,64,0,64,64,64);qt.addColorStop(0,D),qt.addColorStop(.25,D),qt.addColorStop(1,"rgba(255,200,120,0)"),ht.fillStyle=qt,ht.fillRect(0,0,128,128)}const _t=new Es(nt);return _t.colorSpace=vn,_t},dt=new fa(new Yr({map:ct("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));dt.scale.setScalar(v*.16),dt.visible=!1,b.add(dt);const It=new fa(new Yr({map:ct("#ff6b5a","N"),transparent:!0,depthWrite:!1}));It.scale.setScalar(.9),b.add(It);let Ft=null;function ft(){const D=new $(y.x,S.elevation,y.z);It.position.copy(D).addScaledVector(Q,v*.5+.45).setY(S.elevation+.35);const Y=Ft?Hn(Ft.elevation):-1,nt=Math.max(0,Math.sin(Y)),ht=Math.min(1,Math.max(0,Ft?Ft.elevation/25:0)),_t=Ft?Hn(Ft.azimuth):0,qt=Q.clone().multiplyScalar(Math.cos(_t)).addScaledVector(sn,Math.sin(_t)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();pe.position.copy(D).addScaledVector(qt,18),pe.target.position.copy(D),pe.intensity=nt>0?.6+2.6*ht:0;for(const Wt of A){let Qt=0,ae=0;for(const Re of Wt.wins)Qt+=Re.area,ae+=Re.area*Math.max(0,Re.nx*qt.x+Re.nz*qt.z);Wt.light.intensity=nt>0&&Wt.level===S.id?ht*(.2*Qt+.8*ae):0,Wt.light.color.set("#dfe9ff").lerp(new Jt("#ffe2b8"),Math.min(1,ae/Math.max(Qt,.01)))}pe.color.set("#ff9a52").lerp(new Jt("#fff3dc"),ht),Ve.intensity=.6*(1-ht),rn.intensity=.42+.3*ht;for(const{beam:Wt,w:Qt,level:ae}of tt){const Re=Math.max(0,Qt.nx*qt.x+Qt.nz*qt.z)*Math.cos(Y);Wt.intensity=nt>0&&ae===S.id?ht*Qt.area*(2.2+9*Re):0,Wt.color.set("#dfeaff").lerp(new Jt("#ffd7a0"),Math.min(1,Re*1.5))}for(const Wt of U.values()){const Qt=Wt.house.glass;Qt&&(Qt.emissive.set("#3d5fae").lerp(new Jt("#e6f0ff"),ht),Qt.emissiveIntensity=.5+1.1*ht,Qt.opacity=.22+.25*ht)}rn.color.set("#8ea6ff").lerp(new Jt("#bcd4ff"),ht),dt.visible=nt>0,dt.position.copy(D).addScaledVector(qt,v*1.15),dt.material.color.set("#ffb36b").lerp(new Jt("#ffffff"),ht)}ft(),V=ft;let mt=null,Et=null;function Yt(){if(Et){for(const D of Et.passes)D.dispose?.();Et.dispose(),mt?.dispose(),Et=null,mt=null}}function kt(){Et||(mt=new Dn(4,4,{type:On,samples:4}),Et=new Hx(_,mt),Et.addPass(new Gx(b,P)),Et.addPass(new rr(new ee(4,4),.34,.5,1)),Et.addPass(new Wx),Et.setPixelRatio(_.getPixelRatio()),At&&wt&&Et.setSize(At,wt))}let Ct=null;const Zt=new ee;function ue(){Ct||(Ct=new Ny(_,{samples:f.glowSamples??0}),_.getDrawingBufferSize(Zt),Ct.setSize(Zt.x,Zt.y))}const ye={PointLight:3,SpotLight:2},Z={PointLight:0,SpotLight:0},Bt=new Set(tt.map(D=>D.beam));let pt=null,zt=!1,Gt="";const bt=D=>{for(let Y=D.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function oe(){if(pt||(pt=[],b.traverse(D=>{(D.isPointLight||D.isSpotLight)&&pt.push(D)})),!f.lightBudget){if(zt){for(const D of pt)D.visible=Bt.has(D)?f.windowLight:!0;zt=!1}return}if(zt=!0,f.shadowMix===!1&&L){const D=!!f.sunShadows&&L.intensity>0;L.castShadow!==D&&(L.castShadow=D,_.shadowMap.needsUpdate=!0)}if(f.lampShadows){const D=[...rt.values()].filter(Y=>Y.cfg.level===S.id&&Nt(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!L?.castShadow}`;if(D!==Gt){Gt=D;const Y=new Map($t.map(ht=>[ht,ht.castShadow]));fe();let nt=!1;for(const[ht,_t]of Y)ht.castShadow!==_t&&(ht.shadow.needsUpdate=!0,nt=!0);nt&&(_.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Y=[],nt=[];for(const _t of pt)if(_t.type===D){if(Bt.has(_t)&&!f.windowLight){_t.visible=!1;continue}bt(_t)&&(_t.intensity>0||_t.castShadow?Y:nt).push(_t)}Z[D]=Math.max(Z[D],ye[D],Y.length);let ht=Z[D]-Y.length;for(const _t of Y)_t.visible=!0;for(const _t of nt)_t.visible=ht>0,ht--}}let Xt=null,He=[];const Pe={calls:0,tris:0},hn=_.getContext();let En=0,qi=0,rs=null;function jn(){b.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),_.shadowMap.needsUpdate=!0,B=3}function H(D){if(D<En)return;En=D+2e3;const Y=hn.getError();for(let nt=0;nt<8&&hn.getError()!==hn.NO_ERROR;nt++);if(Y!==hn.INVALID_OPERATION&&Y!==hn.OUT_OF_MEMORY){qi=0;return}qi++,qi===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),f.glowLite&&Et&&Yt(),jn()):qi===4&&f.lampShadows&&(rs=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${rs}`),f.lampShadows=!1,Gt="",fe(),jn())}const lt=D=>{const Y=Xt?performance.now():0;Xt&&He.push(Y),Xt&&_.info.reset(),gt(D),H(performance.now()),Xt&&(Xt.push(performance.now()-Y),Pe.calls=_.info.render.calls,Pe.tris=_.info.render.triangles)},gt=D=>{oe();const Y=it.length>0&&_.shadowMap.needsUpdate;if(Y)for(const nt of it)nt.visible=!0;if(f.glow?f.glowLite?(ue(),Ct.render(b,P)):(kt(),Et.render(D)):_.render(b,P),Y)for(const nt of it)nt.visible=!1};let Ot=0;const j={az:I,el:F,dist:30,target:y.clone(),goal:{az:I,el:F,dist:30,target:y.clone()},zoom:1,focus:null,pan:new $,framed:y.clone()},Tt={az:I,el:F,zoom:1,pan:new $},Rt=(D,Y)=>Y+((D-Y)%360+540)%360-180;let At=1,wt=1,se=0,jt=0,ne=0;const me=new $,Le=new $,Xe=new $,je=new $;function on(D,Y){const nt=Hn(D),ht=Hn(Y);je.set(-Math.sin(nt)*Math.cos(ht),-Math.sin(ht),-Math.cos(nt)*Math.cos(ht)),Le.set(Math.cos(nt),0,-Math.sin(nt)),Xe.crossVectors(Le,je)}function ln(D,Y,nt,ht){on(Y,nt);const _t=D.getCenter(new $),qt=Math.max(.3,(wt-se-jt)/wt),Wt=Math.tan(Hn(P.fov/2))*ht*qt,Qt=Math.max(.4,(At-ne)/At),ae=Math.tan(Hn(P.fov/2))*P.aspect*ht*Qt;let Re=0;for(let Tn=0;Tn<8;Tn++){me.set(Tn&1?D.max.x:D.min.x,Tn&2?D.max.y:D.min.y,Tn&4?D.max.z:D.min.z).sub(_t);const so=me.dot(je);Re=Math.max(Re,Math.abs(me.dot(Le))/ae-so,Math.abs(me.dot(Xe))/Wt-so)}return{dist:Re,center:_t}}function E(){const D=j.focus;let Y,nt=.96;const ht=S.elevation,_t=S.wallHeight;if(D?.kind==="room"){const ae=t.rooms.find(Re=>Re.id===D.id);Y=new _i(new $(ae.x,ht,ae.z),new $(ae.x+ae.w,ht+_t*.75,ae.z+ae.d)),nt=.84}else if(D?.kind==="ac"){const ae=he.get(D.id),Re=ae.group.getWorldPosition(new $),Tn=new $(0,0,1).applyQuaternion(ae.group.quaternion);Y=new _i().setFromCenterAndSize(new $(Re.x+Tn.x*1.3,ht+1.25,Re.z+Tn.z*1.3),new $(3.6,2.6,3.6)),nt=.92}else{const ae=S.bounds;Y=new _i(new $(ae.minX,ht,ae.minZ),new $(ae.maxX,ht+_t*.8,ae.maxZ))}const{dist:qt,center:Wt}=ln(Y,j.goal.az,j.goal.el,nt);j.goal.dist=qt*j.zoom,j.framed.copy(Wt);const Qt=S.bounds;j.goal.target.copy(Wt).add(j.pan),j.goal.target.x=Wo(j.goal.target.x,Qt.minX-$o,Qt.maxX+$o),j.goal.target.z=Wo(j.goal.target.z,Qt.minZ-$o,Qt.maxZ+$o),j.pan.subVectors(j.goal.target,Wt)}function X(D,Y,nt){const ht=Hn(j.goal.az),_t=2*nt*Math.tan(Hn(P.fov/2))/wt,qt=-Y*_t/Math.max(Qy,Math.sin(Hn(j.goal.el)));return{x:Math.cos(ht)*D*_t-Math.sin(ht)*qt,z:-Math.sin(ht)*D*_t-Math.cos(ht)*qt}}let st=!1;function et(){const D=Math.abs(Rt(j.goal.az,I)-I)>1||Math.abs(j.goal.el-F)>1||Math.abs(j.zoom-1)>.01||j.pan.lengthSq()>.01;D!==st&&(st=D,c(D))}function K(){j.focus?.kind!=="ac"&&(Tt.az=j.goal.az,Tt.el=j.goal.el),j.focus||(Tt.zoom=j.zoom,Tt.pan.copy(j.pan)),et()}function xt(D,Y=!1){const nt=We||fn||performance.now()<Ae,ht=Y?1:1-Math.exp(-D*(nt?28:5.5)),_t=j.goal,qt=Math.abs(_t.az-j.az)+Math.abs(_t.el-j.el)+Math.abs(_t.dist-j.dist)*2+j.target.distanceTo(_t.target)*4,Wt=wt/(2*Math.tan(Hn(P.fov)/2)),Qt=v*.5;Ot=(Hn(Math.abs(_t.az-j.az)+Math.abs(_t.el-j.el))*ht*Qt/j.dist+Math.abs(_t.dist-j.dist)*ht/j.dist*(Qt/j.dist)+j.target.distanceTo(_t.target)*ht/j.dist)*Wt,j.az+=(_t.az-j.az)*ht,j.el+=(_t.el-j.el)*ht,j.dist+=(_t.dist-j.dist)*ht,j.target.lerp(_t.target,ht),on(j.az,j.el),P.position.copy(j.target).addScaledVector(je,-j.dist),P.up.set(0,1,0),P.lookAt(j.target);const ae=Hn(j.az);for(const{house:Re}of U.values())Re.view(Math.sin(ae),Math.cos(ae));return Ge(j.az),qt>.002}function ut(D){let Y=!1;for(const{house:nt}of U.values()){const ht=nt.update(D);ht&&(Y=!0),ht==="stopped"&&(C=!0)}return Y}function yt(D={}){let Y=0;for(const[nt,ht]of rt)ht.apply(e.state.lights[nt],{...D,delay:D.stagger?.25+Y++*.06:0});for(const[nt,ht]of he)ht.apply(e.state.acs[nt],D);nn()}const Mt=e.on(D=>{D.type!=="tick"&&(D.type==="light"?rt.get(D.id).apply(e.state.lights[D.id]):D.type==="ac"?he.get(D.id).apply(e.state.acs[D.id]):yt(),nn())}),Pt=new Um,le=new ee;let ie=null,vt=null;function te(D,{zones:Y=!1}={}){const nt=n.getBoundingClientRect();le.set((D.clientX-nt.left)/nt.width*2-1,-((D.clientY-nt.top)/nt.height)*2+1),Pt.setFromCamera(le,P);const ht=Pt.intersectObjects(Fe,!1),_t=ht.find(qt=>qt.object.userData.kind!=="room");if(_t)return _t.object.userData;if(Y){const qt=[...N].filter(([Qt])=>Qt.startsWith(`${S.id}|`)).map(([,Qt])=>Qt);let Wt=null;for(const Qt of Pt.intersectObjects(qt,!1)){const ae=Qt.object.userData;if(!ae.mask||!Qt.uv)continue;const Re=Math.min(ae.W-1,Math.floor(Qt.uv.x*ae.W)),Tn=Math.min(ae.H-1,Math.floor((1-Qt.uv.y)*ae.H));ae.mask[Re+Tn*ae.W]&&(!Wt||Qt.object.renderOrder>Wt.renderOrder)&&(Wt=Qt.object)}if(Wt)return{kind:"group",id:Wt.userData.id,x:D.clientX-nt.left,y:D.clientY-nt.top}}return ht.length?ht[0].object.userData:null}const Ee=36;function Ce(D){const Y=n.getBoundingClientRect(),nt=D.clientX-Y.left,ht=D.clientY-Y.top;le.set(nt/Y.width*2-1,-(ht/Y.height)*2+1),Pt.setFromCamera(le,P);const _t=new Map;for(const qt of Pt.intersectObjects(Fe,!1)){const Wt=qt.object.userData;Wt.kind!=="room"&&_t.set(`${Wt.kind}|${Wt.id}`,{kind:Wt.kind,id:Wt.id,d:0})}for(const qt of[...rt.values(),...he.values()]){if(!qt.group.visible||(qt.anchor(me).project(P),me.z>1))continue;const Wt=Math.hypot((me.x*.5+.5)*At-nt,(-me.y*.5+.5)*wt-ht),Qt=qt.hit.userData,ae=`${Qt.kind}|${Qt.id}`;Wt<Ee&&(!_t.has(ae)||_t.get(ae).d>Wt)&&_t.set(ae,{kind:Qt.kind,id:Qt.id,d:Wt})}return[..._t.values()].sort((qt,Wt)=>qt.d-Wt.d)}function be(D){return D?.kind==="light"?rt.get(D.id):D?.kind==="ac"?he.get(D.id):null}function qe(D){const Y=be(D);return Y?(Y.anchor(me).project(P),{x:(me.x*.5+.5)*At,y:(-me.y*.5+.5)*wt}):null}function Vt(D,Y){for(const[nt,ht]of N)nt.endsWith(`|${D}`)&&(ht.userData.goal=Y?1:z)}function en(D){if(ie?.kind===D?.kind&&ie?.id===D?.id)return;const nt=be(ie);nt&&(nt.hoverGoal=0),ie?.kind==="group"&&Vt(ie.id,!1),ie=D&&D.kind!=="room"?D:null;const ht=be(ie);ht&&(ht.hoverGoal=1),ie?.kind==="group"&&Vt(ie.id,!0),n.style.cursor=ie?"pointer":vt?.moved?"grabbing":"grab",i(ie?{...ie,...qe(ie)}:null),nn()}const ce=new Map;let We=null,fn=null,Se=null,Qe=0,Ae=0;const Ze=()=>{const[D,Y=D]=ce.values();return[D,Y]},kn=()=>{const[D,Y]=Ze();return Math.max(1,Math.hypot(D.x-Y.x,D.y-Y.y))},Ie=(D,Y)=>{const nt=n.getBoundingClientRect();return{x:D-nt.left-At/2+ne/2,y:Y-nt.top-wt/2-(se-jt)/2}},Bn=()=>{const[D,Y]=Ze();return Ie((D.x+Y.x)/2,(D.y+Y.y)/2)},yi=D=>{const Y=X(D.x,D.y,j.goal.dist);return{x:j.goal.target.x+Y.x,z:j.goal.target.z+Y.z}};function jr(D,Y){const nt=X(Y.x,Y.y,j.goal.dist);j.pan.set(D.x-nt.x-j.framed.x,0,D.z-nt.z-j.framed.z),E(),K(),nn()}function Ra(D,Y,nt){j.zoom=Wo(D,Jy,jy),E(),jr(Y,nt)}function Pa(){We={fingers:Math.min(2,ce.size),spread:kn(),zoom:j.zoom,spot:yi(Bn())}}const ap=()=>Ra(We.zoom*We.spread/kn(),We.spot,Bn());p("pointerdown",D=>{n.setPointerCapture(D.pointerId),ce.set(D.pointerId,{x:D.clientX,y:D.clientY});const Y=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(ce.size===2||Y){Pa(),vt=null,en(null),Y&&(n.style.cursor="grabbing");return}if(ce.size>2)return;vt={x:D.clientX,y:D.clientY,az:j.goal.az,el:j.goal.el,moved:!1};const nt=r?te(D,{zones:!0}):null,ht=o?Ce(D):[];if(nt&&nt.kind!=="room"||ht.length>1){const _t=vt,qt={x:D.clientX,y:D.clientY};_t.hold=setTimeout(()=>{vt!==_t||_t.moved||(_t.held=!0,ht.length>1?o(ht,qt,"hold"):(be(nt)?.bump?.(),r(nt)),nn())},450)}}),p("pointermove",D=>{if(ce.has(D.pointerId)&&ce.set(D.pointerId,{x:D.clientX,y:D.clientY}),We){ce.size>=We.fingers&&ap();return}if(vt){const Y=D.clientX-vt.x,nt=D.clientY-vt.y;!vt.moved&&Math.hypot(Y,nt)>5&&(vt.moved=!0,clearTimeout(vt.hold),en(null),n.style.cursor="grabbing"),vt.moved&&(j.goal.az=vt.az-Y*.35,j.goal.el=Wo(vt.el+nt*.3,Ky,Zy),E(),K(),nn());return}en(te(D,{zones:!0}))}),p("pointerup",D=>{if(ce.delete(D.pointerId),We){ce.size?ce.size>=2&&Pa():(We=null,n.style.cursor="grab");return}if(!vt)return;const Y=vt.moved||vt.held;if(clearTimeout(vt.hold),vt=null,n.style.cursor="grab",Y)return;if(o){const ht=Ce(D);if(ht.length>1){o(ht,{x:D.clientX,y:D.clientY},"tap"),nn();return}}const nt=te(D);if(!nt){s(null);return}nt.kind==="light"&&rt.get(nt.id).bump(),s(nt),nn()}),p("pointercancel",D=>{ce.delete(D.pointerId),ce.size?We&&ce.size>=2&&Pa():(We=null,n.style.cursor="grab"),vt&&clearTimeout(vt.hold),vt=null}),p("contextmenu",D=>D.preventDefault()),p("pointerleave",()=>{vt||en(null)}),p("wheel",D=>{D.preventDefault();const Y=D.ctrlKey||D.metaKey,nt=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Qe>160&&(Se=nt?"zoom":"pan"),Qe=D.timeStamp,Ae=performance.now()+200;const ht=D.deltaMode===1?16:1;if(Y||Se==="zoom"){const qt=Ie(D.clientX,D.clientY);Ra(j.zoom*Math.exp(D.deltaY*ht*(Y?.0075:.0015)),yi(qt),qt);return}const _t=X(D.deltaX*ht,D.deltaY*ht,j.goal.dist);j.pan.x+=_t.x,j.pan.z+=_t.z,E(),K(),nn()},{passive:!1}),p("gesturestart",D=>{if(ce.size)return;D.preventDefault();const Y=Ie(D.clientX,D.clientY);fn={zoom:j.zoom,spot:yi(Y),m:Y}}),p("gesturechange",D=>{fn&&(D.preventDefault(),Ra(fn.zoom/D.scale,fn.spot,fn.m))}),p("gestureend",()=>{fn=null}),n.style.cursor="grab";let di=0,La=0,Ts=0,dr=!1,Pu=I;function nn(D=2){Ts=Math.max(Ts,D),dr&&!di&&(La=performance.now(),to=0,di=requestAnimationFrame(Ia))}let Qr=0,to=0;function lp(D){if(!(f.maxFps>0))return!1;const Y=1e3/f.maxFps;return Qr+=to?D-to:Y,to=D,Qr<Y-1.5?!0:(Qr=Math.min(Qr-Y,Y),!1)}const Da=.08,cp=.5,hr=()=>Math.min(window.devicePixelRatio||1,f.pixelRatio),Lu=()=>f.motionPixelRatio>0?Math.min(hr(),f.motionPixelRatio):hr();let eo=Da,As=0;function Du(D,Y=!1,nt=!1){return!Y&&D===As?!1:(As=D,_.setPixelRatio(D),_.setSize(At,wt,!1),Et?.setPixelRatio(D),Et?.setSize(At,wt),Ct&&(_.getDrawingBufferSize(Zt),Ct.setSize(Zt.x,Zt.y,nt)),!0)}function Ia(D){if(di=0,lp(D)){dr&&(di=requestAnimationFrame(Ia));return}const Y=Math.min(.05,(D-La)/1e3);La=D;let nt=xt(Y);eo=nt&&Ot>=cp||vt?0:eo+Y;const ht=q.some(Wt=>Wt.movie.playing),_t=eo<Da||ht?Lu():hr(),qt=_t>As&&As>0&&f.sharpFade>0&&!!Ct&&f.glow&&f.glowLite;Du(_t,!1,qt)&&(nt=!0,qt&&Ct.startFade(f.sharpFade)),Ct?.fading&&(nt=!0),nt=ut(Y)||nt;for(const Wt of rt.values())nt=Wt.update(Y)||nt;for(const Wt of he.values())nt=Wt.update(Y)||nt;nt=Lt.update(Y)||nt;for(const Wt of N.values()){const Qt=Wt.material.opacity,ae=Wt.userData.goal;Math.abs(Qt-ae)>.005?(Wt.material.opacity=Qt+(ae-Qt)*(1-Math.exp(-Y*8)),nt=!0):Qt!==ae&&(Wt.material.opacity=ae,nt=!0)}if(B>0||!nt&&(C||Math.abs(j.az-Pu)>1)){if(B>0||C)for(const Wt of Dt)Wt.needsUpdate=!0;_.shadowMap.needsUpdate=!0,B=Math.max(0,B-1),C=!1,Pu=j.az,nt=!0}(nt||Ts>0)&&(lt(Y),Ts=Math.max(0,Ts-1),ie&&nt&&i({...ie,...qe(ie)})),dr&&(nt||Ts>0||As!==hr()&&!q.some(Wt=>Wt.movie.playing))&&(di=requestAnimationFrame(Ia))}function no(){const D=n.getBoundingClientRect();!D.width||!D.height||(At=D.width,wt=D.height,Du(eo<Da?Lu():hr(),!0),P.aspect=At/wt,P.setViewOffset(At,wt,ne/2,-(se-jt)/2,At,wt),P.updateProjectionMatrix(),E(),nn(3))}const io={lights:rt,acs:he,zoneMeshes:N,setInsets(D,Y,nt=0){se=D,jt=Y,ne=nt,no()},resize:no,get level(){return S.id},setLevel(D){const Y=x.get(D);!Y||Y===S||(S=Y,xe(),j.focus&&Uu(j.focus)!==S.id&&(j.focus=null),Ge(j.az),E(),K(),nn(4),a(S.id))},focus(D){const Y=D&&Uu(D);Y&&Y!==S.id&&io.setLevel(Y),j.focus=D,j.zoom=D?1:Tt.zoom,D?j.pan.set(0,0,0):j.pan.copy(Tt.pan),j.goal.az=Rt(D?.kind==="ac"?Iu(he.get(D.id).cfg):Tt.az,j.goal.az),j.goal.el=D?.kind==="ac"?30:Tt.el,E(),et(),nn()},setTimers(D){let Y=!1;for(const[nt,ht]of rt)Y=ht.setTimer(D.get(nt)||null)||Y;Y&&nn(2)},setPresence(D,Y){Lt.set(D,Y),rt.get(D)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),nn(3)},setGraphics(D){const Y=f.batch;if(Object.assign(f,D),("pixelRatio"in D||"motionPixelRatio"in D)&&no(),("glow"in D||"glowLite"in D)&&f.glow&&(f.glowLite?ue():kt()),"glowSamples"in D&&Ct&&(Ct.dispose(),Ct=null),f.glowLite&&Et&&Yt(),"shadowMix"in D&&f.shadowMix!==!1&&(pe.castShadow=f.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){Gt="",fe();for(const nt of Dt)nt.needsUpdate=!0}if("sunShadows"in D&&(pe.castShadow=f.sunShadows),"sunDetail"in D&&(pe.shadow.mapSize.setScalar(f.sunDetail),pe.shadow.map?.dispose(),pe.shadow.map=null),"windowLight"in D)for(const{beam:nt}of tt)nt.visible=f.windowLight;return B=3,_.shadowMap.needsUpdate=!0,nn(4),"antialias"in D&&D.antialias!==_.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Y||"fastShaders"in D&&!!D.fastShaders!==g.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==g.lightCull},get graphics(){return{...f,drawnPixelRatio:_.getPixelRatio(),size:[Math.round(At),Math.round(wt)],fault:rs}},measure(D=3){return new Promise(Y=>{const nt=j.goal.az;let ht=0;const _t=performance.now(),qt=Wt=>{ht++,j.goal.az=nt+(Wt-_t)/1e3*40,E(),nn(2),Wt-_t<D*1e3?requestAnimationFrame(qt):(j.goal.az=nt,E(),nn(3),Y(Math.round(ht/(Wt-_t)*1e4)/10))};requestAnimationFrame(qt)})},bench(D=4){return new Promise(Y=>{const nt=j.goal.az;Xt=[],He=[],_.info.autoReset=!1;const ht=performance.now(),_t=(Wt,Qt)=>{const ae=[...Wt].sort((Re,Tn)=>Re-Tn);return ae.length?Math.round(ae[Math.min(ae.length-1,Math.floor(ae.length*Qt))]*10)/10:null},qt=Wt=>{if(j.goal.az=nt+(Wt-ht)/1e3*40,E(),nn(2),Wt-ht<D*1e3){requestAnimationFrame(qt);return}const Qt=Xt,ae=He,Re=ae.slice(1).map((Tn,so)=>Tn-ae[so]);Xt=null,_.info.autoReset=!0,j.goal.az=nt,E(),nn(3),Y({fps:Math.round(ae.length/((Wt-ht)/1e3)*10)/10,frameMed:_t(Re,.5),frameP90:_t(Re,.9),frameP99:_t(Re,.99),maxFps:f.maxFps||0,cpuMed:_t(Qt,.5),cpuP90:_t(Qt,.9),calls:Pe.calls,tris:Pe.tris,programs:_.info.programs?.length,lights:pt?.filter(Tn=>Tn.visible&&bt(Tn)).length??null,fastShaders:{...Nc},renderPixelRatio:As,graphics:io.graphics})};requestAnimationFrame(qt)})},setSun(D){Ft=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,ft(),B=2,nn(3)},setGroups(D){for(const Y of N.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();N.clear();for(const Y of t.levels){const{group:nt,meshes:ht}=Ey(t,D,Y);U.get(Y.id).group.add(nt);for(const[_t,qt]of ht)qt.userData.goal=z,qt.material.opacity=z,N.set(`${Y.id}|${_t}`,qt)}nn(3)},showGroup(D,Y){for(const[nt,ht]of N)nt.endsWith(`|${D}`)&&(ht.userData.goal=Y?1:z);nn()},highlight(D,Y){const nt=rt.get(D);return nt?(nt.cfg.level!==S.id&&io.setLevel(nt.cfg.level),nt.highlight(Y),nn(),!0):!1},resetView(){Tt.az=I,Tt.el=F,Tt.zoom=1,Tt.pan.set(0,0,0),j.zoom=1,j.pan.set(0,0,0),j.goal.az=Rt(j.focus?.kind==="ac"?Iu(he.get(j.focus.id).cfg):I,j.goal.az),j.goal.el=j.focus?.kind==="ac"?30:F,E(),et(),nn()},intro(){yt({instant:!0});for(const D of rt.values())D.level=0,D.write();for(const D of he.values())D.power=0;yt({stagger:!0}),E(),j.az=j.goal.az-16,j.el=j.goal.el+9,j.dist=j.goal.dist*1.28,j.target.copy(j.goal.target),nn(4)},setRunning(D){dr=D,D?nn(4):di&&(cancelAnimationFrame(di),di=0)},renderer:_,dispose({keepRenderer:D=!1}={}){Mt(),m.abort(),dr=!1,di&&cancelAnimationFrame(di),di=0,Yt(),mt?.dispose(),Ct?.dispose();for(const ht of k)ht.dispose();if(!D){_.dispose(),_.forceContextLoss();return}const Y=new Set,nt=ht=>{ht&&!Y.has(ht)&&(Y.add(ht),ht.dispose())};b.traverse(ht=>{nt(ht.geometry);for(const _t of[].concat(ht.material||[]))if(!$x(_t)){for(const qt of Object.values(_t))qt?.isTexture&&!qt.userData.shared&&nt(qt);nt(_t)}ht.isLight&&ht.shadow?.map&&ht.shadow.dispose()}),b.environment?.isTexture&&nt(b.environment),b.background?.isTexture&&nt(b.background)},settle(D=6){for(let Y=0;Y<D;Y+=.05){xt(.05),ut(.05);for(const nt of rt.values())nt.update(.05);for(const nt of he.values())nt.update(.05)}for(const Y of Dt)Y.needsUpdate=!0;_.shadowMap.needsUpdate=!0,lt(0)}},Iu=D=>I+(tM[D.wall]??0);function Uu(D){return D.kind==="room"?t.rooms.find(Y=>Y.id===D.id)?.level:(D.kind==="ac"?he:rt).get(D.id)?.cfg.level}return yt({instant:!0}),no(),xt(0,!0),io}const tM={north:-14,west:14,south:0,east:0};function T(n,t,...e){const[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[o,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")Object.assign(r.style,a);else if(o==="vars")for(const[c,u]of Object.entries(a))r.style.setProperty(c,u);else r.setAttribute(o,a===!0?"":a);for(const o of e.flat(1/0))o==null||o===!1||r.append(o instanceof Node?o:document.createTextNode(String(o)));return r}const Wn=(n,t,e)=>Math.min(e,Math.max(t,n));function Ur({min:n,max:t,step:e=1,value:i,gradient:s,compact:r=!1,labels:o,onInput:a,detent:c=e}){const u=T("div.slider-fill"),l=T("div.slider-thumb"),h=T("div.slider-track",{vars:{"--gradient":s}},u,l),d=T(`div.slider${r?".compact":""}`,h,o?T("div.slider-scale",T("span",o[0]),T("span",o[1])):null);let f=i;const g=b=>{f=b,_(),a(f)},_=()=>{d.style.setProperty("--p",String(Wn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const m=b=>{const P=h.getBoundingClientRect(),M=P.height,R=Wn((b.clientX-P.left-M/2)/(P.width-M),0,1),w=n+R*(t-n);return Wn(Math.round(w/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),d.classList.add("dragging");const P=m(b);P!==f&&g(P)}),h.addEventListener("pointermove",b=>{if(!d.classList.contains("dragging"))return;const P=m(b);P!==f&&g(P)});const p=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),_(),{el:d,set(b){b!==f&&!d.classList.contains("dragging")&&(f=b,_())}}}function eM(n,t,e,{onClose:i}={}){const s=T("div.menu");let r=!1;const o=()=>{r||(r=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",c,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=m=>{s.contains(m.target)||(t.contains(m.target)&&m.stopPropagation(),o())},c=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};for(const m of e){if(m==="-"){s.append(T("hr"));continue}s.append(T(`button${m.selected?".selected":""}`,{onclick:()=>{o(),m.action()}},T("span",m.label),m.icon))}n.append(s);const u=n.getBoundingClientRect(),l=t.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=l.top-u.top<d+16,g=Wn(l.right-u.left-h,10,u.width-h-10);s.style.left=`${g}px`,s.style.top=f?`${l.bottom-u.top+8}px`:`${l.top-u.top-d-8}px`;const _=Wn((l.left+l.width/2-u.left-g)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",c,!0)},0),o}function nM(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,r=Math.max(e,i,s),o=r-Math.min(e,i,s);let a=0;return o>0&&(r===e?a=(i-s)/o%6:r===i?a=(s-e)/o+2:a=(e-i)/o+4,a=(a*60+360)%360),{h:a,s:r===0?0:o/r,v:r}}function wl(n,t,e=1){const i=s=>{const r=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(r,4-r,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const El=.12;function iM({value:n,onInput:t}){const e=T("div.pad-thumb"),i=T("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const r=(u,l,h)=>{i.classList.remove("empty"),e.style.left=`${u*100}%`,e.style.top=`${l*100}%`,e.style.background=h},o=u=>{const l=u&&nM(u);if(!l){i.classList.add("empty");return}r(l.h/360,Wn((1-l.s)/(1-El),0,1),wl(l.h,l.s,1))},a=u=>{const l=i.getBoundingClientRect(),h=Wn((u.clientX-l.left)/l.width,0,1),d=Wn((u.clientY-l.top)/l.height,0,1),f=wl(Math.min(359.9,h*360),1-d*(1-El),1);r(h,d,f),t(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const c=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",c),i.addEventListener("pointercancel",c),i.addEventListener("keydown",u=>{const l={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!l)return;u.preventDefault();const h=Wn((parseFloat(e.style.left)||0)/100+l[0],0,1),d=Wn((parseFloat(e.style.top)||0)/100+l[1],0,1),f=wl(Math.min(359.9,h*360),1-d*(1-El),1);r(h,d,f),t(f)}),o(n),{el:i,set(u){s||o(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Jf(s);i.appendChild(r)}),i},rM=(n,t={})=>{const i={...sM,...t};return Jf(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CM=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Al=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Ah={power:_b,sun:Eh,sofa:Ib,film:FM,moon:ub,door:DM,ceiling:qM,pendant:jM,spots:yh,floor:KM,table:YM,strip:wh,chandelier:GM,sconce:JM,track:Nb,linear:Mh,cove:fb,mirror:xb,garden:kM,downlight:AM,pictureLight:HM,stepLight:zM,uplight:Hb,lantern:ZM,cluster:lM,ring:$b,flood:Eh,utensils:Zb,pencil:mb,wand:Qb,car:_M,evCharger:NM,curtain:hb,shutter:mM,cool:Db,heat:OM,dry:UM,fan:Al,auto:Mb,wind:tS,leaf:eb,down:yM,back:MM,plus:vb,minus:Mh,thermo:Vb,sliders:Pb,check:xM,home:WM,settings:Tb,ac:aM,folder:BM,plug:bh,dim:zb,bright:Bb,tv:qb,bed:fM,palette:db,sparkles:wh,close:eS,shield:Ab,link:nb,copy:PM,chat:lb,book:gM,terminal:Gb,rotate:bb,globe:VM,laptop:QM,clock:CM,box:Tl,download:IM,undo:Yb,activity:oM,key:XM,external:dM,camera:vM,stop:kb,homeassistant:$M,phone:Lb,radar:Sh,ok:TM,alert:EM,next:bM,unlink:Kb,spinner:sb,bridge:wb,bulb:yh,list:ib,trash:Xb,fit:Eb,redo:yb,map:ob,opening:LM,furniture:uM,layers:tb,stairs:wM,rotateCw:Sb,zoomIn:nS,zoomOut:iS,split:Ob,duplicate:RM,window:cM,room:Fb,switch:Wb,outlet:bh,ceilingFan:Al,speaker:Ub,soundbar:hM,appliance:Tl,washer:Th,dryer:Th,fridge:Tl,maximize:ab,minimize:cb,lock:rb,presence:Sh,bike:pM,floorFan:Al,volume:Jb,muted:jb,play:gb,pause:pb,skipBack:Cb,skipFwd:Rb,up:SM};function Ut(n,t=18,e=1.8){const i=rM(Ah[n]||Ah.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const kc="house3d:kiosk",Bc="house3d-kiosk",sS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,rS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function jf(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function Ch(n,t){if(!n||n.getElementById(Bc))return!!n;const e=document.createElement("style");return e.id=Bc,e.textContent=t,n.appendChild(e),!0}function Rh(n){n?.getElementById(Bc)?.remove()}const Eu=()=>{try{return localStorage.getItem(kc)==="1"}catch{return!1}};function Qf(){const{main:n,root:t}=jf(),e=Ch(n,sS),i=Ch(t,rS);return e&&i}function tp(){const{main:n,root:t}=jf();Rh(n),Rh(t)}function oS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function aS(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function lS(){const n=!Eu();try{n?localStorage.setItem(kc,"1"):localStorage.removeItem(kc)}catch{}return n?(oS(),{on:n,ok:Qf()}):(tp(),aS(),{on:n,ok:!0})}function cS(){if(Eu()){let n=0;const t=setInterval(()=>{(Qf()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",tp)}const Cl=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),Ph=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Rl="house3d_auto_",Tu=["light","switch","cover","fan","climate","media_player","scene","script","input_boolean","lock"],Au=["light","switch","cover","binary_sensor","input_boolean","media_player","climate","lock","person","device_tracker"],Cu=["sensor"],Lh=n=>String(n).padStart(2,"0"),uS=n=>`${n<0?"-":""}${Lh(Math.floor(Math.abs(n)/60))}:${Lh(Math.abs(n)%60)}:00`;function si(n){const t=un();if(!t)return[];const e=i=>{const s=t.entities?.[i],r=s?.area_id||t.devices?.[s?.device_id]?.area_id;return r&&t.areas?.[r]?.name||""};return Object.values(t.states).filter(i=>n.includes(i.entity_id.split(".")[0])&&!t.entities?.[i.entity_id]?.hidden).map(i=>({id:i.entity_id,name:i.attributes.friendly_name||i.entity_id,area:e(i.entity_id),domain:i.entity_id.split(".")[0],dc:i.attributes.device_class||"",unit:i.attributes.unit_of_measurement||""})).sort((i,s)=>(i.area+i.name).localeCompare(s.area+s.name))}const Zr=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"",Ru=(n,t)=>n.find(e=>e.id===t);function Ar(n,t,e,{multi:i=!1,placeholder:s="Search a device…"}={}){let r=i?[...t||[]]:t||null;const o=T("input.rt-input",{type:"search",placeholder:s}),a=T("div.au-menu"),c=T("div.au-chips"),u=T("div.au-picker",c,o,a),l=()=>{c.replaceChildren(...(i?r:r?[r]:[]).map(d=>T("span.au-chip",Zr(Ru(n,d))||d,T("button",{"aria-label":"Remove",onclick:()=>{r=i?r.filter(f=>f!==d):null,l(),e(r)}},"×")))),o.hidden=!i&&!!r},h=()=>{const d=o.value.trim().toLowerCase();if(!d){a.replaceChildren();return}const f=n.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(d)).slice(0,8);a.replaceChildren(...f.map(g=>T("button.au-opt",{onclick:()=>{r=i?[...new Set([...r,g.id])]:g.id,o.value="",a.replaceChildren(),l(),e(r)}},T("b",g.name),T("small",`${g.area||g.domain}`))))};return o.addEventListener("input",h),l(),u}const fs=(n,t,e)=>{const i=T("div.disp-seg"),s=()=>i.replaceChildren(...n.map(([r,o])=>T(`button.pill${t()===r?".on":""}`,{onclick:()=>{e(r),s()}},o)));return s(),i},Cr=(n,t,{min:e=0,max:i=999,step:s=1,width:r=80}={})=>T("input.rt-input",{type:"number",min:e,max:i,step:s,value:n,style:{width:`${r}px`},oninput:o=>t(Number(o.target.value))});function dS(n){const t=n.triggers.map(s=>s.type==="time"?{trigger:"time",at:`${s.at}:00`}:s.type==="sun"?{trigger:"sun",event:s.event,...s.offset?{offset:uS(s.offset)}:{}}:s.type==="state"?{trigger:"state",entity_id:s.entity,to:s.to,...s.for?{for:{minutes:s.for}}:{}}:s.type==="above"||s.type==="below"?{trigger:"numeric_state",entity_id:s.entity,[s.type]:s.value}:null).filter(Boolean),e=n.conditions.map(s=>s.type==="days"?{condition:"time",weekday:s.days}:s.type==="between"?{condition:"time",after:`${s.after}:00`,before:`${s.before}:00`}:s.type==="dark"?{condition:"state",entity_id:"sun.sun",state:"below_horizon"}:s.type==="state"?{condition:"state",entity_id:s.entity,state:s.is}:null).filter(Boolean),i=n.actions.flatMap(s=>{if(s.type==="on"||s.type==="off"||s.type==="toggle"){if(!s.entities?.length)return[];const r=s.entities.filter(o=>o.startsWith("light."));if(s.type==="on"&&s.brightness&&r.length){const o=s.entities.filter(a=>!a.startsWith("light."));return[{action:"light.turn_on",target:{entity_id:r},data:{brightness_pct:s.brightness}},...o.length?[{action:"homeassistant.turn_on",target:{entity_id:o}}]:[]]}return[{action:`homeassistant.turn_${s.type==="toggle"?"toggle":s.type}`.replace("turn_toggle","toggle"),target:{entity_id:s.entities}}]}if(s.type==="scene"&&s.entity)return[{action:"scene.turn_on",target:{entity_id:s.entity}}];if(s.type==="wait")return[{delay:{minutes:s.minutes||1}}];if(s.type==="notify"){const r={title:s.title||"Home",message:s.message||""};return s.target==="persistent"?[{action:"persistent_notification.create",data:r}]:[{action:`notify.${s.target}`,data:r}]}return[]});return{id:n.id,alias:n.name,description:`Made in House 3D. ${hS(n)}`,mode:"restart",triggers:t,conditions:e,actions:i}}function hS(n){const t=[...si(Au),...si(Tu),...si(Cu)],e=r=>Zr(Ru(t,r))||r,i=n.triggers.map(r=>r.type==="time"?`at ${r.at}`:r.type==="sun"?`${r.event}${r.offset?` ${r.offset>0?"+":""}${r.offset}m`:""}`:r.type==="state"?`${e(r.entity)} → ${r.to}${r.for?` for ${r.for}m`:""}`:`${e(r.entity)} ${r.type} ${r.value}`).join(" or "),s=n.actions.map(r=>r.type==="wait"?`wait ${r.minutes}m`:r.type==="notify"?"notify":r.type==="scene"?`scene ${e(r.entity)}`:`${r.type} ${(r.entities||[]).length} device${(r.entities||[]).length===1?"":"s"}`).join(", then ");return`When ${i||"…"}: ${s||"…"}`}function ep(n){const t=o=>o==null?[]:Array.isArray(o)?o:[o],e=o=>{if(o==null)return 0;if(typeof o=="object")return(o.hours||0)*60+(o.minutes||0);const[a,c]=String(o).replace("-","").split(":").map(Number);return(String(o).startsWith("-")?-1:1)*((a||0)*60+(c||0))},i=t(n.triggers||n.trigger).map(o=>{const a=o.trigger||o.platform;return a==="time"?{type:"time",at:String(o.at||"22:00").slice(0,5)}:a==="sun"?{type:"sun",event:o.event||"sunset",offset:e(o.offset)}:a==="state"?{type:"state",entity:t(o.entity_id)[0],to:o.to||"on",for:e(o.for)}:a==="numeric_state"?{type:o.above!=null?"above":"below",entity:t(o.entity_id)[0],value:o.above??o.below}:null}).filter(Boolean),s=t(n.conditions||n.condition).map(o=>o.condition==="time"&&o.weekday?{type:"days",days:t(o.weekday)}:o.condition==="time"?{type:"between",after:String(o.after||"18:00").slice(0,5),before:String(o.before||"23:00").slice(0,5)}:o.condition==="state"&&o.entity_id==="sun.sun"?{type:"dark"}:o.condition==="sun"?{type:"dark"}:o.condition==="state"?{type:"state",entity:t(o.entity_id)[0],is:o.state||"on"}:null).filter(Boolean),r=t(n.actions||n.action).map(o=>{const a=o.action||o.service||"",c=t(o.target?.entity_id||o.entity_id||o.data?.entity_id);return o.delay!=null?{type:"wait",minutes:Math.max(1,e(o.delay))}:/scene\.turn_on/.test(a)?{type:"scene",entity:c[0]}:/notify\./.test(a)?{type:"notify",target:a.split(".")[1],title:o.data?.title||"",message:o.data?.message||""}:/persistent_notification\.create/.test(a)?{type:"notify",target:"persistent",title:o.data?.title||"",message:o.data?.message||""}:/toggle$/.test(a)?{type:"toggle",entities:c}:/turn_off$|close_cover$/.test(a)?{type:"off",entities:c}:/turn_on$|open_cover$/.test(a)?{type:"on",entities:c,brightness:o.data?.brightness_pct||null}:null}).filter(Boolean);return{id:n.id,name:n.alias||"Automation",triggers:i,conditions:s,actions:r}}function fS(){const n=si(["light"]),t=si(["binary_sensor"]).find(o=>o.dc==="motion"||o.dc==="occupancy"),e=si(["cover"]),i=Object.keys(un()?.services?.notify||{}).find(o=>o.startsWith("mobile_app_"))||"persistent",s=n.filter(o=>/outdoor|garden|facade|entrance|gate/i.test(`${o.area} ${o.name}`)).map(o=>o.id).slice(0,6),r=n[0]?.id;return[r&&{title:`Tell me when ${Zr(n[0])} turns on`,a:{name:`${n[0].name} on → notify`,triggers:[{type:"state",entity:r,to:"on"}],conditions:[],actions:[{type:"notify",target:i,title:"Home",message:`${Zr(n[0])} turned on`}]}},s.length&&{title:"Outdoor lights on at sunset, off at midnight",a:{name:"Outdoor lights",triggers:[{type:"sun",event:"sunset",offset:0}],conditions:[],actions:[{type:"on",entities:s},{type:"wait",minutes:300},{type:"off",entities:s}]}},t&&r&&{title:`Motion at ${t.area||t.name} at night → light on for 3 min`,a:{name:"Night motion light",triggers:[{type:"state",entity:t.id,to:"on"}],conditions:[{type:"dark"}],actions:[{type:"on",entities:[n.find(o=>o.area&&o.area===t.area)?.id||r],brightness:40},{type:"wait",minutes:3},{type:"off",entities:[n.find(o=>o.area&&o.area===t.area)?.id||r]}]}},e.length&&{title:"Close all curtains / shutters at sunset",a:{name:"Close covers at sunset",triggers:[{type:"sun",event:"sunset",offset:15}],conditions:[],actions:[{type:"off",entities:e.map(o=>o.id)}]}},n.length&&{title:"Everything off at 1:00 on weekdays",a:{name:"Lights off at night",triggers:[{type:"time",at:"01:00"}],conditions:[{type:"days",days:["sun","mon","tue","wed","thu"]}],actions:[{type:"off",entities:n.map(o=>o.id)}]}}].filter(Boolean)}function np(){const n=un();return Object.keys(n?.states||{}).find(t=>t.startsWith("ai_task."))||null}async function pS(n){const t=un(),e=np();if(!e)throw new Error("no-ai");const i=[...si(Tu),...si(Au),...si(Cu)].filter((u,l,h)=>h.findIndex(d=>d.id===u.id)===l).map(u=>`${u.id} | ${Zr(u)}${u.dc?` | ${u.dc}`:""}${u.unit?` | ${u.unit}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(u=>u.startsWith("mobile_app_")),r=`You write Home Assistant automations. The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences, in Home Assistant's automation format:
{"alias": "...", "triggers": [...], "conditions": [...], "actions": [...]}
Use only: triggers "time" (at HH:MM:SS), "sun" (event sunset|sunrise, offset "+/-HH:MM:SS"), "state" (entity_id, to, optional for {minutes}), "numeric_state" (entity_id, above|below);
conditions "time" (weekday list of mon..sun, or after/before), "state" (entity_id, state; use sun.sun below_horizon for "at night");
actions "homeassistant.turn_on|turn_off|toggle" or "light.turn_on" (data brightness_pct) with target.entity_id list, "scene.turn_on", {"delay": {"minutes": N}},
"notify.<service>" with data title/message (phones: ${s.join(", ")||"none"}), "persistent_notification.create".
Pick entity ids ONLY from this list (id | area · name | class | unit):
${i}`,o=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:r,entity_id:e},return_response:!0}),a=o?.response?.data??o?.response,c=typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a;return ep(c)}function mS(n,t){const e=un(),i=si(Au),s=si(Tu),r=si(Cu),o=si(["scene"]),a=Object.keys(e?.services?.notify||{}).filter(h=>h.startsWith("mobile_app_"));async function c(){t.headSlot.replaceChildren();const h=Object.values(e?.states||{}).filter(p=>p.entity_id.startsWith("automation.")&&String(p.attributes.id||"").startsWith(Rl)),d=Object.values(e?.states||{}).filter(p=>p.entity_id.startsWith("automation.")&&!String(p.attributes.id||"").startsWith(Rl)),f=T("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),g=T("button.pill.primary",{onclick:()=>m()},Ut("sparkles",14),"Make it"),_=T("div.au-ai-note");async function m(){const p=f.value.trim();if(!p){t.toast("Write your idea first");return}if(!np()){_.replaceChildren(Ut("alert",14),T("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile, pick a ready-made idea below or build it step by step."));return}g.disabled=!0,_.replaceChildren(Ut("spinner",14),T("span","Thinking…"));try{const b=await pS(p);b.id=null,_.replaceChildren(),t.toast("Here is a draft: check it, then Save"),l(b)}catch(b){_.replaceChildren(Ut("alert",14),T("span",`The AI could not make it: ${b?.message||b}. Try saying it differently, or build it below.`))}finally{g.disabled=!1}}Cl(n,T("div.au-ai",f,T("div.au-ai-row",g,T("button.pill",{onclick:()=>l(null)},Ut("plus",14),"Build step by step"))),_,T("div.field-label",T("span","Ideas")),T("div.au-ideas",fS().map(p=>T("button.au-idea-btn",{onclick:()=>l({...p.a,id:null})},Ut("wand",14),p.title))),T("div.field-label",T("span",`Made here (${h.length})`)),h.length?T("div.rt-list",h.map(p=>u(p,!0))):T("div.sheet-note","None yet."),d.length?T("div.field-label",T("span",`Other automations in Home Assistant (${d.length})`)):null,d.length?T("div.rt-list",d.map(p=>u(p,!1))):null)}function u(h,d){const f=h.state==="on",g=T(`button.round${f?".on":""}`,{title:f?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",f?"turn_off":"turn_on",{entity_id:h.entity_id}),setTimeout(c,400)}},Ut("power",15));return T("div.rt-row",T("span.rt-ic",Ut("wand",17)),T("div.rt-txt",T("b",h.attributes.friendly_name),T("small",f?h.attributes.last_triggered?`Last ran ${new Date(h.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),T("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:h.entity_id}),t.toast("Running")}},Ut("play",15)),g,d?T("button.round",{title:"Edit",onclick:async()=>{const _=await e.callApi("GET",`config/automation/config/${h.attributes.id}`);l(ep({..._,id:h.attributes.id}))}},Ut("pencil",15)):null,d?T("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${h.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${h.attributes.id}`),t.toast("Deleted"),setTimeout(c,600))}},Ut("trash",15)):null)}function l(h){const d=h?structuredClone(h):{id:null,name:"",triggers:[{type:"state",entity:null,to:"on",for:0}],conditions:[],actions:[{type:"notify",target:a[0]||"persistent",title:"Home",message:""}]},f=T("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:d.name,oninput:w=>{d.name=w.target.value}}),g=T("div.au-steps"),_=T("div.au-steps"),m=T("div.au-steps"),p=(w,O,...y)=>T("div.au-step",T("div.au-step-head",T("b",w),O?T("button.round",{"aria-label":"Remove",onclick:O},Ut("close",13)):null),...y),b=()=>g.replaceChildren(...d.triggers.map((w,O)=>{const y=d.triggers.length>1?()=>{d.triggers.splice(O,1),b()}:null,v=fs([["state","A device changes"],["time","At a time"],["sun","Sunset / sunrise"],["above","A sensor value"]],()=>w.type==="below"?"above":w.type,S=>{d.triggers[O]=S==="time"?{type:"time",at:"22:00"}:S==="sun"?{type:"sun",event:"sunset",offset:0}:S==="above"?{type:"above",entity:null,value:30}:{type:"state",entity:null,to:"on",for:0},b()});let x=null;if(w.type==="time"&&(x=T("input.rt-input.rt-time",{type:"time",value:w.at,oninput:S=>{w.at=S.target.value||"22:00"}})),w.type==="sun"&&(x=T("div.au-line",fs([["sunset","Sunset"],["sunrise","Sunrise"]],()=>w.event,S=>{w.event=S}),T("span","minutes ±"),Cr(w.offset,S=>{w.offset=S},{min:-240,max:240,width:76}))),w.type==="state"){const S=(w.entity||"").split(".")[0],I=S==="cover"?[["open","Opens"],["closed","Closes"]]:S==="binary_sensor"?[["on","Detects / opens"],["off","Clears / closes"]]:S==="person"||S==="device_tracker"?[["home","Comes home"],["not_home","Leaves"]]:[["on","Turns on"],["off","Turns off"]];x=T("div",Ar(i,w.entity,F=>{w.entity=F,b()}),w.entity?T("div.au-line",fs(I,()=>w.to,F=>{w.to=F}),T("span","and stays for"),Cr(w.for||0,F=>{w.for=F},{width:70}),T("span","min")):null)}return(w.type==="above"||w.type==="below")&&(x=T("div",Ar(r,w.entity,S=>{w.entity=S,b()},{placeholder:"Search a sensor (temperature, humidity…)"}),T("div.au-line",fs([["above","Goes above"],["below","Goes below"]],()=>w.type,S=>{w.type=S}),Cr(w.value,S=>{w.value=S},{min:-100,max:1e4,step:.5,width:90}),T("span",Ru(r,w.entity)?.unit||"")))),p(O?"Or when":"When",y,v,x)}),T("button.pill.au-add",{onclick:()=>{d.triggers.push({type:"time",at:"22:00"}),b()}},Ut("plus",13),"Another trigger")),P=()=>_.replaceChildren(...d.conditions.map((w,O)=>{const y=()=>{d.conditions.splice(O,1),P()};return w.type==="days"?p("Only on",y,T("div.disp-seg",Ph.map(([v,x])=>T(`button.pill${w.days.includes(v)?".on":""}`,{onclick:()=>{w.days=w.days.includes(v)?w.days.filter(S=>S!==v):[...w.days,v],w.days.length||(w.days=[v]),P()}},x)))):w.type==="between"?p("Only between",y,T("div.au-line",T("input.rt-input.rt-time",{type:"time",value:w.after,oninput:v=>{w.after=v.target.value}}),T("span","and"),T("input.rt-input.rt-time",{type:"time",value:w.before,oninput:v=>{w.before=v.target.value}}))):w.type==="dark"?p("Only when it is dark (after sunset, before sunrise)",y):p("Only if",y,Ar(i,w.entity,v=>{w.entity=v}),fs([["on","is On / open"],["off","is Off / closed"]],()=>w.is,v=>{w.is=v}))}),T("div.disp-seg",T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"days",days:Ph.map(([w])=>w)}),P()}},Ut("plus",13),"Days"),T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"between",after:"18:00",before:"23:59"}),P()}},Ut("plus",13),"Hours"),T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"dark"}),P()}},Ut("plus",13),"Only at night"),T("button.pill.au-add",{onclick:()=>{d.conditions.push({type:"state",entity:null,is:"on"}),P()}},Ut("plus",13),"A device is…"))),M=()=>m.replaceChildren(...d.actions.map((w,O)=>{const y=d.actions.length>1?()=>{d.actions.splice(O,1),M()}:null,v=fs([["on","Turn on"],["off","Turn off"],["toggle","Toggle"],["scene","Scene"],["wait","Wait"],["notify","Notify"]],()=>w.type,S=>{d.actions[O]=S==="wait"?{type:"wait",minutes:5}:S==="notify"?{type:"notify",target:a[0]||"persistent",title:"Home",message:""}:S==="scene"?{type:"scene",entity:null}:{type:S,entities:w.entities||[],brightness:null},M()});let x=null;if(w.type==="on"||w.type==="off"||w.type==="toggle"){const S=(w.entities||[]).some(I=>I.startsWith("light."));x=T("div",Ar(s,w.entities,I=>{w.entities=I,M()},{multi:!0,placeholder:"Add devices… (lights, shutters, AC…)"}),w.type==="on"&&S?T("div.au-line",T("span","Lights at"),Cr(w.brightness||100,I=>{w.brightness=I},{min:1,max:100,width:70}),T("span","%")):null)}return w.type==="scene"&&(x=Ar(o,w.entity,S=>{w.entity=S},{placeholder:"Search a Home Assistant scene…"})),w.type==="wait"&&(x=T("div.au-line",T("span","Wait"),Cr(w.minutes,S=>{w.minutes=S},{min:1,max:1440,width:80}),T("span","minutes, then the next step"))),w.type==="notify"&&(x=T("div",fs([...a.map(S=>[S,S.replace("mobile_app_","").replace(/_/g," ")]),["persistent","Home Assistant"]],()=>w.target,S=>{w.target=S}),T("input.rt-input",{type:"text",placeholder:"Title",value:w.title,oninput:S=>{w.title=S.target.value}}),T("input.rt-input",{type:"text",placeholder:"Message, e.g. The living room light is on",value:w.message,oninput:S=>{w.message=S.target.value}}))),p(O?"Then":"Do",y,v,x)}),T("button.pill.au-add",{onclick:()=>{d.actions.push({type:"on",entities:[],brightness:null}),M()}},Ut("plus",13),"Another step"));async function R(){if(!d.name.trim()){t.toast("Give it a name"),f.focus();return}if(d.triggers.some(w=>(w.type==="state"||w.type==="above"||w.type==="below")&&!w.entity)){t.toast("Pick the device for “When”");return}if(!d.actions.length){t.toast("Add at least one step");return}d.name=d.name.trim(),d.id||=`${Rl}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${d.id}`,dS(d)),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(c,900)}catch(w){t.toast(`Could not save: ${w?.body?.message||w?.message||w}`)}}Cl(n,T("div.field-label",T("span","Name")),f,T("div.field-label",T("span","When")),g,T("div.field-label",T("span","Only if (optional)")),_,T("div.field-label",T("span","Do")),m,T("div.rt-actions",T("button.pill",{onclick:()=>c()},"Cancel"),T("button.pill.primary",{onclick:R},Ut("check",15),"Save"))),t.headSlot.replaceChildren(T("button.pill.primary.rt-save-top",{onclick:R},Ut("check",15),"Save")),b(),P(),M()}if(!e?.callApi||!e.user?.is_admin){Cl(n,T("div.sheet-note","Automations need Home Assistant and an admin user."));return}c()}const Pl=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),gS=["sun","moon","bed","sofa","film","utensils","door","sparkles"],zc=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],vS=[-60,-30,-15,0,15,30,60],_S=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function ip(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":zc.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function xS(n,t){const e={};for(const[i,s]of Object.entries(n)){const r=t.lightCfg.get(i),o=r&&ii(r)?r.link.id:null;if(!o)continue;const a=o.split(".")[0];a==="cover"?e[o]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[o]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[o]={state:s.on?"on":"off"}}return e}function yS(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function Dh(n,t,{remove:e=!1}={}){const i=un();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,r=c=>i.callApi("DELETE",c).catch(()=>{});if(e)return await r(`config/scene/config/${s}`),await r(`config/automation/config/${s}`),{removed:!0};const o=xS(n.lights,t);if(!Object.keys(o).length)return await r(`config/scene/config/${s}`),await r(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:o});const a=yS(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${ip(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:o}}]}):await r(`config/automation/config/${s}`),{linked:Object.keys(o).length,automation:!!a}}async function Ih(){return structuredClone(await Zh()||await qc())}function MS(n,t,e,{tab:i="scenes"}={}){const s=T("div.rt-body"),r=T("div.sheet-sub","Scenes for buttons · automations that run by themselves"),o=T("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",r,o);a.classList.add("rt-sticky");let c=i;const u=T("div.disp-seg.rt-tabs"),l=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([P,M])=>T(`button.pill${c===P?".on":""}`,{onclick:()=>{c=P,l(),h()}},M))),h=()=>c==="autos"?mS(s,{toast:e.toast,headSlot:o}):m(),d=[a,u,s],f=n.lights.filter(P=>!P.dumb&&!(P.plate&&!ii(P))),g=new Map(n.rooms.map(P=>[P.id,P.name])),_=new Map;for(const P of f)_.has(P.room)||_.set(P.room,[]),_.get(P.room).push(P);function m(){o.replaceChildren();const P=n.scenes;Pl(s,T("button.pill.primary.rt-new",{onclick:()=>{p(null)}},Ut("plus",15),"New scene"),P.length?T("div.rt-list",P.map(M=>T("div.rt-row",T("span.rt-ic",Ut(M.icon,18)),T("div.rt-txt",T("b",M.name),T("small",M.routine?ip(M.routine.when):"Button only")),T("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},Ut("play",15)),T("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>p(M)},Ut("pencil",15)),T("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},Ut("trash",15))))):null,T("div.sheet-note",Ut("sparkles",16),T("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function p(P){const M=P?structuredClone({...P,routine:P.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},R=M.routine.when;R.days||=zc.map(([U])=>U),R.at||="22:30",R.offset??=0;const w=T("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:U=>{M.name=U.target.value}}),O=T("div.disp-seg"),y=()=>O.replaceChildren(...gS.map(U=>T(`button.pill.rt-icon${M.icon===U?".on":""}`,{onclick:()=>{M.icon=U,y()}},Ut(U,16)))),v=T("div.rt-devices"),x=()=>v.replaceChildren(...[..._].map(([U,N])=>T("div.rt-room",T("div.rt-room-head",T("b",g.get(U)||U),T("button.pill",{onclick:()=>{for(const V of N)M.lights[V.id]={on:!0,...V.capabilities.includes("brightness")?{brightness:1}:{}};x()}},"All on"),T("button.pill",{onclick:()=>{for(const V of N)M.lights[V.id]={on:!1};x()}},"All off"),T("button.pill",{onclick:()=>{for(const V of N)delete M.lights[V.id];x()}},"Not in scene")),N.map(V=>{const z=M.lights[V.id],it=z?z.on?"on":"off":"skip",rt=Dt=>{Dt==="skip"?delete M.lights[V.id]:Dt==="off"?M.lights[V.id]={on:!1}:M.lights[V.id]={on:!0,...V.capabilities.includes("brightness")?{brightness:z?.brightness??1}:{}},x()},Lt=it==="on"&&V.capabilities.includes("brightness")?Ur({min:5,max:100,step:1,value:Math.round((z.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Dt=>{M.lights[V.id].brightness=Dt/100}}).el:null;return T(`div.rt-dev${it!=="skip"?".picked":""}`,{"data-id":V.id},T("div.rt-dev-top",T("span.rt-dev-ic",Ut(V.type,15)),T("span.rt-dev-name",V.name,ii(V)?null:T("small"," · not linked")),T("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Dt,$t])=>T(`button.pill${it===Dt?".on":""}`,{onclick:()=>rt(Dt)},$t)))),Lt)})))),S=T("div.disp-seg"),I=T("div.rt-when"),F=()=>{S.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([N,V])=>T(`button.pill${R.kind===N?".on":""}`,{onclick:()=>{R.kind=N,F()}},V)));const U=T("div.disp-seg",zc.map(([N,V])=>T(`button.pill${R.days.includes(N)?".on":""}`,{onclick:()=>{R.days=R.days.includes(N)?R.days.filter(z=>z!==N):[...R.days,N],R.days.length||(R.days=[N]),F()}},V)));Pl(I,R.kind==="time"?T("input.rt-input.rt-time",{type:"time",value:R.at,oninput:N=>{R.at=N.target.value||"22:30"}}):null,R.kind==="sunset"||R.kind==="sunrise"?T("div.disp-seg",vS.map(N=>T(`button.pill${R.offset===N?".on":""}`,{onclick:()=>{R.offset=N,F()}},N===0?"On time":`${N>0?"+":"−"}${Math.abs(N)} min`))):null,R.kind!=="none"?T("div.field-label",T("span","Days")):null,R.kind!=="none"?U:null)},k=new Set(f.map(U=>U.id)),L=t.on(U=>{if(!v.isConnected){L();return}if(U.type!=="light"||!k.has(U.id))return;const N=f.find(it=>it.id===U.id),V=t.state.lights[U.id];M.lights[U.id]=V.on?{on:!0,...N.capabilities.includes("brightness")&&V.brightness!=null?{brightness:V.brightness}:{}}:{on:!1},x();const z=v.querySelector(`[data-id="${CSS.escape(U.id)}"]`);z&&(z.scrollIntoView({block:"nearest",behavior:"smooth"}),z.classList.add("flash"),setTimeout(()=>z.classList.remove("flash"),900))}),B=T("button.pill.primary",{onclick:()=>C()},Ut("check",15),"Save");async function C(){if(!M.name.trim()){e.toast("Give the scene a name"),w.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}B.disabled=!0;try{const U=await Ih();U.scenes||=[],M.name=M.name.trim(),M.id||=`${_S(M.name)}_${Math.random().toString(36).slice(2,6)}`;const N={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...R}}};R.kind==="none"&&(N.routine.when={kind:"none"});const V=U.scenes.findIndex(it=>it.id===M.id);V>=0?U.scenes[V]={...U.scenes[V],...N}:U.scenes.push(N);const z=await Dh(N,t);await Hl(U),e.toast(z.skipped?"Saved in House 3D (Home Assistant automations need an admin)":z.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${z.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(U){B.disabled=!1,e.toast(`Could not save: ${U?.message||U}`)}}Pl(s,T("div.field-label",T("span","Name")),w,T("div.field-label",T("span","Icon")),O,T("div.field-label",T("span","Lights")),T("div.rt-tip",Ut("sparkles",14),T("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),T("div.disp-seg",T("button.pill",{onclick:()=>{M.lights={};for(const U of f){const N=t.state.lights[U.id];N?.on&&(M.lights[U.id]={on:!0,...U.capabilities.includes("brightness")&&N.brightness!=null?{brightness:N.brightness}:{}})}x(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),T("button.pill",{onclick:()=>{for(const U of f)M.lights[U.id]={on:!1};x()}},"Everything off"),T("button.pill",{onclick:()=>{M.lights={},x()}},"Clear")),v,T("div.field-label",T("span","When")),S,I,T("div.rt-actions",T("button.pill",{onclick:()=>m()},"Cancel"),B)),o.replaceChildren(T("button.pill.primary.rt-save-top",{onclick:()=>C()},Ut("check",15),"Save")),y(),x(),F(),w.focus()}async function b(P){if(confirm(`Delete “${P.name}”? Its Home Assistant scene and automation go too.`))try{const M=await Ih();M.scenes=(M.scenes||[]).filter(R=>R.id!==P.id),await Dh(P,t,{remove:!0}),await Hl(M),e.toast(`${P.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return l(),h(),{nodes:d,update(){}}}const Ll={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},bS={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},SS={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Uh=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],wS="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",Nh="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",ES="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Dl=new Jt("#17274f"),ms=new Jt,Il=n=>`#${n.getHexString()}`;function Ul(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function TS(n,t){const e=Wn((n-t.min)/(t.max-t.min),0,1);return ms.set("#1c4fc0").lerp(new Jt("#8a3d12"),e).clone()}function AS(n,t,e,{onFocus:i,onMenu:s}){const{state:r}=e,o={room:"all",sheet:null,level:t.levels[0].id};let a=null;const c=new Map(t.rooms.map(H=>[H.id,H.name])),u=t.lights.filter(H=>!H.plate&&!H.dumb&&!H.device);let l=new Map,h=new Map;const d=[];function f(H,lt){const gt=H.members.filter(Ot=>e.lightCfg.get(Ot)?.critical);if(!gt.length){m.toggle(H,lt);return}for(const Ot of H.members)gt.includes(Ot)||e.setLight(Ot,{on:lt});it(`${H.name}: left ${gt.map(Ot=>e.lightCfg.get(Ot).name).join(", ")} as it is (critical)`)}let g=0;const _=H=>(H?.link?.id||"").startsWith("media_player.");let m=null,p=new Map;const b=new Map(t.rooms.map(H=>[H.id,H.level])),P=t.levels.length>1,M=T("canvas",{tabindex:-1}),R=T("div.tooltip"),w=T("div.home-sub"),O=T("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Q},Ut("power",21,2.2)),y=T("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(y)},Ut("settings",17)),v=T("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(v,"scan")},Ut("camera",17)),x=T("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(x,"kiosk")},Ut(Eu()?"minimize":"maximize",17)),S=T("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Yt({kind:"routines",tab:"autos"})},Ut("wand",17)),I=T("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(I,"layout")},Ut("split",17)),F=T("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(F,"agent")},Ut("sparkles",13,2.2),T("span","AI")),k=T("div.scenes"),L=T("div.groups");L.style.display="none";const B=T("div.rooms"),C=T("span.title"),U=T("div.grid"),N=T("section.panel",k,L,B,T("div.list-head",C,T("button.pill",{onclick:()=>Ke(!0)},"All on"),T("button.pill",{onclick:()=>Ke(!1)},"All off")),T("div.devices",U));t.hideRoomList&&N.classList.add("no-list");const V=T("section.sheet.hidden");V.inert=!0;const z=T("div.panel-toast");function it(H,lt=null){z.replaceChildren(...lt?[T("span.toast-ai",Ut("sparkles",13,2.2),lt),T("span",H)]:[H]),z.classList.toggle("ai",!!lt),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const rt=T("div.confirm.hidden"),Lt=T("div.ring.hidden"),Dt=new Map,$t=T("div.floors",{role:"group","aria-label":"Floors",hidden:!P},t.levels.map(H=>{const lt=T("span.count.zero","0"),gt=T("button.floor",{"aria-label":H.name,onclick:()=>{rn(H.id)}},T("span",H.name),lt);return Dt.set(H.id,{b:gt,count:lt}),gt})),q=T("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},Ut("fit",15,2)),J=T("div.card-clip",T("div.stage",M,$t,q),T("div.tint"),T("header.top",T("div.home",T("div.home-badge",Ut("home",17)),T("div",T("div.home-name",t.name),w)),F,x,I,v,S,y,O),R,N,V,z,rt,Lt),St=T("div.card.booting",T("div.notch"),J);n.replaceChildren(St);const Kt=new Map;for(const H of t.scenes){const lt=T("button.scene",{onclick:()=>{e.applyScene(H.id)}},Ut(H.icon,19),H.name);Kt.set(H.id,lt),k.append(lt)}k.append(T("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Yt({kind:"routines"})}},Ut("plus",19),"New"));const Nt="house3d:room",_e=120*1e3,ze=()=>{try{return localStorage.getItem(Nt)||null}catch{return null}},fe=H=>{try{H?localStorage.setItem(Nt,H):localStorage.removeItem(Nt)}catch{}};let he=Date.now();for(const H of["pointerdown","keydown","wheel"])n.addEventListener(H,()=>{he=Date.now()},{capture:!0,passive:!0});function Fe(){const H=ze();H&&xe.has(H)&&o.room!==H&&Ge(H)}setInterval(()=>{!o.sheet&&ze()&&Date.now()-he>_e&&Fe()},15e3);const xe=new Map;for(const H of[{id:"all",name:"All"},...t.rooms.filter(lt=>!lt.hidden&&lt.active!==!1)]){const lt=T("span.count.zero","0"),gt=T("button.room",{onclick:()=>{Ge(H.id)}},H.name,lt);xe.set(H.id,{b:gt,count:lt}),B.append(gt)}function Ge(H){H!=="all"&&!xe.has(H)||(o.room===H&&(H="all"),o.room=H,mt(),jn(),xe.get(H).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(H==="all"?null:{kind:"room",id:H}))}function rn(H){o.room!=="all"&&b.get(o.room)!==H&&(o.room="all",mt()),a?.setLevel(H),Ve(H)}function Ve(H){o.level!==H&&(o.level=H,P&&o.room==="all"&&mt(),jn())}function Be(H){return o.room==="all"||H.room===o.room}function Ke(H){if(o.room==="all"){e.setAllLights(H);return}for(const lt of u)lt.room===o.room&&!lt.critical&&e.setLight(lt.id,{on:H})}function Q(){if(Object.values(r.lights).some(lt=>lt.on)||Object.values(r.acs).some(lt=>lt.on)){e.setAllLights(!1);for(const lt of Object.keys(r.acs))e.acCfg.get(lt).critical||e.setAC(lt,{on:!1})}else e.setAllLights(!0)}const sn=new Map;function pe(H){const lt=H.capabilities.includes("brightness"),gt=()=>H.capabilities.length>0||_(H)||l.has(H.id),Ot=T("div.tile-sub"),j=qn?null:T("button.tile-more",{"aria-label":`${H.name} settings`,onclick:wt=>{wt.stopPropagation(),Yt({kind:"light",id:H.id})}},Ut("sliders",15)),Tt=T(`div.tile${lt?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":H.name},T("div.bubble",Ut(H.plate||H.device||H.capabilities.length?H.type:"plug",19)),T("div.tile-text",T("div.tile-name",H.name),Ot),H.critical?T("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Ut("lock",14,2.2)):null,j,T("div.tile-level"));let Rt=null;Tt.addEventListener("pointerdown",wt=>{if(wt.target.closest(".tile-more")||wt.button!==0)return;Tt.setPointerCapture(wt.pointerId);const se=r.lights[H.id];Rt={x:wt.clientX,y:wt.clientY,start:se.on?se.brightness:0,moved:!1,step:null},Tt.classList.add("pressed"),qn&&gt()&&(Rt.hold=setTimeout(()=>{!Rt||Rt.moved||(Rt=null,Tt.classList.remove("pressed"),Yt({kind:"light",id:H.id}))},420))}),Tt.addEventListener("pointermove",wt=>{if(!Rt)return;const se=wt.clientX-Rt.x;if(Math.hypot(se,wt.clientY-Rt.y)>8&&clearTimeout(Rt.hold),!Rt.moved&&lt&&Math.abs(se)>6&&Math.abs(se)>Math.abs(wt.clientY-Rt.y)&&(Rt.moved=!0,Tt.classList.add("dragging")),Rt.moved){const jt=Wn(Rt.start+se/Tt.clientWidth,0,1),ne=Math.round(jt*20);ne!==Rt.step&&(Rt.step,Rt.step=ne),e.setLight(H.id,jt<.04?{on:!1}:{on:!0,brightness:jt})}});const At=wt=>{if(!Rt)return;const se=!Rt.moved&&wt.type==="pointerup";clearTimeout(Rt.hold),Rt=null,Tt.classList.remove("pressed","dragging"),se&&dt(H.id)};return Tt.addEventListener("pointerup",At),Tt.addEventListener("pointercancel",At),Tt.addEventListener("keydown",wt=>{(wt.key===" "||wt.key==="Enter")&&(wt.preventDefault(),dt(H.id))}),{el:Tt,cfg:H,kind:"light",update(){const wt=r.lights[H.id];Tt.classList.toggle("on",wt.on),Tt.style.setProperty("--c",Il(na(wt,ms))),Tt.style.setProperty("--level",wt.on?String(wt.brightness):"0");const se=h.get(H.id),jt=se?`${Ul(H,wt)} · off in ${Bf(se.left)}`:Ul(H,wt);Ot.textContent=o.room==="all"&&!qn?`${jt} · ${c.get(H.room)}`:jt,Tt.classList.toggle("timing",!!se),j&&(j.hidden=!gt())}}}function G(H){const lt=T("div.tile-sub"),gt=T("div.value"),Ot=T("div.bubble"),j=At=>wt=>{wt.stopPropagation();const se=r.acs[H.id];e.setAC(H.id,{on:!0,target:se.target+At})},Tt=T("div.tile.ac",{role:"button",tabindex:0,"aria-label":H.name,onclick:()=>Yt({kind:"ac",id:H.id})},Ot,T("div.tile-text",T("div.tile-name",H.name),lt),H.critical?T("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Ut("lock",14,2.2)):null,T("div.stepper",T("button",{"aria-label":"Cooler",onclick:j(-1)},Ut("minus",15,2.2)),gt,T("button",{"aria-label":"Warmer",onclick:j(1)},Ut("plus",15,2.2))),T("button.mini-power",{"aria-label":`${H.name} power`,onclick:At=>{At.stopPropagation();const wt=!r.acs[H.id].on;ft(H,wt,()=>{e.setAC(H.id,{on:wt})})}},Ut("power",16,2.2)));Tt.addEventListener("keydown",At=>{At.key==="Enter"&&Yt({kind:"ac",id:H.id})});let Rt=null;return{el:Tt,cfg:H,kind:"ac",update(){const At=r.acs[H.id];Tt.classList.toggle("on",At.on),Tt.classList.toggle("idle",At.on&&At.idle),Tt.style.setProperty("--c",Vn[At.mode]),Rt!==At.mode&&(Ot.replaceChildren(Ut(H.type==="thermostat"?"thermo":At.mode,19)),Rt=At.mode),gt.textContent=`${At.target}°`,lt.textContent=`${At.on?At.idle?"Idle":Ll[At.mode]:"Off"} · Room ${At.roomTemp.toFixed(qn?0:1)}°`}}}for(const H of t.acs)sn.set(H.id,G(H));const A=new Set(t.lights.filter(H=>ii(H)).map(H=>H.id)),tt=new Set(t.lights.filter(H=>H.plate).map(H=>H.id)),ct=H=>H.plate?A.has(H.id):H.dumb?A.has(H.poweredBy)&&tt.has(H.poweredBy):!0;for(const H of t.lights)ct(H)&&sn.set(H.id,pe(H));function dt(H){const lt=e.lightCfg.get(H);ft(lt,!r.lights[H].on,()=>{a?.lights.get(H)?.bump(),e.toggleLight(H)})}const It=H=>["tv","soundbar"].includes(H?.type)||(H?.link?.id||"").startsWith("media_player."),Ft=(H,lt)=>H?.confirm===!0||It(H)&&H?.confirm!==!1||!lt&&H?.confirmOff===!0;function ft(H,lt,gt){if(!Ft(H,lt)){gt();return}const Ot=()=>{rt.classList.add("hidden"),rt.replaceChildren()};rt.replaceChildren(T("div.confirm-box",T("div.confirm-title",`Turn ${H.name} ${lt?"on":"off"}?`),T("div.confirm-actions",T("button.pill",{onclick:Ot},"Cancel"),T("button.pill.primary",{onclick:()=>{Ot(),gt()}},lt?"Turn on":"Turn off")))),rt.classList.remove("hidden"),rt.onclick=j=>{j.target===rt&&Ot()}}function mt(){const H=[];let lt=0;const gt=j=>{j.el.style.setProperty("--i",lt++),H.push(j.el)},Ot=[...t.levels].sort((j,Tt)=>(Tt.id===o.level)-(j.id===o.level));for(const j of Ot){const Tt=H.length;for(const Rt of t.rooms){if(Rt.level!==j.id||o.room!=="all"&&Rt.id!==o.room)continue;const At=[...sn.values()].filter(wt=>wt.cfg.room===Rt.id);At.length&&(o.room==="all"&&H.push(T("div.group-label",Rt.name)),At.filter(wt=>wt.kind==="ac").forEach(gt),At.filter(wt=>wt.kind==="light").forEach(gt))}P&&o.room==="all"&&H.length>Tt&&H.splice(Tt,0,T("div.level-label",j.name))}H.length?qn&&t.lights.some(j=>j.capabilities.length&&Be(j))&&H.push(T("div.grid-hint","Touch and hold a light for brightness and colour")):H.push(T("div.group-label","No devices in this room yet")),U.replaceChildren(...H),U.parentElement.scrollTop=0}let Et=null;function Yt(H){o.sheet=H,H.kind==="group"&&m?.show(p.get(H.id),!0),Et=H.kind==="routines"?MS(t,e,{sheetHead:Ct,toast:it,close:kt},{tab:H.tab||"scenes"}):H.kind==="display"?ye():H.kind==="ac"?ue(H.id):H.kind==="group"?He(H.id):_(e.lightCfg.get(H.id))?Xt(H.id):hn(H.id),clearInterval(g),Et.live&&(g=setInterval(()=>Et?.update(),1e3)),V.replaceChildren(...Et.nodes),N.classList.add("hidden"),V.classList.remove("hidden"),N.inert=!0,V.inert=!1,St.classList.add("detail"),En(),H.kind!=="display"&&H.kind!=="routines"&&i(H.kind==="ac"?H:{kind:"room",id:e.lightCfg.get(H.kind==="group"?p.get(H.id).members[0]:H.id).room}),jn()}function kt(){return o.sheet?(clearInterval(g),o.sheet.kind==="group"&&m?.show(p.get(o.sheet.id),!1),o.sheet=null,Et=null,V.classList.add("hidden"),N.classList.remove("hidden"),N.inert=!1,V.inert=!0,St.classList.remove("detail"),i(o.room==="all"?null:{kind:"room",id:o.room}),jn(),!0):!1}function Ct(H,lt,gt){return T("div.sheet-head",T("button.round",{"aria-label":"Back",onclick:kt},Ut("back",19,2.2)),T("div.sheet-title",T("div.sheet-name",H),lt),gt)}function Zt(H){const lt=T("span.num"),gt=T("div.big",lt,T("small",H));let Ot=null;return{el:gt,set(j,Tt){gt.classList.toggle("off",Tt),j!==Ot&&(Ot!==null&&(lt.classList.remove("tick-up","tick-down"),lt.offsetWidth,lt.classList.add(j>Ot?"tick-up":"tick-down")),lt.textContent=j,Ot=j)}}}function ue(H){const lt=e.acCfg.get(H),gt=()=>r.acs[H],Ot=E=>e.setAC(H,E),j=e.acCfg.get(H),Tt=T("div.sheet-sub"),Rt=T("button.round.power",{"aria-label":"Power",onclick:()=>{const E=!gt().on;ft(j,E,()=>{Ot({on:E})})}},Ut("power",21,2.2)),At=Zt("°C"),wt=T("button.toggle-chip",{onclick:()=>{Ot({eco:!gt().eco})}},Ut("leaf",17),"Eco Mode",T("span.switch")),se=Ur({min:lt.min,max:lt.max,value:gt().target,gradient:wS,labels:[`${lt.min}°`,`${lt.max}°`],onInput:E=>Ot({on:!0,target:E})}),jt=()=>e.acFeatures(H),ne=(E,X,st,et,K)=>{const xt=T("div.option-value");let ut=T("span");const yt=T("button.option",{onclick:()=>{yt.classList.add("open"),eM(J,yt,et().map(Pt=>({label:st[Pt],selected:gt()[E]===Pt,icon:gt()[E]===Pt?Ut("check",16,2.4):null,action:()=>{Ot(E==="mode"?{on:!0,mode:Pt}:{[E]:Pt})}})),{onClose:()=>yt.classList.remove("open")})}},ut,T("span.corner",Ut("down",15,2.2)),T("div.option-label",X),xt);let Mt=null;return{el:yt,update(){xt.textContent=st[gt()[E]];const Pt=K||gt().mode;if(Mt!==Pt){const le=Ut(Pt,24,1.6);ut.replaceWith(le),ut=le,Mt=Pt}}}},me=ne("mode","Mode",Ll,()=>jt().modes,null),Le=ne("fan",qn?"Fan":"Fan speed",bS,()=>jt().fans,"fan"),Xe=ne("swing","Airflow",SS,()=>$p,"wind"),je=T("div.option-value"),on=T("button.option",{onclick:()=>{Ot({sleep:!gt().sleep})}},Ut("moon",24,1.6),T("span.corner.dot"),T("div.option-label","Sleep"),je),ln=T("div.options",me.el,Le.el,on,Xe.el);return{nodes:[Ct(lt.name,Tt,Rt),T("div.readout",At.el,wt),T("div.slider-row",T("button.round",{"aria-label":"Cooler",onclick:()=>{Ot({on:!0,target:gt().target-1})}},Ut("minus",18,2.2)),se.el,T("button.round",{"aria-label":"Warmer",onclick:()=>{Ot({on:!0,target:gt().target+1})}},Ut("plus",18,2.2))),ln],update(){const E=gt(),X=jt(),st=[[me.el,X.modes.length>0],[Le.el,X.fans.length>0],[on,X.sleep],[Xe.el,X.swing]];for(const[et,K]of st)et.hidden=!K;wt.hidden=!X.eco,ln.style.gridTemplateColumns=`repeat(${st.filter(([,et])=>et).length||1}, 1fr)`,Rt.classList.toggle("on",E.on),Tt.replaceChildren(Ut("thermo",14),"Room ",T("b",`${E.roomTemp.toFixed(1)}°C`),T("span.live",{style:{background:E.on?Vn[E.mode]:"rgba(255,255,255,.25)",boxShadow:E.on&&!E.idle?`0 0 8px ${Vn[E.mode]}`:"none"}})),At.set(E.target,!E.on),se.set(E.target),wt.classList.toggle("on",E.eco),me.update(),Le.update(),Xe.update(),on.classList.toggle("active",E.sleep),je.textContent=E.sleep?"On":"Off"}}}function ye(){const H=T("div.sheet-sub"),lt=()=>a?a.graphics:ei();let gt=null;const Ot=ut=>{xh(ut),Oc(),a?.setGraphics(ut)&&it("This one takes effect after a refresh (button below)"),xt.update()},j=(ut,yt,Mt)=>{const Pt=T("div.disp-seg");return{el:Pt,draw:()=>Pt.replaceChildren(...ut.map(([ie,vt])=>T(`button.pill${yt()===ie?".on":""}`,{onclick:()=>{Mt(ie)}},vt)))}},Tt=(()=>{const ut=T("button.disp-toggle",{onclick:()=>{Ot({maxFps:(lt().maxFps||0)>0?0:60})}},T("span.disp-knob"),T("span",T("b","Lock to 60 fps"),T("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ut,draw:()=>ut.classList.toggle("on",(lt().maxFps||0)>0)}})(),Rt=(ut,yt,Mt)=>{const Pt=T("button.disp-toggle",{onclick:()=>{Ot({[ut]:!lt()[ut]})}},T("span.disp-knob"),T("span",T("b",yt),Mt?T("small",Mt):null));return{el:Pt,draw:()=>Pt.classList.toggle("on",!!lt()[ut])}},At=j([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],qf,ut=>{Wy(ut),xt.update()}),wt=j([[null,"Whole home"],...[...xe.keys()].filter(ut=>ut!=="all").map(ut=>[ut,c.get(ut)])],ze,ut=>{fe(ut),ut&&Fe(),xt.update()}),se=j([["low","Low power"],["full","Full"],["device","Device default"]],()=>qy()?Object.entries(_h).find(([,ut])=>Object.entries(ut).every(([yt,Mt])=>ei()[yt]===Mt))?.[0]||null:"device",ut=>{const yt=ut==="device"?Xy():xh(_h[ut]);Oc(),a?.setGraphics({...yt})&&it("This one takes effect after a refresh (button below)"),xt.update()}),jt=j([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ei().pixelRatio,ut=>Ot({pixelRatio:ut})),ne=j([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ei().motionPixelRatio>0?ei().motionPixelRatio:null,ut=>Ot({motionPixelRatio:ut})),me=j([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ei().sharpFade??0,ut=>Ot({sharpFade:ut})),Le=j([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ei().sunDetail,ut=>Ot({sunDetail:ut})),Xe=j([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ei().lampShadowCap,ut=>Ot({lampShadowCap:ut})),je=j([[0,"Off"],[4,"4×"]],()=>ei().glowSamples,ut=>Ot({glowSamples:ut})),on=[Tt,Rt("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Rt("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Rt("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Rt("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Rt("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],ln=[Rt("glow","Glow","bloom around lit lamps"),Rt("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Rt("sunShadows","Sun shadows"),Rt("windowLight","Window light","soft daylight beams"),Rt("antialias","Smooth edges","MSAA; after a refresh"),Rt("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],E=T("span.disp-fps","—"),X=T("p.timer-note.disp-note.disp-fault"),st=T("button.pill",{onclick:async()=>{a&&(st.disabled=!0,E.textContent="measuring for 4 s…",gt=a.bench?await a.bench(4):{fps:await a.measure(3)},st.disabled=!1,xt.update())}},Ut("activity",14),"Benchmark"),et=T("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Ut("rotate",14),"Refresh dashboard (load updates)"),xt={nodes:[Ct("Display",H,null),T("div.field-label",T("span","Layout")),At.el,T("div.field-label",T("span","Room on this device")),wt.el,T("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),T("div.field-label",T("span","Graphics on this device")),se.el,T("div.field-label",T("span","Resolution when still (pixels per screen point)")),jt.el,T("div.field-label",T("span","Resolution while moving")),ne.el,T("div.field-label",T("span","Sharpen after moving")),me.el,T("div.disp-toggles",ln.map(ut=>ut.el)),T("div.field-label",T("span","Sun shadow detail")),Le.el,T("div.field-label",T("span","Performance")),T("div.disp-toggles",on.map(ut=>ut.el)),T("div.field-label",T("span","Lamps casting shadows, at most")),Xe.el,T("div.field-label",T("span","Glow smoothing (MSAA; costly on old tablets)")),je.el,T("div.disp-row",st,E),X,et,T("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ut=lt();At.draw(),wt.draw(),se.draw(),jt.draw(),ne.draw(),me.draw(),Le.draw(),Xe.draw(),je.draw();for(const Pt of[...ln,...on])Pt.draw();H.replaceChildren(`${xs.gpu||"GPU unknown"} · started ${xs.low?"low power":"full"} (${xs.source})`),X.hidden=!ut.fault,X.textContent=ut.fault?`Graphics fallback: ${ut.fault}. Refresh to try again.`:"";const yt=ut.size?`${ut.size[0]}×${ut.size[1]}`:"",Mt=gt;E.textContent=Mt==null?`drawing ${yt} at ${ut.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${Mt.fps} fps`,Mt.frameP90!=null?`p90 ${Mt.frameP90} ms`:null,Mt.calls!=null?`${Mt.calls} draws`:null,Mt.cpuMed!=null?`CPU ${Mt.cpuMed} ms`:null,Mt.renderPixelRatio?`while moving at ${Mt.renderPixelRatio}× (${yt})`:`${yt} at ${ut.drawnPixelRatio}×`,Mt.fastShaders?`fast shaders ${Object.values(Mt.fastShaders).filter(Boolean).length}/${Object.keys(Mt.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return xt}const Z={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},Bt=H=>H?.tvColour?{...H.tvColour}:{...Z},pt=H=>H?.tvColour?t.lights.find(lt=>lt.id===H.tvColour.light&&lt.follow):t.lights.find(lt=>lt.follow),zt=()=>t.lights.filter(H=>(H.capabilities||[]).includes("color")&&H.link?.service==="homeassistant"&&String(H.link.id||"").startsWith("light.")),Gt=H=>!!an(`script.lamp_step_${String(H).split(".")[1]}`)||/KAJPLATS/i.test(Ou(H));function bt(H){let lt=!1;for(const gt of t.lights){if(gt.type!=="tv")continue;const Ot=pt(gt),j=an(Bt(gt).target)?.state;if(!(!Ot||!j)){if(j===H.link?.id)return Ot.follow;Ot.id===H.id&&(lt=!0)}}return lt?null:H.follow||null}function oe(H){const lt=Bt(H);if(!an(lt.interval)&&!an(lt.band))return null;const gt=pt(H),Ot=(K,xt)=>Yi("input_number","set_value",{value:xt},K).catch(ut=>it(ut.message||String(ut))),j=K=>t.lights.find(xt=>xt.link?.id===K)?.name||an(K)?.attributes?.friendly_name||K,Tt=()=>an(lt.target)?an(lt.target).state:null,Rt=T("b"),At=gt?T("button.disp-toggle",{onclick:K=>{K.currentTarget.classList.toggle("on"),Yi("input_boolean","toggle",{},gt.follow).catch(xt=>it(xt.message||String(xt)))}},T("span.disp-knob"),T("span",Rt,T("small","takes the colour of the top of the screen"))):null,wt=async K=>{const xt=an(lt.target)?.attributes?.options||[];try{xt.includes(K)||await Yi("input_select","set_options",{options:[...xt,K]},lt.target),await Yi("input_select","select_option",{option:K},lt.target)}catch(ut){it(ut.message||String(ut))}},se=T("div.field-label",T("span","Light that follows")),jt=T("div.tv-target");let ne=null;const me=()=>{const K=Tt();se.style.display=jt.style.display=K==null?"none":"";const xt=zt(),ut=JSON.stringify([K,xt.map(Mt=>[Mt.id,Mt.name])]);if(K==null||ut===ne)return;ne=ut;const yt=xt.filter((Mt,Pt)=>xt.findIndex(le=>le.link.id===Mt.link.id)===Pt).map(Mt=>[Mt.link.id,Mt.name]);if(yt.some(([Mt])=>Mt===K)||yt.push([K,j(K)]),yt.length<=4)jt.replaceChildren(T("div.disp-seg",...yt.map(([Mt,Pt])=>T(`button.pill${Mt===K?".on":""}`,{onclick:()=>{wt(Mt)}},Pt))));else{const Mt=T("select.media-select",{"aria-label":"Light that follows",onchange:()=>wt(Mt.value)},...yt.map(([Pt,le])=>T("option",{value:Pt},le)));Mt.value=K,jt.replaceChildren(Mt)}},Le=(K,xt)=>{const ut=T("div.disp-seg");let yt=null;return{row:ut,draw:()=>{const Pt=Number(an(K)?.state);Pt!==yt&&(yt=Pt,ut.replaceChildren(...xt.map(([le,ie])=>T(`button.pill${Pt===le?".on":""}`,{onclick:()=>{Ot(K,le)}},ie))))}}},Xe=Le(lt.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),je=Le(lt.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),on=Le(lt.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ln=T("div.field-label",T("span","Fade")),E=T("p.timer-note","This lamp can’t fade; steps only."),X=T("span"),st=T("span");return{el:T("div.tv-colour",At,se,jt,T("div.field-label",T("span","Colour sampled every"),X),Xe.row,T("div.field-label",T("span","Top band of the picture"),st),je.row,T("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){At?.classList.toggle("on",an(gt.follow)?.state==="on");const K=Tt();At&&(Rt.textContent=`${K?j(K):gt.name} follows the picture`),me();const xt=!!(K&&an(lt.fade)),ut=xt&&!Gt(K);ln.style.display=on.row.style.display=ut?"":"none",E.style.display=xt&&!ut?"":"none",xt&&!ut&&(E.textContent=/KAJPLATS/i.test(Ou(K))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ut&&on.draw(),Xe.draw(),je.draw();const yt=Number(an(lt.interval)?.state),Mt=Number(an(lt.band)?.state);X.textContent=Number.isFinite(yt)?yt===0?"as fast as it can":`${yt} s + sampling`:"—",st.textContent=Number.isFinite(Mt)?`top ${Mt} %`:"—"}}}function Xt(H){const lt=e.lightCfg.get(H),gt=lt.link.id,Ot=()=>an(gt),j=(vt,te)=>oo(gt,vt,te).catch(Ee=>it(`${lt.name}: ${Ee.message||Ee.code||Ee}`)),Tt=T("div.sheet-sub"),Rt=T("button.round.power",{"aria-label":"Power",onclick:()=>dt(H)},Ut("power",21,2.2)),At=Zt("%"),wt=[Ct(lt.name,Tt,Rt),T("div.readout",At.el)];let se=0;const jt=Ur({min:0,max:100,value:Math.round((Ot()?.attributes?.volume_level??0)*100),gradient:Nh,detent:5,onInput:vt=>{se=Date.now(),At.set(vt,!1),clearTimeout(jt.t),jt.t=setTimeout(()=>j("volume_set",{volume_level:vt/100}),150)}}),ne=T("button.round",{"aria-label":"Mute",onclick:()=>{j("volume_mute",{is_volume_muted:!Ot()?.attributes?.is_volume_muted})}},Ut("speaker",18)),me=T("div.slider-row",ne,jt.el,T("button.round",{"aria-label":"Louder",onclick:()=>{j("volume_up")}},Ut("plus",18))),Le=T("div.media-transport",T("button.round",{"aria-label":"Previous",onclick:()=>j("media_previous_track")},Ut("skipBack",18,2.2)),T("button.round.play",{"aria-label":"Play or pause",onclick:()=>{j("media_play_pause")}},Ut("play",20,2.2)),T("button.round",{"aria-label":"Next",onclick:()=>j("media_next_track")},Ut("skipFwd",18,2.2))),Xe=Le.children[1],je=T("select.media-select",{onchange:()=>j("select_source",{source:je.value})}),on=T("select.media-select",{onchange:()=>j("select_sound_mode",{sound_mode:on.value})}),ln=T("label.media-field",T("span","Input"),je),E=T("label.media-field",T("span","Sound mode"),on),X=T("div.sheet-note");let st=null,et=null,K=null,xt=null,ut=null,yt=null;if(lt.remote||lt.volumeScript){const vt=Se=>Yi("remote","send_command",{command:Se},lt.remote).catch(Qe=>it(`Remote: ${Qe.message||Qe.code||Qe}`)),te=Se=>(lt.volumeScript?Yi("script",lt.volumeScript.replace(/^script\./,""),{steps:Se}):oo(gt,Se>0?"volume_up":"volume_down")).catch(Qe=>it(`Volume: ${Qe.message||Qe.code||Qe}`)),Ee=(Se,Qe,Ae,Ze="")=>{let kn=0;const Ie=()=>{clearInterval(kn),kn=0};return T(`button.round${Ze}`,{"aria-label":Se,onpointerdown:Bn=>{Bn.preventDefault(),Ae(),Ie(),kn=setInterval(Ae,260)},onpointerup:Ie,onpointerleave:Ie,onpointercancel:Ie,oncontextmenu:Bn=>Bn.preventDefault()},Qe)},Ce=(Se,Qe,Ae,Ze="")=>T(`button.round${Ze}`,{"aria-label":Se,onclick:()=>{Ae()}},Qe);et=lt.volumeScript?t.lights.find(Se=>Se.type==="soundbar"&&Se.room===lt.room&&Se.link?.service==="homeassistant"&&Se.link.id.startsWith("media_player."))?.link.id||null:gt;const be=et;K=T("div.vol-track",T("i.vol-fill")),xt=T("span.vol-pct",""),ut=T("button.vol-mute",{"aria-label":"Mute",onclick:()=>{be&&oo(be,"volume_mute",{is_volume_muted:!an(be)?.attributes?.is_volume_muted}).catch(Se=>it(`Mute: ${Se.message||Se.code||Se}`))}},Ut("volume",20,2));let qe=null;const Vt=Se=>{const Qe=K.getBoundingClientRect();return Wn(1-(Se.clientY-Qe.top)/Qe.height,0,1)},en=Se=>{se=Date.now(),K.style.setProperty("--v",String(Se)),xt.textContent=`${Math.round(Se*100)}%`};K.addEventListener("pointerdown",Se=>{!be||an(be)?.attributes?.volume_level==null||(Se.preventDefault(),K.setPointerCapture(Se.pointerId),qe=!0,en(Vt(Se)))}),K.addEventListener("pointermove",Se=>{qe&&en(Vt(Se))});const ce=Se=>{if(!qe)return;qe=null;const Qe=Vt(Se);en(Qe),oo(be,"volume_set",{volume_level:Math.round(Qe*100)/100}).catch(Ae=>it(`Volume: ${Ae.message||Ae.code||Ae}`))};K.addEventListener("pointerup",ce),K.addEventListener("pointercancel",()=>{qe=null});const We=lt.remote?T("div.dpad-ring",Ee("Up",Ut("up",26,2.4),()=>vt("DPAD_UP"),".arrow.up"),Ee("Left",Ut("back",26,2.4),()=>vt("DPAD_LEFT"),".arrow.left"),Ee("Right",Ut("next",26,2.4),()=>vt("DPAD_RIGHT"),".arrow.right"),Ee("Down",Ut("down",26,2.4),()=>vt("DPAD_DOWN"),".arrow.down"),Ce("OK",T("span","OK"),()=>vt("DPAD_CENTER"),".ok")):null;yt=lt.remote?Ce("Play or pause",Ut("play",20,2.2),()=>vt("MEDIA_PLAY_PAUSE")):null;const fn=lt.remote?T("div.remote-keys",Ce("Back",Ut("undo",20,2.2),()=>vt("BACK")),Ce("Home",Ut("home",20,2),()=>vt("HOME")),yt):null;st=T("div.remote-body",T("div.remote-main",We,fn),T("div.vol-pill",ut,Ee("Volume up",Ut("plus",20,2.4),()=>te(1),".vol-key"),K,Ee("Volume down",Ut("minus",20,2.4),()=>te(-1),".vol-key"),xt))}const Mt=lt.type==="tv"?oe(lt):null,Pt=T("div.field-label",T("span","Volume")),le=T("div.field-label",T("span","Playback"));wt.push(...st?[T("div.field-label",T("span","Remote")),st]:[],Pt,me,le,Le,...Mt?[T("div.field-label",T("span","Backlight from the picture")),Mt.el]:[],ln,E,X);const ie=(vt,te,Ee)=>{const Ce=JSON.stringify(te);vt.dataset.key!==Ce&&(vt.dataset.key=Ce,vt.replaceChildren(...te.map(be=>T("option",{value:be},be)))),Ee!=null&&document.activeElement!==vt&&(vt.value=Ee)};return{nodes:wt,live:!0,update(){const vt=Ot(),te=vt?.attributes||{},Ee=r.lights[H].on;Rt.classList.toggle("on",Ee);const Ce=[te.app_name,te.media_title].filter(Boolean).join(" · ");Tt.replaceChildren(c.get(lt.room)," · ",T("b",vt?vt.state==="unavailable"?"Offline":vt.state[0].toUpperCase()+vt.state.slice(1):"Not found"),Ce?` · ${Ce}`:"");const qe=te.volume_level!=null&&!lt.volumeScript&&!st;me.style.display=Pt.style.display=qe?"":"none",qe&&Date.now()-se>2500&&(jt.set(Math.round(te.volume_level*100)),At.set(Math.round(te.volume_level*100),!Ee||te.is_volume_muted)),qe||At.set(Ee?100:0,!Ee),wt[1].style.display=st?"none":"",ne.classList.toggle("on",!!te.is_volume_muted);const Vt=vt?.state==="playing";Xe.replaceChildren(Ut(Vt?"pause":"play",20,2.2)),yt?.replaceChildren(Ut(Vt?"pause":"play",20,2.2));const en=["playing","paused","buffering"].includes(vt?.state)||!!te.media_title;if(le.style.display=Le.style.display=en?"":"none",K){const ce=et?an(et)?.attributes||{}:{},We=ce.volume_level!=null;K.classList.toggle("unknown",!We),We&&Date.now()-se>2500&&(K.style.setProperty("--v",String(ce.volume_level)),xt.textContent=ce.is_volume_muted?"muted":`${Math.round(ce.volume_level*100)}%`),We||(xt.textContent=""),ut.replaceChildren(Ut(ce.is_volume_muted?"muted":"volume",20,2)),ut.classList.toggle("on",!!ce.is_volume_muted)}ln.style.display=Array.isArray(te.source_list)&&te.source_list.length?"":"none",Array.isArray(te.source_list)&&ie(je,te.source_list,te.source),E.style.display=Array.isArray(te.sound_mode_list)&&te.sound_mode_list.length?"":"none",Array.isArray(te.sound_mode_list)&&ie(on,te.sound_mode_list,te.sound_mode),X.textContent=vt?`${gt}${te.source?` · input ${te.source}`:""}`:`${gt} is not in Home Assistant right now`,Mt?.update()}}}function He(H){const lt=p.get(H),gt=lt.members.filter(Tt=>r.lights[Tt]),Ot=[...new Set(gt.flatMap(Tt=>e.lightCfg.get(Tt).capabilities))],j=()=>r.lights[gt.find(Tt=>r.lights[Tt].on)||gt[0]];return hn(gt[0],{name:lt.name,caps:Ot,s:j,set:Tt=>{for(const Rt of gt)e.setLight(Rt,Tt)},toggle:()=>{const Tt=!gt.some(Rt=>r.lights[Rt].on);f(lt,Tt)},sub:()=>{const Tt=gt.filter(Rt=>r.lights[Rt].on).length;return[`Group · ${gt.length} lamps`," · ",T("b",Tt?`${Tt} on`:"Off")]}})}function Pe(H){const lt=l.get(H);if(!lt)return null;const gt=T("span.timer-text"),Ot=T("i"),j=(jt,ne,me,Le)=>Yi(jt,ne,me,Le).catch(Xe=>it(Xe.message||String(Xe))),Tt=[T("div.timer-line",Ut("clock",15,2.2),gt),T("div.timer-bar",Ot)];let Rt=null,At=null;const wt=lt.tplink;if(wt?.enabled||wt?.minutes){const jt=[];if(wt.enabled&&(Rt=T("button.disp-toggle.timer-auto",{onclick:()=>{j("switch","toggle",{},wt.enabled)}},T("span.disp-knob"),T("span",T("b","Auto-off"),T("small","the plug switches itself off after a while"))),jt.push(Rt)),wt.minutes){At=T("span.timer-mins");const ne=me=>()=>{const Le=an(wt.minutes),Xe=Le?.attributes||{},je=Math.min(Xe.max??1440,Math.max(Xe.min??1,(Number(Le?.state)||0)+me));j("number","set_value",{value:je},wt.minutes)};jt.push(T("div.timer-step",T("button.round",{"aria-label":"15 minutes less",onclick:ne(-15)},Ut("minus",16,2.4)),At,T("button.round",{"aria-label":"15 minutes more",onclick:ne(15)},Ut("plus",16,2.4))))}Tt.push(...jt)}if(lt.countdown){const jt=()=>an(lt.countdown),ne=()=>({s:1,sec:1,min:60,h:3600})[jt()?.attributes?.unit_of_measurement]||1,me=Le=>()=>{j("number","set_value",{value:Math.round(Le/ne())},lt.countdown)};Tt.push(T("div.timer-pills",T("span.timer-pre","Turn off in"),T("button.pill",{onclick:me(1800)},"30 min"),T("button.pill",{onclick:me(3600)},"1 h"),T("button.pill",{onclick:me(2*3600)},"2 h"),T("button.pill",{onclick:me(0)},"Cancel")))}for(const jt of lt.autos)Tt.push(T("p.timer-note",`“${jt.name}” switches it off ${vl(jt.delay)} after it comes on.`));const se=T("div.timer-box",...Tt);return{el:se,update(){const jt=h.get(H);if(se.classList.toggle("running",!!jt),jt)gt.replaceChildren("Turns off in ",T("b",oy(jt.left)),T("span.timer-how",` · ${jt.how}`)),Ot.style.width=`${Math.max(0,Math.min(100,jt.left/jt.total*100))}%`;else{const ne=wt?.enabled?an(wt.enabled)?.state==="on":!!wt,me=Number(an(wt?.minutes)?.state);gt.replaceChildren(wt&&ne&&me>0?`Auto-off ${vl(me*60)} after it comes on`:lt.autos.length?"Switched off by an automation after a while":wt&&!ne?"Auto-off is off":"No timer running"),Ot.style.width="0%"}if(Rt?.classList.toggle("on",an(wt.enabled)?.state==="on"),At){const ne=Number(an(wt.minutes)?.state);At.textContent=Number.isFinite(ne)?`after ${vl(ne*60)}`:"—"}}}}function hn(H,lt=null){const gt=lt?{...e.lightCfg.get(H),name:lt.name,capabilities:lt.caps}:e.lightCfg.get(H),Ot=lt?lt.s:()=>r.lights[H],j=lt?lt.set:E=>e.setLight(H,E),Tt=gt.capabilities,Rt=T("div.sheet-sub"),At=T("button.round.power",{"aria-label":"Power",onclick:()=>lt?lt.toggle():dt(H)},Ut("power",21,2.2)),wt=Zt("%"),se=[Ct(gt.name,Rt,At),T("div.readout",wt.el)],jt={};Tt.includes("brightness")&&(jt.brightness=Ur({min:5,max:100,value:Math.round(Ot().brightness*100),gradient:Nh,detent:5,onInput:E=>j({on:!0,brightness:E/100})}),se.push(T("div.slider-row",T("button.round",{"aria-label":"Dimmer",onclick:()=>{j({on:!0,brightness:Ot().brightness-.1})}},Ut("dim",18)),jt.brightness.el,T("button.round",{"aria-label":"Brighter",onclick:()=>{j({on:!0,brightness:Ot().brightness+.1})}},Ut("bright",18)))));let ne=null;Tt.includes("temp")&&(ne=T("span"),jt.temp=Ur({min:2200,max:6500,step:100,value:Ot().temp,gradient:ES,compact:!0,detent:500,onInput:E=>j({on:!0,temp:E})}),se.push(T("div.field-label",T("span","Colour temperature"),ne),T("div.slider-row",jt.temp.el)));let me=null;const Le=lt?null:bt(gt);Le&&(me=T("button.disp-toggle.follow",{onclick:()=>{me.classList.toggle("on"),Yi("input_boolean","toggle",{},Le).catch(E=>it(E.message||String(E)))}},T("span.disp-knob"),T("span",T("b",gt.followLabel||"Follow the TV picture"),T("small","its colour comes from the top of the TV screen"))),se.push(me));const Xe=lt?null:Pe(H);Xe&&se.push(Xe.el);let je=[],on=null,ln=null;return Tt.includes("color")?(ln=T("span"),on=iM({value:Ot().color,onInput:E=>j({on:!0,color:E})}),je=Uh.map(E=>T("button.swatch",{"aria-label":`Colour ${E}`,vars:{"--sw":E},onclick:()=>{j({on:!0,color:E})}})),se.push(T("div.field-label",T("span","Colour"),ln),on.el,T("div.swatches",je))):se.push(T("div.sheet-note",Ut(gt.type,20),`${c.get(gt.room)} · drag across a light tile to dim it, or ${qn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:se,live:!!me,update(){const E=Ot();At.classList.toggle("on",E.on),me&&me.classList.toggle("on",an(Le)?.state==="on"),Xe?.update(),lt?Rt.replaceChildren(...lt.sub()):Rt.replaceChildren(c.get(gt.room)," · ",T("b",E.on?"On":"Off")),wt.set(Tt.includes("brightness")?Math.round(E.brightness*100):E.on?100:0,!E.on),jt.brightness?.set(Math.round(E.brightness*100)),jt.temp?.set(E.temp),ne&&(ne.textContent=E.color?"—":`${E.temp} K`),je.forEach((X,st)=>X.classList.toggle("selected",E.color?.toLowerCase()===Uh[st])),on?.set(E.color),ln&&(ln.textContent=E.color?E.color.toUpperCase():"White")}}}function En(){R.classList.remove("show")}function qi(H){if(!H){En();return}let lt,gt,Ot,j;if(H.kind==="light"){const Tt=e.lightCfg.get(H.id),Rt=r.lights[H.id];lt=Tt.name,gt=Ul(Tt,Rt),Ot=Rt.on,j=Il(na(Rt,ms))}else if(H.kind==="group"){const Tt=p.get(H.id);if(!Tt){En();return}const Rt=Tt.members.filter(At=>r.lights[At]?.on).length;lt=Tt.name,gt=`${Rt}/${Tt.members.length} on · hold for controls`,Ot=Rt>0,j=Tt.color||"#7fb0ff"}else{const Tt=e.acCfg.get(H.id),Rt=r.acs[H.id];lt=Tt.name,gt=Rt.on?`${Rt.idle?"Idle":Ll[Rt.mode]} ${Rt.target}°`:"Off",Ot=Rt.on&&!Rt.idle,j=Vn[Rt.mode]}R.replaceChildren(T("i.dot"),lt,T("span",gt)),R.classList.toggle("on",Ot),R.style.setProperty("--dot",j),R.style.left=`${Wn(H.x,70,St.clientWidth-70)}px`,R.style.top=`${Math.max(64,H.y)}px`,R.classList.add("show")}function rs(){if(o.sheet?.kind==="ac"){const gt=r.acs[o.sheet.id];return gt.on?gt.mode==="cool"||gt.mode==="heat"||gt.mode==="auto"?TS(gt.target,e.acCfg.get(o.sheet.id)):new Jt(Vn[gt.mode]).multiplyScalar(.38):Dl.clone().multiplyScalar(.8)}const H=new Jt(0,0,0);let lt=0;for(const gt of t.lights){const Ot=r.lights[gt.id];if(!Ot.on)continue;const j=gt.capabilities.includes("brightness")?Ot.brightness:1;na(Ot,ms),H.r+=ms.r*j,H.g+=ms.g*j,H.b+=ms.b*j,lt+=j}return lt?(H.multiplyScalar(.42/lt),Dl.clone().lerp(H,Wn(lt/3.5,.25,.8))):Dl.clone()}function jn(){const H=u.map(At=>r.lights[At.id]),lt=H.filter(At=>At.on).length,gt=Object.values(r.acs).filter(At=>At.on),Ot=lt>0||gt.length>0;w.replaceChildren(T("span.hs-count",T("span.live",{style:Ot?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),T("b",lt?`${lt} of ${H.length}`:"No")),T("span.hs-label",`lights on${gt.length?` · AC ${gt[0].target}°`:""}`)),O.classList.toggle("on",Ot);for(const[At,wt]of Kt)wt.classList.toggle("active",e.sceneActive(At));for(const[At,{b:wt,count:se}]of xe){wt.classList.toggle("active",o.room===At);const jt=u.filter(ne=>(At==="all"||ne.room===At)&&r.lights[ne.id].on).length;se.textContent=jt,se.classList.toggle("zero",jt===0||At==="all")}for(const[At,{b:wt,count:se}]of Dt){wt.classList.toggle("active",o.level===At),wt.setAttribute("aria-pressed",String(o.level===At));const jt=u.filter(ne=>ne.level===At&&r.lights[ne.id].on).length;se.textContent=jt,se.classList.toggle("zero",jt===0)}const j=u.filter(Be),Tt=j.filter(At=>r.lights[At.id].on).length;C.replaceChildren(T("b",o.room==="all"?"Whole home":c.get(o.room)),` · ${Tt} of ${j.length} on`);for(const At of sn.values())At.update();for(const At of d)At();Et?.update();const Rt=Il(rs());St.style.setProperty("--mood",Rt)}return e.on(()=>jn()),window.addEventListener("keydown",H=>{H.key==="Escape"&&!kt()&&s(null,"escape")}),mt(),jn(),{canvas:M,card:St,attach(H){a=H,St.classList.remove("booting"),Ve(H.level),Fe()},setTimerSources(H){l=H;for(const lt of H.keys())sn.get(lt)?.update()},setTimers(H){const lt=new Set([...h.keys(),...H.keys()]);h=H;for(const gt of lt)sn.get(gt)?.update();o.sheet?.kind==="light"&&(lt.has(o.sheet.id)||l.has(o.sheet.id))&&Et?.update()},levelShown:Ve,viewMoved(H){q.classList.toggle("show",H)},showTooltip:qi,openSheet:Yt,closeSheet:kt,selectRoom:Ge,toggleLight:dt,get room(){return o.room},setNotch(H){St.style.setProperty("--notch-x",`${H}px`)},setAgentLive(H){F.hidden=!H},relayout(){St.classList.remove("relayout"),St.offsetWidth,St.classList.add("relayout"),clearTimeout(St.relayoutTimer),St.relayoutTimer=setTimeout(()=>St.classList.remove("relayout"),600)},setGroups(H,lt){d.length=0,m=lt,p=new Map(H.map(gt=>[gt.id,gt])),L.replaceChildren(...H.map(gt=>{const Ot=T("span.group-dot",{style:{background:gt.color}}),j=T("span.group-n");let Tt=0,Rt=!1;const At=T("button.group",{title:`${gt.name}: ${gt.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Rt){Rt=!1;return}const wt=!gt.members.some(se=>r.lights[se]?.on);f(gt,wt),lt.show(gt,!0),setTimeout(()=>lt.show(gt,!1),1600)},onpointerdown:()=>{Rt=!1,Tt=setTimeout(()=>{Rt=!0,Yt({kind:"group",id:gt.id})},450)},onpointerup:()=>clearTimeout(Tt),onpointercancel:()=>clearTimeout(Tt),onpointerenter:()=>lt.show(gt,!0),onpointerleave:()=>{clearTimeout(Tt),o.sheet?.id!==gt.id&&lt.show(gt,!1)},oncontextmenu:wt=>wt.preventDefault()},Ot,T("span.group-name",gt.name),j);return d.push(()=>{const wt=gt.members.filter(se=>r.lights[se]?.on).length;At.classList.toggle("on",wt>0),j.textContent=`${wt}/${gt.members.length}`}),At})),L.style.display=H.length?"":"none",jn()},confirmPower:ft,setKioskIcon(H){x.replaceChildren(Ut(H?"minimize":"maximize",17))},choose(H,lt,gt,{onHover:Ot=()=>{}}={}){const j=St.getBoundingClientRect(),Tt=lt.x-j.left,Rt=lt.y-j.top,At=H.length,wt=At<=2?62:At<=4?74:88,se=()=>{Lt.classList.add("hidden"),Lt.replaceChildren(),Ot(null)},jt=H.slice(0,8).map((ne,me)=>{const Le=ne.kind==="ac"?e.acCfg.get(ne.id):e.lightCfg.get(ne.id),Xe=-Math.PI/2+me*2*Math.PI/Math.min(At,8),je=ne.kind==="ac"?r.acs[ne.id]?.on:r.lights[ne.id]?.on,on=(Le?.name||ne.id).length>16?`${(Le?.name||ne.id).slice(0,15)}…`:Le?.name||ne.id;return T(`button.ring-item${je?".on":""}`,{style:{left:`${Tt+Math.cos(Xe)*wt}px`,top:`${Rt+Math.sin(Xe)*wt}px`},onclick:ln=>{ln.stopPropagation(),se(),gt(ne)},onpointerenter:()=>Ot(ne),onpointerleave:()=>Ot(null)},T("span.ring-icon",Ut(ne.kind==="ac"?Le?.type==="thermostat"?"thermo":"ac":Le?.type||"bulb",17)),T("span.ring-name",on))});Lt.replaceChildren(T("div.ring-dot",{style:{left:`${Tt}px`,top:`${Rt}px`}}),...jt),Lt.classList.remove("hidden"),Lt.onpointerdown=ne=>{ne.target===Lt&&se()}},toast:it,anchorMenu:J}}const Hc=["sun","sofa","film","moon","door","bed","tv","sparkles"],Gc=["north","south","east","west"],CS=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Fh=["id","name","room","type","pos","y","rot","length","capabilities","color"],Oh=["id","name","room","wall","pos","y","min","max"];class sp extends Error{}const ge=n=>{throw new sp(n)},Hi=n=>typeof n=="number"&&Number.isFinite(n),ga=n=>Array.isArray(n)&&n.length===2&&n.every(Hi),Ti=n=>Math.round(n*100)/100,zr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function RS(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(Vr.some(s=>i[s])){for(const s of Vr)delete i[s];i.linked=!0}return t}function PS(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,zr(s,Vr)]));for(const s of n[e]||[]){delete s.linked;for(const r of Vr)delete s[r];Object.assign(s,i.get(s.id)||{})}}return n}function ia(n,t){(!n||typeof n!="object")&&ge(`${t}: a furniture item must be an object`),pa.includes(n.type)||ge(`${t}: unknown furniture type "${n.type}". Use one of: ${pa.join(", ")}`),ga(n.pos)||ge(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=zr(n,CS);e.pos=e.pos.map(Ti),e.rot!=null&&(Hi(e.rot)||ge(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(Hi(e[i])&&e[i]>.1&&e[i]<12)&&ge(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(ga(e.size)&&e.size.every(i=>i>.1&&i<15))&&ge(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&ge(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&ge(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function Hr(n,[t,e],i){const s=Xc(n)[0].id;return(n.rooms||[]).find(r=>(i==null||(r.level??s)===i)&&t>=r.rect[0]-.01&&t<=r.rect[0]+r.rect[2]+.01&&e>=r.rect[1]-.01&&e<=r.rect[1]+r.rect[3]+.01)}const Vc=(n,t)=>t?.level??Xc(n)[0].id,Nl=(n,t,e)=>Vc(n,t)===Vc(n,e);function ps(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&ge(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function kh(n,t){return Array.isArray(n)&&n.length===4&&n.every(Hi)&&n[2]>.3&&n[3]>.3||ge(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ti)}function LS(n,t){(!Array.isArray(t)||!t.length)&&ge('"operations" must be a non-empty list');const e=structuredClone(n);for(const l of["rooms","openings","furniture","lights","acs","scenes"])e[l]=e[l]||[];const i=e.furniture.length,s=e.openings.length,r=new Set,o=new Set,a=[],c=[],u=(l,h)=>((!Number.isInteger(l.index)||l.index<0||l.index>=i)&&ge(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),r.has(l.index)&&ge(`${h}: furniture #${l.index} is already removed in this edit`),l.index);return t.forEach((l,h)=>{const d=`Operation ${h+1} (${l?.op})`;switch((!l||typeof l!="object")&&ge(`Operation ${h+1} must be an object`),l.op){case"set_home":{l.name!=null&&(e.name=String(l.name).slice(0,60)),l.outdoorTemp!=null&&(Hi(l.outdoorTemp)||ge(`${d}: outdoorTemp must be a number`),e.outdoorTemp=l.outdoorTemp),l.wallHeight!=null&&(Hi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||ge(`${d}: wallHeight must be 1.8–6 m`),e.wallHeight=l.wallHeight),l.camera!=null&&(e.camera={...e.camera,...zr(l.camera,["azimuth","elevation"])}),c.push("home settings");break}case"add_room":{(typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&ge(`${d}: "id" must be a short word like "office"`),e.rooms.some(g=>g.id===l.id)&&ge(`${d}: a room "${l.id}" already exists`),l.floor!=null&&!Lr.includes(l.floor)&&ge(`${d}: "floor" must be one of ${Lr.join(", ")}`);const f={id:l.id,name:String(l.name||l.id),rect:kh(l.rect,d),floor:l.floor||"oak"};l.level!=null&&(f.level=String(l.level)),e.rooms.push(f),c.push(`added room ${l.name||l.id}`);break}case"add_floor":case"update_floor":{const f=l.op==="add_floor";if((typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&ge(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const m of e[_])m.level??="ground"}let g=e.levels.find(_=>_.id===l.id);f&&g&&ge(`${d}: a floor "${l.id}" already exists`),!f&&!g&&ge(`${d}: there is no floor "${l.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(g={id:l.id,name:String(l.name||l.id)},l.below?e.levels.unshift(g):e.levels.push(g)),l.name!=null&&(g.name=String(l.name).slice(0,40)),l.wallHeight!=null&&(Hi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||ge(`${d}: wallHeight must be 1.8–6 m`),g.wallHeight=l.wallHeight),c.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=e.rooms[ps(e.rooms,l.id,"room")];if(l.name!=null&&(f.name=String(l.name)),l.rect!=null){const g=kh(l.rect,d),[_,m]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(l.moveContents!==!1&&(_||m)){const p=b=>Hr({rooms:[f]},b);for(const b of e.furniture)Nl(e,b,f)&&p(b.pos)&&(b.pos=[Ti(b.pos[0]+_),Ti(b.pos[1]+m)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[Ti(b.pos[0]+_),Ti(b.pos[1]+m)])}f.rect=g}l.floor!=null&&(Lr.includes(l.floor)||ge(`${d}: "floor" must be one of ${Lr.join(", ")}`),f.floor=l.floor),c.push(`updated room ${f.name}`);break}case"remove_room":{const f=ps(e.rooms,l.id,"room");[...e.lights,...e.acs].filter(m=>m.room===l.id).some(ii)&&ge(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((m,p)=>{p<i&&Nl(e,m,_)&&Hr({rooms:[_]},m.pos)&&r.add(p)}),e.lights=e.lights.filter(m=>m.room!==l.id),e.acs=e.acs.filter(m=>m.room!==l.id),e.rooms.splice(f,1),c.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[ps(e.rooms,l.room,"room")];Array.isArray(l.items)||ge(`${d}: "items" must be a list of furniture`),e.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&Nl(e,g,f)&&Hr({rooms:[f]},g.pos)?.id===f.id&&r.add(_)}),l.items.forEach((g,_)=>a.push(ia(f.level&&!g?.level?{...g,level:f.level}:g,`${d}, item ${_+1}`))),c.push(`refurnished ${f.name} (${l.items.length} pieces)`);break}case"add_furniture":{const f=l.items||[l.item];f.forEach((g,_)=>a.push(ia(g,`${d}, item ${_+1}`))),c.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=u(l,d);e.furniture[f]=ia({...e.furniture[f],...l.set||{}},d),c.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(l,d);r.add(f),c.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=l.type||"door";["door","window","open"].includes(f)||ge(`${d}: "type" must be door, window or open`),(!ga(l.from)||!ga(l.to))&&ge(`${d}: "from" and "to" must be [x, z] points on a wall`),l.from[0]!==l.to[0]&&l.from[1]!==l.to[1]&&ge(`${d}: an opening must be horizontal or vertical`);const g={type:f,from:l.from.map(Ti),to:l.to.map(Ti)};l.level!=null&&(g.level=String(l.level)),f==="window"&&(Hi(l.sill)&&(g.sill=l.sill),Hi(l.head)&&(g.head=l.head)),e.openings.push(g),c.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(l.index)||l.index<0||l.index>=s)&&ge(`${d}: "index" must be 0–${s-1}`),o.add(l.index),c.push(`removed ${e.openings[l.index].type} #${l.index}`);break}case"add_light":case"add_ac":{const f=l.op==="add_light",g=f?e.lights:e.acs,_=zr(l,f?Fh:Oh);(typeof _.id!="string"||!_.id)&&ge(`${d}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(m=>m.id===_.id)&&ge(`${d}: id "${_.id}" is taken`),f&&!Wl.includes(_.type)&&ge(`${d}: "type" must be one of ${Wl.join(", ")}`),!f&&!Gc.includes(_.wall)&&ge(`${d}: "wall" must be one of ${Gc.join(", ")}`),g.push(_),c.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=l.op==="update_light",g=f?e.lights:e.acs,_=ps(g,l.id,f?"light":"AC"),m=zr(l.set,(f?Fh:Oh).filter(p=>p!=="id"));(Vr.some(p=>l.set?.[p])||l.set?.linked!=null)&&ge(`${d}: links to real devices are made in the editor, not here`),Object.assign(g[_],m),c.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=l.op==="remove_light",g=f?e.lights:e.acs,_=ps(g,l.id,f?"light":"AC");ii(g[_])&&ge(`${d}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[m]=g.splice(_,1);for(const p of e.scenes)delete p[f?"lights":"acs"]?.[m.id];c.push(`removed ${m.name||m.id}`);break}case"add_scene":case"update_scene":{const f=l.op==="add_scene",g=f?l:{...e.scenes[ps(e.scenes,l.id,"scene")],...l.set||{}};f&&e.scenes.some(m=>m.id===l.id)&&ge(`${d}: a scene "${l.id}" already exists`),(typeof g.id!="string"||!g.id)&&ge(`${d}: "id" is required`),g.icon!=null&&!Hc.includes(g.icon)&&ge(`${d}: "icon" must be one of ${Hc.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[m,p]of Object.entries(_.lights))m!=="*"&&!e.lights.some(b=>b.id===m)&&ge(`${d}: unknown light "${m}"`),p.brightness!=null&&!(p.brightness>0&&p.brightness<=1)&&ge(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const m of Object.keys(_.acs))m!=="*"&&!e.acs.some(p=>p.id===m)&&ge(`${d}: unknown AC "${m}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(m=>m.id===l.id)]=_,c.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=ps(e.scenes,l.id,"scene");c.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:ge(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((l,h)=>!r.has(h)).concat(a),e.openings=e.openings.filter((l,h)=>!o.has(h)),{plan:e,changes:c,warnings:rp(e)}}function rp(n){try{Yc(structuredClone(n))}catch(e){ge(e.message)}const t=[];n.furniture.forEach((e,i)=>{pa.includes(e.type)||ge(`Furniture #${i} has unknown type "${e.type}"`),Hr(n,e.pos,Vc(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&Hr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function DS(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&ge('"plan" must be a floor plan object with a "rooms" list');const e=PS(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,r)=>ia(s,`Furniture #${r}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>ii(s)&&![...e.lights||[],...e.acs||[]].some(r=>r.id===s.id));return i.length&&ge(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:rp(e)}}const IS={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Fl(){return pa.map(n=>{const[t,e]=ty({type:n});return{type:n,footprint:[Ti(t),Ti(e)],about:IS[n]||n}})}const Rr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Pr={warm:2700,neutral:4e3,cool:6500},Xo=(n,t,e)=>Math.min(e,Math.max(t,n)),Bh=n=>`${Math.round(n*100)}%`;class Wc extends Error{}const Fn=n=>{throw new Wc(n)};function US({store:n,config:t,raw:e,render:i,onAction:s}){const{state:r}=n,o=new Map(t.rooms.map(C=>[C.id,C.name]));function a(C){const U=C.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function c(C,U=r.lights[C.id]){if(!U.on)return"off";const N=["on"];return C.capabilities.includes("brightness")&&N.push(Bh(U.brightness)),U.color&&C.capabilities.includes("color")?N.push(`colour ${U.color}`):C.capabilities.includes("temp")&&N.push(`${U.temp} K`),N.join(", ")}function u(C,U=r.acs[C.id]){const N=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${N})`:`off (${N})`}const l=C=>({id:C.id,name:C.name,room:C.room,type:C.type,abilities:C.capabilities,real:ii(C),...r.lights[C.id],brightness:Math.round(r.lights[C.id].brightness*100)}),h=C=>({id:C.id,name:C.name,room:C.room,real:ii(C),min:C.min,max:C.max,modes:n.acFeatures(C.id).modes,fans:n.acFeatures(C.id).fans,on:r.acs[C.id].on,target:r.acs[C.id].target,mode:r.acs[C.id].mode,fan:r.acs[C.id].fan,roomTemp:r.acs[C.id].roomTemp});function d(){const C=t.lights.filter(z=>r.lights[z.id].on).length,U=t.acs.filter(z=>r.acs[z.id].on).length,N=t.scenes.find(z=>z.id===r.scene),V=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${C} on), ${t.acs.length} air conditioners (${U} running).${N?` Active scene: ${N.name}.`:""}`];for(const z of t.rooms){const it=t.lights.filter(Lt=>Lt.room===z.id),rt=t.acs.filter(Lt=>Lt.room===z.id);if(!it.length&&!rt.length){V.push("",`${z.name} [${z.id}] — no devices`);continue}V.push("",`${z.name} [${z.id}]`);for(const Lt of it)V.push(`  • ${Lt.name} [${Lt.id}] — light (${Lt.type}; ${a(Lt)}): ${c(Lt)}`);for(const Lt of rt)V.push(`  • ${Lt.name} [${Lt.id}] — air conditioner (${Lt.min}–${Lt.max}°C): ${u(Lt)}`)}return t.scenes.length&&V.push("",`Scenes: ${t.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),V.join(`
`)}function f(){return{home:t.name,scene:r.scene,rooms:t.rooms.map(C=>({id:C.id,name:C.name,lights:t.lights.filter(U=>U.room===C.id).map(l),acs:t.acs.filter(U=>U.room===C.id).map(h)})),scenes:t.scenes.map(C=>({id:C.id,name:C.name}))}}const g=C=>String(C).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(C,U,N){C==null&&Fn(`Say which ${N} to change: ids, room ids, names, or "all".`);const V=Array.isArray(C)?C:[C];V.length||Fn(`The list of ${N} is empty.`);const z=new Set;for(const it of V){const rt=g(it);if(rt==="all"||rt==="*"||rt==="everything"){for(const J of U)z.add(J);continue}const Lt=U.find(J=>J.id===it);if(Lt){z.add(Lt);continue}const Dt=t.rooms.find(J=>J.id===it||g(J.name)===rt);if(Dt){const J=U.filter(St=>St.room===Dt.id);J.length||Fn(`${Dt.name} has no ${N}.`);for(const St of J)z.add(St);continue}const $t=U.filter(J=>g(J.name)===rt||g(`${o.get(J.room)} ${J.name}`)===rt);if($t.length===1){z.add($t[0]);continue}const q=U.filter(J=>g(`${o.get(J.room)} ${J.name} ${J.id}`).includes(rt));if(($t.length>1||q.length>1)&&Fn(`"${it}" matches several ${N}: ${($t.length>1?$t:q).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),q.length===1){z.add(q[0]);continue}Fn(`No ${N.replace(/s$/,"")} matches "${it}". Known: ${U.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...z]}function m(C){const U=g(C);if(Rr[U])return Rr[U];const N=String(C).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(N)?N.toLowerCase():(Fn(`Colour "${C}" is not understood. Use #rrggbb or one of ${Object.keys(Rr).join(", ")}.`),null)}function p(C){const U=_(C.lights??C.targets??C.target,t.lights,"lights"),N=[],V=[];for(const z of U){const it=z.capabilities,rt={};if(C.on!=null&&(rt.on=!!C.on),C.brightness!=null){const Lt=Number(C.brightness);Number.isFinite(Lt)||Fn('"brightness" is a percentage, 1–100.'),it.includes("brightness")?(rt.brightness=Xo(Lt>1||Lt===0?Lt/100:Lt,.05,1),rt.on??=!0):N.push(`${z.name} cannot dim.`)}C.white!=null&&C.color_temperature==null&&(C.color_temperature=Pr[g(C.white)]??Fn('"white" is warm, neutral or cool.')),C.color_temperature!=null&&(it.includes("temp")?(rt.temp=Xo(Number(C.color_temperature),2200,6500),rt.color=null,rt.on??=!0):N.push(`${z.name} has no adjustable white.`)),C.color!=null&&(it.includes("color")?(rt.color=m(C.color),rt.on??=!0):N.push(`${z.name} cannot change colour.`)),C.toggle&&(rt.on=!r.lights[z.id].on),Object.keys(rt).length&&(n.setLight(z.id,rt),V.push(z))}return!V.length&&!N.length&&Fn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:V,notes:N}}function b(C){const U=_(C.acs??C.targets??C.target,t.acs,"air conditioners"),N=[],V=[];for(const z of U){const it=n.acFeatures(z.id),rt={};if(C.temperature!=null){const Lt=Math.round(Number(C.temperature));Number.isFinite(Lt)||Fn('"temperature" is in °C.'),(Lt<z.min||Lt>z.max)&&N.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${Xo(Lt,z.min,z.max)}.`),rt.target=Xo(Lt,z.min,z.max)}C.mode!=null&&(it.modes.includes(C.mode)||Fn(`${z.name} modes: ${it.modes.join(", ")}.`),rt.mode=C.mode),C.fan!=null&&(it.fans.includes(C.fan)||Fn(`${z.name} fan speeds: ${it.fans.join(", ")}.`),rt.fan=C.fan),C.on!=null?rt.on=!!C.on:Object.keys(rt).length&&(rt.on=!0),Object.keys(rt).length&&(n.setAC(z.id,rt),V.push(z))}return V.length||Fn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:V,notes:N}}function P(C){const U=g(C.scene??""),N=t.scenes.find(V=>V.id===C.scene||g(V.name)===U);return N||Fn(`No scene "${C.scene}". Scenes: ${t.scenes.map(V=>`${V.name} [${V.id}]`).join(", ")||"none"}.`),n.applyScene(N.id),N}function M(C,U,N){return[...C.map(z=>N==="light"?`${o.get(z.room)} · ${z.name}: ${c(z)}`:`${o.get(z.room)} · ${z.name}: ${u(z)}`),...U].join(`
`)}function R(C,U){const N=C.map(it=>it.name),V=N.length>3?`${N.length} ${U==="light"?"lights":"ACs"}`:N.join(", ");if(U==="light"){const it=C.filter($t=>r.lights[$t.id].on).length,rt=it===C.length?"On":it===0?"Off":"Set",Lt=r.lights[C[0].id],Dt=C.length===1&&Lt.on&&C[0].capabilities.includes("brightness")?` · ${Bh(Lt.brightness)}`:"";return`${rt}: ${V}${Dt}`}const z=r.acs[C[0].id];return z.on?`${V} → ${z.target}° ${z.mode}`:`Off: ${V}`}const w={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},O={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Fl().map(C=>C.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},y=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:w,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Pr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Rr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const{changed:U,notes:N}=p(C);return{text:M(U,N,"light")||N.join(`
`),summary:U.length?R(U,"light"):N[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...w,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:jh},fan:{type:"string",enum:Qh}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const{changed:U,notes:N}=b(C);return{text:M(U,N,"ac"),summary:R(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const U=P(C),N=t.lights.filter(V=>r.lights[V.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${N.map(V=>`${V.name} (${c(V)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const C=RS(e),U=(C.furniture||[]).map((N,V)=>({index:V,...N}));return{text:`${zh}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Fl().map(N=>`  ${N.type} — [${N.footprint.join(", ")}] — ${N.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...C,furniture:U},null,1)}`,data:{plan:{...C,furniture:U},catalogue:Fl()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Lr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:O},item:O,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Wl.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Gc},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Hc},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(C){const{plan:U,changes:N,warnings:V}=LS(e,C.operations);return{text:`Saved: ${N.join("; ")}. The 3D model on the user's screen is updating now.`+(V.length?`
Check: ${V.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:C.note||NS(N.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(C){const U=typeof C.plan=="string"?JSON.parse(C.plan):C.plan;for(const z of U?.furniture||[])delete z.index;const{plan:N,warnings:V}=DS(e,U);return{text:"Saved. The 3D model on the user's screen is updating now."+(V.length?`
Check: ${V.join("; ")}.`:""),summary:C.note||"Replaced the floor plan",savePlan:N}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(C){C.room&&!t.rooms.some(z=>z.id===C.room)&&Fn(`No room "${C.room}".`);const U=await i?.(C.room||null);U||Fn("The 3D view cannot draw right now.");const[N,V]=U.split(",");return{image:{data:V,mimeType:N.slice(5).split(";")[0]},text:`The 3D model${C.room?` of ${o.get(C.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],v=(C,U)=>C.group==="read"||C.group==="control"&&U?.control!==!1||C.group==="edit"&&U?.edit!==!1;function x(C){return y.filter(U=>v(U,C)).map(({name:U,title:N,description:V,inputSchema:z,annotations:it})=>({name:U,title:N,description:V,inputSchema:z,annotations:it}))}async function S(C,U,N,V){const z=y.find(it=>it.name===C);if(!z)return I(`Unknown tool "${C}". Tools: ${x(N).map(it=>it.name).join(", ")}.`,`Unknown tool ${C}`);if(!v(z,N))return I(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const it=await z.run(U||{});z.group==="control"&&s?.({client:V,summary:it.summary});const rt=[];it.image&&rt.push({type:"image",...it.image}),rt.push({type:"text",text:it.text});const Lt={content:rt,isError:!1,summary:it.summary,quiet:it.quiet||!1};return it.data&&(Lt.structuredContent=it.data),it.savePlan&&(Lt.savePlan=it.savePlan),it.undo&&(Lt.undo=!0),Lt}catch(it){return!(it instanceof Wc)&&!(it instanceof sp)&&!(it instanceof SyntaxError)&&console.error(it),I(it.message,`${z.title} failed: ${it.message.length>80?`${it.message.slice(0,78)}…`:it.message}`)}}function I(C,U){return{content:[{type:"text",text:`Error: ${C}`}],isError:!0,summary:U}}function F(C,U,N,V){const[z,it,rt,Lt]=C,Dt=(q,J)=>({text:`${q}

${k(U)}`,summary:J,ok:!0}),$t=(q,J=400)=>({text:`Not done: ${q}

The guide with every link: ${U}`,status:J,ok:!1,summary:`Link refused: ${q}`});try{if(z==="state"||!z)return{text:`${d()}

${k(U)}`,summary:"Looked at the home",ok:!0};if(N?.control===!1)return $t("the owner has not allowed controlling devices through this link.",403);let q;if(z==="light"){const J={lights:[it]};if(rt==="on"||rt==="off")J.on=rt==="on";else if(rt==="toggle")J.toggle=!0;else if(rt==="brightness")J.brightness=Number(Lt);else if(Pr[rt])J.color_temperature=Pr[rt];else if(rt==="kelvin")J.color_temperature=Number(Lt);else if(rt==="color")J.color=Lt;else return $t(`unknown light action "${rt}".`);return q=p(J),s?.({client:V,summary:R(q.changed,"light")}),Dt(`Done.
${M(q.changed,q.notes,"light")}`,R(q.changed,"light"))}if(z==="ac"){const J={acs:[it]};if(rt==="on"||rt==="off")J.on=rt==="on";else if(rt==="temp")J.temperature=Number(Lt);else if(rt==="mode")J.mode=Lt;else if(rt==="fan")J.fan=Lt;else return $t(`unknown AC action "${rt}".`);return q=b(J),s?.({client:V,summary:R(q.changed,"ac")}),Dt(`Done.
${M(q.changed,q.notes,"ac")}`,R(q.changed,"ac"))}if(z==="scene"){const J=P({scene:it});return s?.({client:V,summary:`Scene · ${J.name}`}),Dt(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(z==="room"||z==="all"){const J=z==="room"?it:"all",[St,Kt]=z==="room"?[rt,Lt]:[it,rt];if(z==="all"&&St==="off"){n.setAllLights(!1);for(const Nt of t.acs)n.setAC(Nt.id,{on:!1});return s?.({client:V,summary:"Everything off"}),Dt("Done. Every light and air conditioner is off.","Everything off")}if(St==="lights"&&(Kt==="on"||Kt==="off")){q=p({lights:[J],on:Kt==="on"});const Nt=`${Kt==="on"?"On":"Off"}: ${J==="all"?"all lights":`${o.get(J)||J} lights`}`;return s?.({client:V,summary:Nt}),Dt(`Done.
${M(q.changed,q.notes,"light")}`,Nt)}if(St==="acs"&&(Kt==="on"||Kt==="off")){q=b({acs:[J],on:Kt==="on"});const Nt=`${Kt==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${o.get(J)||J} ACs`}`;return s?.({client:V,summary:Nt}),Dt(`Done.
${M(q.changed,q.notes,"ac")}`,Nt)}}return $t(`"${C.join("/")}" is not an action link.`,404)}catch(q){return q instanceof Wc||console.error(q),$t(q.message)}}const k=C=>`The home now:
${d()}

All actions: ${C}`;function L(C){const U=[C?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",C?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(C?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function B(C,U){const N=U?.control!==!1,V=U?.edit!==!1,z=[];if(z.push(`# House Control — ${t.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),N||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${C}/mcp\` (Streamable HTTP, no sign-in). Tools: ${x(U).map(it=>it.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${C}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${C}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${C}/api/tools\`; OpenAPI: \`${C}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${C}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",d(),"```",""),z.push(`Fresh state at any time: ${C}/do/state`,""),N){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${C}/do/all/lights/on`),z.push(`- All lights off: ${C}/do/all/lights/off`),t.acs.length&&z.push(`- Every air conditioner off: ${C}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${C}/do/all/off`);for(const it of t.scenes)z.push(`- Scene "${it.name}": ${C}/do/scene/${encodeURIComponent(it.id)}`);for(const it of t.rooms){const rt=t.lights.filter(Dt=>Dt.room===it.id),Lt=t.acs.filter(Dt=>Dt.room===it.id);if(!(!rt.length&&!Lt.length)){z.push("",`### ${it.name}`),rt.length>1&&z.push(`- All ${it.name} lights: on ${C}/do/room/${it.id}/lights/on · off ${C}/do/room/${it.id}/lights/off`);for(const Dt of rt){const $t=`${C}/do/light/${encodeURIComponent(Dt.id)}`,q=[`on ${$t}/on`,`off ${$t}/off`];if(Dt.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])q.push(`${J}% ${$t}/brightness/${J}`);if(Dt.capabilities.includes("temp"))for(const J of Object.keys(Pr))q.push(`${J} white ${$t}/${J}`);if(Dt.capabilities.includes("color"))for(const J of Object.keys(Rr))q.push(`${J} ${$t}/color/${J}`);z.push(`- ${Dt.name} [${c(Dt)}]: ${q.join(" · ")}`)}for(const Dt of Lt){const $t=`${C}/do/ac/${encodeURIComponent(Dt.id)}`,q=n.acFeatures(Dt.id),J=[];for(let St=Math.max(Dt.min,17);St<=Math.min(Dt.max,28);St++)J.push(`${St}° ${$t}/temp/${St}`);z.push(`- ${Dt.name} [${u(Dt)}]: on ${$t}/on · off ${$t}/off`),z.push(`  - temperature (switches it on): ${J.join(" · ")}`),z.push(`  - mode: ${q.modes.map(St=>`${St} ${$t}/mode/${St}`).join(" · ")}`),z.push(`  - fan: ${q.fans.map(St=>`${St} ${$t}/fan/${St}`).join(" · ")}`)}}}z.push("")}if(V){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${C}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const it=t.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${it}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(zh,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(C){const{op:U,permissions:N,base:V,client:z}=C;switch(U){case"tools":return{tools:x(N)};case"call":return S(C.tool,C.arguments,N,z);case"guide":return{text:B(V,N)};case"instructions":return{text:L(N)};case"link":return F(C.path||[],V,N,z);default:return{error:`Unknown request ${U}`}}}}}const NS=n=>n.charAt(0).toUpperCase()+n.slice(1),zh=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,FS=720,Hh=360,Gh=480,OS=600;function kS(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Gh,Math.max(Hh,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=FS&&n>t*.8){const s=Math.min(Gh,Math.max(Hh,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=OS&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const BS=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function zS(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const r=t.lights.filter(a=>a.room===s).map(a=>a.id),o=e.on??!r.some(a=>n.state.lights[a].on);for(const a of r)n.setLight(a,{on:o});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(r=>r.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const HS=900;let Ol=0,Vh=0;function GS(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Wh(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function $h(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const kl=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function VS(){const n=GS();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Wh(n)){$h(n,t),Ol=i+HS,kl(e);return}if(i<Ol){kl(e);return}t!=="pointermove"&&i-Vh>1e3&&(Vh=i,$h(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Ol||Wh(n))&&kl(e)},{capture:!0,passive:!1})}}Oc();const Bl=[62,50],Qs=document.getElementById("app");qn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));qn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}function Xh(){const n=document.body.appendChild(T("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function WS(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function $S(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Gr(n,t){console.error(t),Qs.replaceChildren(T("div.fatal",T("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",T("code",String(t?.message||t)))),String(t?.message||t)}async function XS(){let n,t;try{t=await qc(),n=Yc(structuredClone(t))}catch(S){Gr("Could not open this home",S);return}const e=Yp(n);Sp(n);const i=[...n.lights,...n.acs].some(ii);if(!e.restored&&!i){const S=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];S&&e.applyScene(S.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const r=AS(Qs,n,e,{onFocus:S=>s?.focus(S),onMenu:(S,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")WS("scan",r.room!=="all"?r.room:null);else if(I==="kiosk"){const{on:F,ok:k}=lS();r.setKioskIcon(F),r.toast(k?F?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?r.openSheet({kind:"display"}):$S()}}});try{let S=function(F){if(F.kind==="ac"||F.kind==="group"){r.openSheet({kind:F.kind,id:F.id});return}const k=e.lightCfg.get(F.id);if(k.dumb||k.plate&&!ii(k)){I(F);return}r.openSheet({kind:"light",id:F.id})},I=function(F){if(F)if(F.kind==="light"){const k=e.lightCfg.get(F.id);if(k.dumb){const L=k.poweredBy&&e.lightCfg.get(k.poweredBy);L&&s.highlight(L.id),r.toast(L?`${k.name} is powered by ${L.name}${ii(L)?"":" (a plain switch)"}`:`${k.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(k.plate&&!ii(k)){s.highlight(k.id,2);const L=n.lights.filter(B=>B.poweredBy===k.id).map(B=>B.name);r.toast(`${k.name} is a plain switch${L.length?` for ${L.join(", ")}`:""}`);for(const B of n.lights)B.poweredBy===k.id&&s.highlight(B.id,2);return}r.confirmPower(k,!e.state.lights[F.id].on,()=>{e.toggleLight(F.id);for(const L of n.lights)L.poweredBy===F.id&&s.highlight(L.id,2)})}else F.kind==="ac"?r.openSheet(F):F.kind==="room"&&r.selectRoom(F.id)};s=Zf(r.canvas,n,e,{level:qS(n),onLevel(F){r.levelShown(F);try{localStorage.setItem(op(n),F)}catch{}},onHover:r.showTooltip,onView:r.viewMoved,onPick:F=>I(F),onAmbiguous:(F,k,L)=>r.choose(F,k,B=>L==="hold"?S(B):I(B),{onHover:B=>{B?.kind==="light"&&s.highlight(B.id,1.2)}}),onHold:F=>S(F)})}catch(S){Gr("3D view failed to start",S);return}r.attach(s),cS(),Lp(n,(S,I)=>s.setPresence(S,I));let o=new Map;ay(n,{sources(S){r.setTimerSources(S);const I=new Map;for(const[F,k]of S)I.set(k.entity,[...I.get(k.entity)||[],F]);o=new Map;for(const F of I.values()){const k=F.filter(L=>!n.lights.find(B=>B.id===L)?.plate);for(const L of k.length?k:F)o.set(L,!0)}},tick(S){r.setTimers(S),s.setTimers(new Map([...S].filter(([I])=>o.has(I))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[S,I]=a.split(",").map(Number);s.setSun({azimuth:S,elevation:I})}else Pp(S=>s.setSun(S));const c=Cp(n).map((S,I)=>({...S,color:ma[I%ma.length]}));c.length&&(s.setGroups(c),r.setGroups(c,{toggle:(S,I)=>Rp(S.id,I).catch(F=>r.toast(`${S.name}: ${F.message||F}`)),show:(S,I)=>s.showGroup(S.id,I)}));const u=document.documentElement,[l,h,d,f]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let g=window.__HOUSE_BOOT__?.fold||(f?{x:l,y:h,width:d,height:f}:null),_=null,m=innerWidth>=600;function p(){if(!qn)return;const S=kS(innerWidth,innerHeight,g,qf()),I=innerWidth>=600;if(_&&I&&!m&&s.intro(),m=I,BS(_,S))return;const F=_&&_.kind!==S.kind;_=S,u.classList.toggle("split",S.kind==="split"),u.classList.toggle("table",S.kind==="table");for(const[k,L]of[["--split-start",S.start],["--split-end",S.end]])L==null?u.style.removeProperty(k):u.style.setProperty(k,`${Math.round(L)}px`);F&&(r.relayout(),R())}ri.setFold=S=>{g=S||null,p()},window.addEventListener("house3d:layout",p),window.addEventListener("resize",p),p();const b=n.levels.length>1?44:0,P=n.hideRoomList===!0;u.classList.toggle("no-list",P);const M=n.scenesDock;u.dataset.dock=M;function R(){const S=qn?50+Xh():Bl[0],I=innerWidth<600;P&&(M==="top"||I)?s.setInsets(S+84,b):P&&M==="bottomRight"?s.setInsets(S,b+90):P?s.setInsets(S,b,M==="rail"?84:112):qn?s.setInsets(50+Xh(),(_?.kind==="stack"?36:0)+b):s.setInsets(Bl[0],Bl[1]+b)}R(),new ResizeObserver(()=>qn?R():s.resize()).observe(r.canvas);const w=()=>{s.setRunning(!0),s.intro()},O=()=>{s.setRunning(!1)};if(ri.shown=w,ri.hidden=()=>{O(),r.closeSheet(),r.room!=="all"&&r.selectRoom("all")},ri.setNotch=S=>r.setNotch(S),qn){let S=null;window.addEventListener("pointerdown",I=>{const F=_?.kind==="split"?_.end:0;S=I.clientX>=F&&I.clientX-F<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const F=S&&I.clientX-S.x>56&&Math.abs(I.clientY-S.y)<80;S=null,F&&r.closeSheet()},!0),window.addEventListener("pointercancel",()=>{S=null},!0)}ri.applyRemote=S=>e.applyRemote(S),e.onSettled=Ep,Tp(S=>e.applyRemote(S)),ri.adopt=S=>e.adopt(S),ri.share=()=>e.share(),ri.widget=S=>{e.source="Widget";try{for(const I of[].concat(S))zS(e,n,I)}finally{e.source=null}},ri.openDevice=S=>{e.acCfg.has(S)?r.openSheet({kind:"ac",id:S}):e.lightCfg.has(S)?r.openSheet({kind:"light",id:S}):n.rooms.some(I=>I.id===S)&&(r.closeSheet(),r.selectRoom(S))};const y=US({store:e,config:n,raw:t,render:S=>YS(n,e,S),onAction:({client:S,summary:I})=>{I&&r.toast(I,S||"AI")}});ri.agent=async S=>{e.source=S.client||"AI";try{return JSON.stringify(await y.handle(S))}finally{e.source=null}},ri.agentLive=S=>r.setAgentLive(!!S),r.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ri.openAtLogin=S=>{},e.onDeviceError=(S,I)=>{const F=e.lightCfg.get(S)?.name||e.acCfg.get(S)?.name||S;r.toast(`${F}: ${I}`)};const v=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?O():v());for(const S of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(S,v,{passive:!0});const x=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(x)?r.openSheet({kind:"ac",id:x}):e.lightCfg.has(x)&&r.openSheet({kind:"light",id:x}),w(),e.summary(),window.__house={store:e,world:s,panel:r,config:n}}const op=n=>`house.level:${n.name}`;function qS(n){try{return localStorage.getItem(op(n))}catch{return null}}async function YS(n,t,e){const i=T("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=T("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let r;try{return r=Zf(i,n,t,{onHover(){},onPick(){}}),r.setInsets(0,0),e&&r.focus({kind:"room",id:e}),r.settle(8),i.toDataURL("image/jpeg",.86)}finally{r?.dispose(),s.remove()}}VS();const qo=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";qo==="editor"?(document.documentElement.classList.add("mode-editor"),ro(()=>import("./editor-CfkO6p6P.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Qs)).catch(n=>Gr("Editor failed to start",n))):qo==="scan"?(document.documentElement.classList.add("mode-scan"),ro(()=>import("./scan-DFsWYa-q.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Qs)).catch(n=>Gr("Scan page failed to start",n))):qo==="agent"?ro(()=>import("./console-IxfNYUpF.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Qs)).catch(n=>Gr("AI Access failed to start",n)):qo==="island"?(document.documentElement.classList.add("mode-island"),ro(()=>import("./island-tSDlASb9.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Qs)).catch(n=>console.error(n))):XS();export{Yp as A,na as B,Jt as C,pa as F,ZS as L,Vn as M,xs as Q,Bu as R,JS as S,Up as W,Wp as a,QS as b,Jh as c,qc as d,Xc as e,qn as f,un as g,T as h,Ut as i,ii as j,Zf as k,Gp as l,ty as m,Yc as n,Fp as o,Wn as p,ri as q,Op as r,Hp as s,tw as t,ew as u,Hy as v,Gy as w,Lr as x,Wl as y,jS as z};

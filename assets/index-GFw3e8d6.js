const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-B2seaobC.js","./editor-j_BiE2LQ.css","./scan-Cu9IWLxh.js","./scan-DrPONqNR.css","./console-D5kSOcfP.js","./console-keppEKOa.css","./island-B1jkLbnN.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Wp="modulepreload",$p=function(n,e){return new URL(n,e).href},cd={},vr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(t.map(c=>{if(c=$p(c,i),c in cd)return;cd[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let x=a.length-1;x>=0;x--){const p=a[x];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":Wp,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((x,p)=>{m.addEventListener("load",x),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},vu="homeassistant";function un(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const ca=(n,e,t)=>Math.min(t,Math.max(e,n)),Xp=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(ca(i,0,255)).toString(16).padStart(2,"0")).join(""),qp=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},Oa=n=>!n||n.state==="unavailable"||n.state==="unknown";function yf(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(e[t]=s)}return e}const Yp=["auto","low","medium","high","turbo"],Kp={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Mf(n=[]){const e={};for(const[t,i]of Object.entries(Kp)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(e[t]=s)}return e}function Zp(n){if(Oa(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:ca(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=ca(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=ca(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Xp(...e.rgb_color)),t}function Jp(n){if(Oa(n))return null;const e=n.attributes||{},t=yf(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const o=Mf(e.fan_modes),r=Object.entries(o).find(([,c])=>c===e.fan_mode)?.[0];r&&(i.fan=r);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:Yp.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function jp(n){if(Oa(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const ud="script.light_soft_fade",Qp=.6;function e0([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,o=i-s,[r,a,l]=[n/255,e/255,t/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function t0(n,e,t,i){const s=e?.attributes||{},o={};if(t)o.hs=e0(t);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function n0(n,e,t,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(o==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(o==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const f=qp(e.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&e.on!==!0)return[];const m=Object.keys(d).length&&s?.[ud]?t0(e,i,f,t):null;return m?[["script","turn_on",{entity_id:ud,variables:{lights:n,to:m,seconds:Qp}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=yf(l.hvac_modes),c=Mf(l.fan_modes),h=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",m=e.mode||(d?f:t?.mode)||f,x=u[m]||Object.values(u)[0];x&&h.push(a("set_hvac_mode",{hvac_mode:x}))}Number.isFinite(e.target)&&h.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&h.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&h.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return h}const $o=new Map;function i0(n){$o.clear();const e=t=>t?.service===vu&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&$o.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&$o.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function s0({id:n,patch:e,state:t}){const i=$o.get(n),s=un();if(!i?.entity||!s)return;const o=n0(i.entity,e,t,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const Sf=new Set,o0=n=>{Sf.add(n)};function r0(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const r=un();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of $o){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=t.get(u);if(Sf.delete(u)||i||!f||f.s!==h||f.t!==d)if(t.set(u,{s:h,t:d}),c.kind==="light"){const p=Zp(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?Jp(h):null,g=p?{...p.ac}:{},b=jp(d);b!=null&&(g.roomTemp=b),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,e);return()=>clearInterval(o)}function a0(){const n=un();if(!n)return[];const e=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},t=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:vu,id:i,name:a.friendly_name||i,room:e(i),online:!Oa(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))t.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const uc="house3d-data";async function bf(){const n=un();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:uc}))?.house3d_plan||null}catch{return null}}async function dc(n){const e=un();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:uc}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:uc,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function l0(n){const e=un();if(!e)return[];const t=new Map;for(const o of n.lights)o.link?.service===vu&&o.link.id&&t.set(o.link.id,[...t.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=e.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(e.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function c0(n,e){const t=un();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function u0(n,{interval:e=5e3}={}){let t=null;const i=()=>{const o=un()?.states?.["sun.sun"];!o||o===t||(t=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const ln=n=>un()?.states?.[n]||null;function dd(n){const e=un();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function _r(n,e,t={}){const i=un();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function ss(n,e,t={},i=null){const s=un();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function d0(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=un()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),e(u.id,f))}};r();const a=setInterval(r,t);return()=>clearInterval(a)}const hc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],h0=["switch","outlet"],f0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],G2=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],p0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],m0=["curtain","shutter"],g0=n=>f0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),v0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},hd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],_0={switch:1.2,outlet:.3},xr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},x0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},y0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},fd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function M0([n,e],t=[],i=null){let s=null;for(const o of t){if(!(o.type in xr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??y0[o.type])+.04,a=x0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=e-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof xr[o.type]=="function"?xr[o.type](o):xr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function pd([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,x],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[b,R]=f==="x"?[g,d]:[d,g];if(s(b+m*.06,R+x*.06)||o(b,R))continue;const y=Math.hypot(n-b,e-R);(!r||y<r.d)&&(r={d:y,pos:[Math.round(b*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const md=["north","south","east","west"];class fc extends Error{}const pc=hc,er=["tuya","link","sensor"];function S0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Qn=n=>!!S0(n),V2={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Ho=["oak","walnut","tile","stone","marble","carpet","paving","grass"],xa=.3;function _u(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function xu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await bf();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new fc(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new fc(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function W2(){return yu(await xu())}function pn(n,e){if(!n)throw new fc(e)}const yr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function yu(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(_,S)=>{pn(typeof _=="string"&&_,`${S} is missing an "id"`),pn(!e.has(_),`Duplicate id "${_}"`),e.add(_)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=_u(n).map(_=>{pn(!s.has(_.id),`Duplicate floor id "${_.id}"`),s.add(_.id);const S=Number.isFinite(_.wallHeight)&&_.wallHeight>0?_.wallHeight:i,k={id:_.id,name:_.name||_.id,wallHeight:S,elevation:o,wallColor:[_.wallColor,n.wallColor].find(F=>typeof F=="string"&&/^#[0-9a-f]{6}$/i.test(F))||null};return o+=S+xa,k}),a=r[0].id,l=(_,S)=>_.level==null?a:(pn(s.has(_.level),`${S} is on unknown floor "${_.level}"`),_.level),u=[],c=n.rooms.map(_=>{t(_.id,"A room"),pn(Array.isArray(_.rect)&&_.rect.length===4&&_.rect.every(Number.isFinite),`Room "${_.id}" needs "rect": [x, z, width, depth]`);const[S,k,F,D]=_.rect;return pn(F>0&&D>0,`Room "${_.id}" has an empty rect`),{id:_.id,partOf:_.partOf||null,name:_.name||_.id,x:S,z:k,w:F,d:D,floor:_.floor||"oak",level:l(_,`Room "${_.id}"`),hidden:_.hidden===!0,active:_.active!==!1,showHuman:_.showHuman!==!1,outdoor:_.outdoor===!0}}),h=new Map(c.filter(_=>!_.partOf).map(_=>[_.id,_]));for(const _ of c){const S=_.partOf?h.get(_.partOf):_;pn(S,`Room "${_.id}" is part of unknown room "${_.partOf}"`),u.push({id:S.id,part:_.id,name:S.name,x:_.x,z:_.z,w:_.w,d:_.d,floor:_.partOf?S.floor:_.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const d=[...h.values()].map(_=>{const S=u.filter(A=>A.id===_.id),k=Math.min(...S.map(A=>A.x)),F=Math.min(...S.map(A=>A.z)),D=Math.max(...S.map(A=>A.x+A.w)),N=Math.max(...S.map(A=>A.z+A.d));return{id:_.id,name:_.name,x:k,z:F,w:D-k,d:N-F,floor:_.floor,level:_.level,hidden:_.hidden,active:_.active,showHuman:_.showHuman}}),f=new Set(d.map(_=>_.id)),m=new Map(c.map(_=>[_.id,_.partOf||_.id])),x=new Map(d.map(_=>[_.id,_.level])),p=(n.openings||[]).map((_,S)=>(pn(yr(_.from)&&yr(_.to),`Opening #${S+1} needs "from" and "to" points`),pn(_.from[0]===_.to[0]||_.from[1]===_.to[1],`Opening #${S+1} must be axis-aligned`),{type:_.type||"door",from:_.from,to:_.to,sill:_.sill??.85,head:_.head??2.1,level:l(_,`Opening #${S+1}`)})),g=(n.lights||[]).map(_=>{const S={..._,room:m.get(_.room)??_.room};return t(S.id,"A light"),pn(f.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),pn(hc.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${hc.join(", ")})`),pn(yr(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:x.get(S.room),...R(S)}}),b=new Set(g.map(_=>_.id));for(const _ of g)pn(!_.poweredBy||b.has(_.poweredBy),`"${_.id}" is powered by unknown "${_.poweredBy}"`),pn(_.poweredBy!==_.id,`"${_.id}" cannot power itself`);function R(_){const S=h0.includes(_.type),k=!!(_.link?.id||_.tuya?.deviceId),F=m0.includes(_.type),D={plate:S,dumb:!S&&!F&&!k&&(!!_.poweredBy||hd.includes(_.type)),device:hd.includes(_.type),poweredBy:_.poweredBy||null};if(S){D.capabilities=[];const N=pd(_.pos,u.filter(A=>A.id===_.room),p);N&&N.d<.6&&(D.pos=N.pos,D.rot=N.rot),D.y=_.y??_0[_.type]}if(p0.includes(_.type)){const N=pd(_.pos,u.filter(A=>A.id===_.room),p);N&&N.d<.6&&(D.pos=N.pos,D.rot=N.rot)}if((D.dumb||D.device)&&!F&&(D.capabilities=[]),F&&(D.cover=!0),_.type==="tv"&&(D.color=_.color||"#7fb0ff"),_.type==="washer"&&(D.color=_.color||"#9cc8ff"),_.type==="dryer"&&(D.color=_.color||"#ffb27a"),_.type==="bike"&&(D.color=_.color||"#5dff9a"),(_.type==="car"||_.type==="evCharger")&&(D.color=_.color||"#4dff9a"),fd[_.type]&&_.ySnap!==!1){const N=M0(_.pos,n.furniture||[],_.level);N&&(D.surface=N,D.y=Math.round((N.top+fd[_.type](_))*1e3)/1e3)}return D}const y=(n.acs||[]).map(_=>{const S={..._,room:m.get(_.room)??_.room};t(S.id,"An AC"),pn(f.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),pn(yr(S.pos),`AC "${S.id}" needs "pos": [x, z]`),pn(md.includes(S.wall),`AC "${S.id}" needs "wall": one of ${md.join(", ")}`);const k=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",F=n.wallHeight??2.6,D={thermostat:1.5,cassette:F,ducted:F,floor:0,ac:2.2}[k];return{...S,name:S.name||S.id,type:k,y:S.y??D,min:S.min??16,max:S.max??30,level:x.get(S.room)}}),T=(n.scenes||[]).map(_=>(pn(typeof _.id=="string"&&_.id,'A scene is missing an "id"'),{id:_.id,name:_.name||_.id,icon:_.icon||"sun",lights:_.lights||{},acs:_.acs||{},toggle:_.toggle===!0,routine:_.routine||null})),P=(n.furniture||[]).map((_,S)=>{const k=l(_,`Furniture #${S+1}`),F=r.find(D=>D.id===k).wallHeight;return _.type==="stairs"&&_.height==null?{..._,level:k,height:F+xa}:{..._,level:k}}),B=_=>({minX:Math.min(..._.map(S=>S.x)),minZ:Math.min(..._.map(S=>S.z)),maxX:Math.max(..._.map(S=>S.x+S.w)),maxZ:Math.max(..._.map(S=>S.z+S.d))}),w=B(d);for(const _ of r){const S=d.filter(k=>k.level===_.id);_.bounds=S.length?B(S):w}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:P,lights:g,acs:y,scenes:T,bounds:w}}const $2=!1,gd=new URLSearchParams(location.search),b0=gd.get("platform")||(gd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Zn=b0==="ios",wf=()=>!!un();function X2(){}function q2(){}const li=window.house=window.house||{};async function w0(n,e={}){if(n==="command")return s0(e);if(n==="services.info")return{homeassistant:{connected:wf(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:a0(),errors:{}};if(n==="savePlan")return await dc(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const vd="house-control:state:v1",Ef=["cool","heat","dry","fan","auto"],Tf=["auto","low","medium","high","turbo"],E0=["swing","l1","l2","l3","l4","l5","off"],nl=(n,e,t)=>Math.min(t,Math.max(e,n));function T0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Af=n=>!n.plate&&!n.dumb&&!n.device,il=n=>Af(n)&&!n.critical;function A0(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function C0(n){const e=new Set,t=new Map(n.lights.map(A=>[A.id,A])),i=new Map(n.acs.map(A=>[A.id,A])),s={lights:{},acs:{},scene:null};for(const A of n.lights)s.lights[A.id]=T0(A);for(const A of n.acs)s.acs[A.id]=A0(A,n.outdoorTemp);const o={};let r=!1;try{const A=JSON.parse(localStorage.getItem(vd)||"null");if(A&&A.home===n.name){for(const[O,M]of Object.entries(A.lights||{}))s.lights[O]&&Object.assign(s.lights[O],M);for(const[O,M]of Object.entries(A.acs||{}))s.acs[O]&&Object.assign(s.acs[O],M);for(const[O,M]of Object.entries(A.features||{}))s.acs[O]&&(o[O]=M);s.scene=A.scene||null,r=!0}}catch{}for(const A of n.lights)g0(A)&&Object.assign(s.lights[A.id],v0(A));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(vd,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(A=>A.dumb&&A.poweredBy);function c(){for(const A of u)s.lights[A.id].on=!!s.lights[A.poweredBy]?.on}function h(A){c();for(const O of e)O(A);A.type!=="tick"&&(l(),D(),A.adopted||(s.lights,s.acs,s.scene,A.source??N.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},x=new Map,p=A=>typeof A=="string"&&/^#[0-9a-f]{6}$/i.test(A)?[1,3,5].map(O=>parseInt(A.slice(O,O+2),16)):null,g=(A,O,M)=>{if(A===O)return!0;if(typeof A=="number"&&typeof O=="number")return Math.abs(A-O)<(M==="temp"?60:M==="target"?.5:.015);const I=p(A),U=p(O);return!!(I&&U&&I.every((G,z)=>Math.abs(G-U[z])<=8))};function b(A,O){const M=x.get(A)||{want:{},timer:0};Object.assign(M.want,O),clearTimeout(M.timer),M.timer=0,x.set(A,M)}function R(A,O){const M=x.get(O);M&&(clearTimeout(M.timer),M.timer=setTimeout(()=>{x.get(O)===M&&x.delete(O),N.onSettled?.(O)},m[A]))}function y(A,O){const M=x.get(A);if(!M)return O;const I={};for(const[U,G]of Object.entries(O))U in M.want?g(G,M.want[U],U)&&(delete M.want[U],I[U]=G):I[U]=G;return I}function T(A,O,M){if(!wf())return Promise.resolve();const I=A==="light"?s.lights[O]:s.acs[O],U=w0("command",{id:O,patch:M,state:{...I}});return Promise.race([U,new Promise(G=>setTimeout(G,2e4))])}function P(A,O,M,I){const U=f.get(O);if(U){U.pending={...U.pending,...M},U.before={...I,...U.before};return}const G={pending:null,before:null};f.set(O,G),B(A,O,M,I,G)}function B(A,O,M,I,U){const G=performance.now();T(A,O,M).catch(z=>w(A,O,M,I,U,z)).then(()=>setTimeout(()=>{if(!U.pending){f.delete(O),R(A,O);return}const[z,oe]=[U.pending,U.before];U.pending=U.before=null,B(A,O,z,oe,U)},Math.max(0,d[A]-(performance.now()-G))))}function w(A,O,M,I,U,G){const z=A==="light"?s.lights[O]:s.acs[O];let oe=!1;for(const ue of G.detail?.failed||Object.keys(M))if(ue in M){if(U.pending&&ue in U.pending){U.before[ue]=I[ue];continue}z[ue]===M[ue]&&(z[ue]=I[ue],oe=!0)}oe&&h({type:A,id:O,reverted:!0}),N.onDeviceError?.(O,G.message)}function _(A,O){const M=t.get(A).capabilities,I={};return"on"in O&&(I.on=!!O.on),"brightness"in O&&M.includes("brightness")&&(I.brightness=nl(O.brightness,.05,1)),"temp"in O&&M.includes("temp")&&(I.temp=nl(O.temp,2200,6500),I.color=null),"color"in O&&M.includes("color")&&(I.color=O.color),I}function S(A,O,{remote:M=!1}={}){const I=s.lights[A];if(!I)return!1;const U=_(A,O),G=Object.fromEntries(Object.entries(U).filter(([oe,ue])=>I[oe]!==ue));if(!M&&t.get(A).tuya?.sceneSwitch&&"on"in U&&(G.on=U.on),!Object.keys(G).length)return!1;const z=Object.fromEntries(Object.keys(G).map(oe=>[oe,I[oe]]));return Object.assign(I,U),M||(b(A,G),P("light",A,G,z)),!0}function k(A,O,{remote:M=!1}={}){const I=s.acs[A],U=i.get(A);if(!I)return!1;const G={...O};"target"in G&&(G.target=nl(Math.round(G.target),U.min,U.max)),!M&&G.on===!0&&!I.on&&(G.idle=!1);const z=Object.fromEntries(Object.entries(G).filter(([Ve,Y])=>I[Ve]!==Y));if(!Object.keys(z).length)return!1;const oe=Object.fromEntries(Object.keys(z).map(Ve=>[Ve,I[Ve]]));Object.assign(I,G);const{roomTemp:ue,idle:_e,...Pe}=z;return!M&&Object.keys(Pe).length&&(b(A,Pe),P("ac",A,Pe,oe)),!0}function F(A,O="lights"){const M=A[O]||{},I=Object.keys(O==="lights"?s.lights:s.acs),U=G=>O==="lights"?il(t.get(G))?M["*"]?.on:void 0:i.get(G)?.critical?void 0:M["*"]?.on;return I.filter(G=>(M[G]?.on??U(G))===!0)}function D(){const A=Object.entries(s.lights).filter(([M])=>Af(t.get(M))).map(([,M])=>M),O=Object.entries(s.acs).filter(([,M])=>M.on);return{lightsOn:A.filter(M=>M.on).length,lightsTotal:A.length,acOn:O.length,acTarget:O.length?O[0][1].target:null,acMode:O.length?O[0][1].mode:null}}const N={state:s,config:n,restored:r,lightCfg:t,acCfg:i,summary:D,onDeviceError:null,source:null,acFeatures(A){return o[A]||{modes:Ef,fans:Tf,sleep:!0,eco:!0,swing:!0}},on(A){return e.add(A),()=>e.delete(A)},setLight(A,O){const M=t.get(A);if(M?.dumb){M.poweredBy&&"on"in O&&N.setLight(M.poweredBy,{on:O.on});return}if(M?.circuit&&!O.solo){let I=!1;const U={};for(const G of["on","brightness"])G in O&&(U[G]=O[G]);for(const G of t.values())G.circuit!==M.circuit||G.dumb||(I=S(G.id,G.id===A?O:U)||I);I&&(s.scene=null,h({type:"bulk"}));return}S(A,O)&&(s.scene=null,h({type:"light",id:A}))},toggleLight(A){N.setLight(A,{on:!s.lights[A].on})},setAllLights(A){let O=!1;for(const M of Object.keys(s.lights))il(t.get(M))&&(O=S(M,{on:A})||O);O&&(s.scene=null,h({type:"bulk"}))},setAC(A,O){k(A,O)&&h({type:"ac",id:A})},sceneActive(A){const O=n.scenes.find(M=>M.id===A);return O?.toggle?F(O).some(M=>s.lights[M]?.on):s.scene===A},applyScene(A){const O=n.scenes.find(M=>M.id===A);if(O){if(O.toggle&&N.sceneActive(A)){for(const M of F(O))S(M,{on:!1});for(const M of F(O,"acs"))k(M,{on:!1});s.scene===A&&(s.scene=null),h({type:"bulk"});return}for(const M of Object.keys(s.lights)){if(t.get(M).dumb)continue;const I={...il(t.get(M))?O.lights["*"]||{}:{},...O.lights[M]||{}};!("color"in I)&&"temp"in I&&(I.color=null),S(M,I)}for(const M of Object.keys(s.acs)){const I={...i.get(M).critical?{}:O.acs["*"]||{},...O.acs[M]||{}};Object.keys(I).length&&k(M,I)}s.scene=A,h({type:"bulk",scene:A})}},share(){s.lights,s.acs,s.scene},adopt(A){let O=!1;for(const[I,U]of Object.entries(A.lights||{}))O=S(I,U,{remote:!0})||O;for(const[I,U]of Object.entries(A.acs||{}))O=k(I,U,{remote:!0})||O;const M=A.scene??null;M!==s.scene&&(s.scene=M,O=!0),O&&h({type:"bulk",remote:!0,adopted:!0,source:A.source||null})},applyRemote(A){let O=!1;for(const[M,I]of Object.entries(A.lights||{}))O=S(M,y(M,I),{remote:!0})||O;for(const[M,I]of Object.entries(A.acs||{}))O=k(M,y(M,I),{remote:!0})||O;for(const[M,I]of Object.entries(A.features||{}))!s.acs[M]||JSON.stringify(o[M])===JSON.stringify(I)||(o[M]=I,O=!0);O&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let A=!1;for(const[O,M]of Object.entries(s.acs)){const I=i.get(O);if(I.tuya?.sensorId||I.sensor?.id||I.link?.id)continue;const U=Math.min(n.outdoorTemp-2,27),G=M.on&&M.mode!=="fan"?M.target:U,z=M.on?.2:.1,oe=Math.abs(G-M.roomTemp)<=z?G:M.roomTemp+Math.sign(G-M.roomTemp)*z;oe!==M.roomTemp&&(M.roomTemp=Math.round(oe*10)/10,A=!0)}if(A){for(const O of e)O({type:"tick"});l()}},3e3),N}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mu="186",R0=0,_d=1,P0=2,Xo=1,L0=2,Go=3,Cs=0,ti=1,di=2,Fi=0,qo=1,ya=2,xd=3,yd=4,D0=5,ao=100,I0=101,U0=102,N0=103,O0=104,F0=200,k0=201,B0=202,z0=203,Cf=204,Rf=205,H0=206,G0=207,V0=208,W0=209,$0=210,X0=211,q0=212,Y0=213,K0=214,mc=0,gc=1,vc=2,tr=3,_c=4,xc=5,yc=6,Mc=7,Pf=0,Z0=1,J0=2,ki=0,Su=1,bu=2,wu=3,Fa=4,Eu=5,Tu=6,Au=7,Lf=300,Rs=301,po=302,sl=303,ol=304,ka=306,Ma=1e3,Ji=1001,Sc=1002,Pn=1003,j0=1004,Mr=1005,En=1006,rl=1007,Es=1008,ai=1009,Df=1010,If=1011,nr=1012,Cu=1013,Bi=1014,Ui=1015,zn=1016,Ru=1017,Pu=1018,ir=1020,Uf=35902,Nf=35899,Of=1021,Ff=1022,Mi=1023,ns=1026,Ts=1027,kf=1028,Lu=1029,Ps=1030,Du=1031,Iu=1033,ua=33776,da=33777,ha=33778,fa=33779,bc=35840,wc=35841,Ec=35842,Tc=35843,Ac=36196,Cc=37492,Rc=37496,Pc=37488,Lc=37489,Sa=37490,Dc=37491,Ic=37808,Uc=37809,Nc=37810,Oc=37811,Fc=37812,kc=37813,Bc=37814,zc=37815,Hc=37816,Gc=37817,Vc=37818,Wc=37819,$c=37820,Xc=37821,qc=36492,Yc=36494,Kc=36495,Zc=36283,Jc=36284,ba=36285,jc=36286,Q0=3200,Qc=0,em=1,hs="",gn="srgb",wa="srgb-linear",Ea="linear",Yt="srgb",al=7680,tm=519,nm=512,im=513,sm=514,Uu=515,om=516,rm=517,Nu=518,am=519,Bf=35044,Md=35048,Sd="300 es",Ni=2e3,sr=2001;function lm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){const n=or("canvas");return n.style.display="block",n}const bd={};function Ta(...n){const e="THREE."+n.shift();console.log(e,...n)}function zf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function St(...n){n=zf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function zt(...n){n=zf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ho(...n){const e=n.join(" ");e in bd||(bd[e]=!0,St(...n))}function um(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const dm={[mc]:gc,[vc]:yc,[_c]:Mc,[tr]:xc,[gc]:mc,[yc]:vc,[Mc]:_c,[xc]:tr};class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wd=1234567;const Yo=Math.PI/180,mo=180/Math.PI;function ji(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function Ou(n,e){return(n%e+e)%e}function hm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function fm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ko(n,e,t){return(1-t)*n+t*e}function pm(n,e,t,i){return Ko(n,e,1-Math.exp(-t*i))}function mm(n,e=1){return e-Math.abs(Ou(n,e*2)-e)}function gm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _m(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xm(n,e){return n+Math.random()*(e-n)}function ym(n){return n*(.5-Math.random())}function Mm(n){n!==void 0&&(wd=n);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sm(n){return n*Yo}function bm(n){return n*mo}function wm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Am(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),u=o((e+i)/2),c=r((e+i)/2),h=o((e-i)/2),d=r((e-i)/2),f=o((i-e)/2),m=r((i-e)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:St("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const is={DEG2RAD:Yo,RAD2DEG:mo,generateUUID:ji,clamp:Ct,euclideanModulo:Ou,mapLinear:hm,inverseLerp:fm,lerp:Ko,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:vm,randInt:_m,randFloat:xm,randFloatSpread:ym,seededRandom:Mm,degToRad:Sm,radToDeg:bm,isPowerOfTwo:wm,ceilPowerOfTwo:Em,floorPowerOfTwo:Tm,setQuaternionFromProperEuler:Am,normalize:Kt,denormalize:yi};class rt{static{rt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _o{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],x=o[r+3];if(h!==x||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){const b=Math.acos(p),R=Math.sin(b);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+x*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+x*a;const b=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=b,u*=b,c*=b,h*=b}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+c*h+l*f-u*d,e[t+1]=l*m+c*d+u*h-a*f,e[t+2]=u*m+c*f+a*d-l*h,e[t+3]=c*m-a*h-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:St("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,u=2*(r*s-a*i),c=2*(a*t-o*s),h=2*(o*i-r*t);return this.x=t+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ll=new X,Ed=new _o;class wt{static{wt.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u)}set(e,t,i,s,o,r,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=s[0],p=s[3],g=s[6],b=s[1],R=s[4],y=s[7],T=s[2],P=s[5],B=s[8];return o[0]=r*x+a*b+l*T,o[3]=r*p+a*R+l*P,o[6]=r*g+a*y+l*B,o[1]=u*x+c*b+h*T,o[4]=u*p+c*R+h*P,o[7]=u*g+c*y+h*B,o[2]=d*x+f*b+m*T,o[5]=d*p+f*R+m*P,o[8]=d*g+f*y+m*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(s*u-c*i)*x,e[2]=(a*i-s*r)*x,e[3]=d*x,e[4]=(c*t-s*l)*x,e[5]=(s*o-a*t)*x,e[6]=f*x,e[7]=(i*l-u*t)*x,e[8]=(r*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+e,-s*u,s*l,-s*(-u*r+l*a)+a+t,0,0,1),this}scale(e,t){return ho("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(e,t)),this}rotate(e){return ho("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return ho("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cl=new wt,Td=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){const n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Yt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Yt&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return ho("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return ho("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:Ea,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const Ot=Cm();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fs;class Rm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=or("canvas")),Fs.width=e.width,Fs.height=e.height;const s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Qi(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return St("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pm=0;class Fu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ul(s[r].image)):o.push(ul(s[r]))}else o=ul(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(St("Texture: Unable to serialize Texture."),{})}let Lm=0;const dl=new X;class Ln extends Is{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,i=Ji,s=Ji,o=En,r=Es,a=Mi,l=ai,u=Ln.DEFAULT_ANISOTROPY,c=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ji(),this.name="",this.source=new Fu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){St(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){St(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Lf;Ln.DEFAULT_ANISOTROPY=1;class Jt{static{Jt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(u+1)/2,y=(f+1)/2,T=(g+1)/2,P=(c+d)/4,B=(h+x)/4,w=(m+p)/4;return R>y&&R>T?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=P/i,o=B/i):y>T?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=P/s,o=w/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=B/o,s=w/o),this.set(i,s,o,t),this}let b=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(h-x)/b,this.z=(d-c)/b,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dm extends Is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Ln(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Dm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hf extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Im extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class nn{static{nn.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,u,c,h,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u,c,h,d,f,m,x,p)}set(e,t,i,s,o,r,a,l,u,c,h,d,f,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),o=1/ks.setFromMatrixColumn(e,1).length(),r=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const d=r*c,f=r*h,m=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=f+m*u,t[5]=d-x*u,t[9]=-a*l,t[2]=x-d*u,t[6]=m+f*u,t[10]=r*l}else if(e.order==="YXZ"){const d=l*c,f=l*h,m=u*c,x=u*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=r*u,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*c,f=l*h,m=u*c,x=u*h;t[0]=d-x*a,t[4]=-r*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=x-d*a,t[2]=-r*u,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*c,f=r*h,m=a*c,x=a*h;t[0]=l*c,t[4]=m*u-f,t[8]=d*u+x,t[1]=l*h,t[5]=x*u+d,t[9]=f*u-m,t[2]=-u,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*u,m=a*l,x=a*u;t[0]=l*c,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-u*c,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){const d=r*l,f=r*u,m=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+x,t[5]=r*c,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Nm)}lookAt(e,t,i){const s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),os.crossVectors(i,si),os.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),os.crossVectors(i,si)),os.normalize(),Sr.crossVectors(si,os),s[0]=os.x,s[4]=Sr.x,s[8]=si.x,s[1]=os.y,s[5]=Sr.y,s[9]=si.y,s[2]=os.z,s[6]=Sr.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],b=i[3],R=i[7],y=i[11],T=i[15],P=s[0],B=s[4],w=s[8],_=s[12],S=s[1],k=s[5],F=s[9],D=s[13],N=s[2],A=s[6],O=s[10],M=s[14],I=s[3],U=s[7],G=s[11],z=s[15];return o[0]=r*P+a*S+l*N+u*I,o[4]=r*B+a*k+l*A+u*U,o[8]=r*w+a*F+l*O+u*G,o[12]=r*_+a*D+l*M+u*z,o[1]=c*P+h*S+d*N+f*I,o[5]=c*B+h*k+d*A+f*U,o[9]=c*w+h*F+d*O+f*G,o[13]=c*_+h*D+d*M+f*z,o[2]=m*P+x*S+p*N+g*I,o[6]=m*B+x*k+p*A+g*U,o[10]=m*w+x*F+p*O+g*G,o[14]=m*_+x*D+p*M+g*z,o[3]=b*P+R*S+y*N+T*I,o[7]=b*B+R*k+y*A+T*U,o[11]=b*w+R*F+y*O+T*G,o[15]=b*_+R*D+y*M+T*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],b=l*f-u*d,R=a*f-u*h,y=a*d-l*h,T=r*f-u*c,P=r*d-l*c,B=r*h-a*c;return t*(x*b-p*R+g*y)-i*(m*b-p*T+g*P)+s*(m*R-x*T+g*B)-o*(m*y-x*P+p*B)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=t*a-i*r,R=t*l-s*r,y=t*u-o*r,T=i*l-s*a,P=i*u-o*a,B=s*u-o*l,w=c*x-h*m,_=c*p-d*m,S=c*g-f*m,k=h*p-d*x,F=h*g-f*x,D=d*g-f*p,N=b*D-R*F+y*k+T*S-P*_+B*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/N;return e[0]=(a*D-l*F+u*k)*A,e[1]=(s*F-i*D-o*k)*A,e[2]=(x*B-p*P+g*T)*A,e[3]=(d*P-h*B-f*T)*A,e[4]=(l*S-r*D-u*_)*A,e[5]=(t*D-s*S+o*_)*A,e[6]=(p*y-m*B-g*R)*A,e[7]=(c*B-d*y+f*R)*A,e[8]=(r*F-a*S+u*w)*A,e[9]=(i*S-t*F-o*w)*A,e[10]=(m*P-x*y+g*b)*A,e[11]=(h*y-c*P-f*b)*A,e[12]=(a*_-r*k-l*w)*A,e[13]=(t*k-i*_+s*w)*A,e[14]=(x*R-m*T-p*b)*A,e[15]=(c*T-h*R+d*b)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,x=r*c,p=r*h,g=a*h,b=l*u,R=l*c,y=l*h,T=i.x,P=i.y,B=i.z;return s[0]=(1-(x+g))*T,s[1]=(f+y)*T,s[2]=(m-R)*T,s[3]=0,s[4]=(f-y)*P,s[5]=(1-(d+g))*P,s[6]=(p+b)*P,s[7]=0,s[8]=(m+R)*B,s[9]=(p-b)*B,s[10]=(1-(d+x))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=ks.set(s[0],s[1],s[2]).length();const a=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();o<0&&(r=-r),mi.copy(this);const u=1/r,c=1/a,h=1/l;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Ni,l=!1){const u=this.elements,c=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,x;if(l)m=o/(r-o),x=r*o/(r-o);else if(a===Ni)m=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===sr)m=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ni,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,x;if(l)m=1/(r-o),x=r/(r-o);else if(a===Ni)m=-2/(r-o),x=-(r+o)/(r-o);else if(a===sr)m=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ks=new X,mi=new nn,Um=new X(0,0,0),Nm=new X(1,1,1),os=new X,Sr=new X,si=new X,Cd=new nn,Rd=new _o;class fs{constructor(e=0,t=0,i=0,s=fs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:St("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fs.DEFAULT_ORDER="XYZ";let ku=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Om=0;const Pd=new X,Bs=new _o,Gi=new nn,br=new X,To=new X,Fm=new X,km=new _o,Ld=new X(1,0,0),Dd=new X(0,1,0),Id=new X(0,0,1),Ud={type:"added"},Bm={type:"removed"},zs={type:"childadded",child:null},hl={type:"childremoved",child:null};class _n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new X,t=new fs,i=new _o,s=new X(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new wt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Ld,e)}rotateY(e){return this.rotateOnAxis(Dd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ld,e)}translateY(e){return this.translateOnAxis(Dd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?br.copy(e):br.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(To,br,this.up):Gi.lookAt(br,To,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),zs.child=e,this.dispatchEvent(zs),zs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_n.DEFAULT_UP=new X(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ft extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zm={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),g=this._getHandJoint(u,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},wr={h:0,s:0,l:0};function pl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ot.workingColorSpace){if(e=Ou(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=pl(r,o,e+1/3),this.g=pl(r,o,e),this.b=pl(r,o,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(o){o!==void 0&&parseFloat(o)<1&&St("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:St("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);St("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=Gf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):St("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Ot.workingToColorSpace(On.copy(this),e),Math.round(Ct(On.r*255,0,255))*65536+Math.round(Ct(On.g*255,0,255))*256+Math.round(Ct(On.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(On.copy(this),t);const i=On.r,s=On.g,o=On.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=gn){Ot.workingToColorSpace(On.copy(this),e);const t=On.r,i=On.g,s=On.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(wr);const i=Ko(rs.h,wr.h,t),s=Ko(rs.s,wr.s,t),o=Ko(rs.l,wr.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new et;et.NAMES=Gf;class Hm extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gi=new X,Vi=new X,ml=new X,Wi=new X,Hs=new X,Gs=new X,Nd=new X,gl=new X,vl=new X,_l=new X,xl=new Jt,yl=new Jt,Ml=new Jt;class hi{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){gi.subVectors(s,t),Vi.subVectors(i,t),ml.subVectors(e,t);const r=gi.dot(gi),a=gi.dot(Vi),l=gi.dot(ml),u=Vi.dot(Vi),c=Vi.dot(ml),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return xl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),xl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,i),Ml.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(xl,o.x),r.addScaledVector(yl,o.y),r.addScaledVector(Ml,o.z),r}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Vi.subVectors(e,t),gi.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),gi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;Hs.subVectors(s,i),Gs.subVectors(o,i),gl.subVectors(e,i);const l=Hs.dot(gl),u=Gs.dot(gl);if(l<=0&&u<=0)return t.copy(i);vl.subVectors(e,s);const c=Hs.dot(vl),h=Gs.dot(vl);if(c>=0&&h<=c)return t.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(Hs,r);_l.subVectors(e,o);const f=Hs.dot(_l),m=Gs.dot(_l);if(m>=0&&f<=m)return t.copy(o);const x=f*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Gs,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return Nd.subVectors(o,s),a=(h-c)/(h-c+(f-m)),t.copy(s).addScaledVector(Nd,a);const g=1/(p+x+d);return r=x*g,a=d*g,t.copy(i).addScaledVector(Hs,r).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,vi):vi.fromBufferAttribute(o,r),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Er.copy(i.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),Tr.subVectors(this.max,Ao),Vs.subVectors(e.a,Ao),Ws.subVectors(e.b,Ao),$s.subVectors(e.c,Ao),as.subVectors(Ws,Vs),ls.subVectors($s,Ws),gs.subVectors(Vs,$s);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-gs.z,gs.y,as.z,0,-as.x,ls.z,0,-ls.x,gs.z,0,-gs.x,-as.y,as.x,0,-ls.y,ls.x,0,-gs.y,gs.x,0];return!Sl(t,Vs,Ws,$s,Tr)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,Vs,Ws,$s,Tr))?!1:(Ar.crossVectors(as,ls),t=[Ar.x,Ar.y,Ar.z],Sl(t,Vs,Ws,$s,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new X,new X,new X,new X,new X,new X,new X,new X],vi=new X,Er=new bi,Vs=new X,Ws=new X,$s=new X,as=new X,ls=new X,gs=new X,Ao=new X,Tr=new X,Ar=new X,vs=new X;function Sl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){vs.fromArray(n,o);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),u=t.dot(vs),c=i.dot(vs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const mn=new X,Cr=new rt;let Gm=0;class ei extends Is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),o=Kt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Vf extends ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wf extends ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends ei{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Vm=new bi,Co=new X,bl=new X;class ur{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Vm.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);const t=Co.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Co,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(bl)),this.expandByPoint(Co.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Wm=0;const ci=new nn,wl=new _n,Xs=new X,oi=new bi,Ro=new bi,wn=new X;class hn extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lm(e)?Wf:Vf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new wt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&St("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(oi.min,Ro.min),oi.expandByPoint(wn),wn.addVectors(oi.max,Ro.max),oi.expandByPoint(wn)):(oi.expandByPoint(Ro.min),oi.expandByPoint(Ro.max))}oi.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)wn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)wn.fromBufferAttribute(a,u),l&&(Xs.fromBufferAttribute(e,u),wn.add(Xs)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new X,l[w]=new X;const u=new X,c=new X,h=new X,d=new rt,f=new rt,m=new rt,x=new X,p=new X;function g(w,_,S){u.fromBufferAttribute(i,w),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,S),d.fromBufferAttribute(o,w),f.fromBufferAttribute(o,_),m.fromBufferAttribute(o,S),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const k=1/(f.x*m.y-m.x*f.y);isFinite(k)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(k),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(k),a[w].add(x),a[_].add(x),a[S].add(x),l[w].add(p),l[_].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,_=b.length;w<_;++w){const S=b[w],k=S.start,F=S.count;for(let D=k,N=k+F;D<N;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const R=new X,y=new X,T=new X,P=new X;function B(w){T.fromBufferAttribute(s,w),P.copy(T);const _=a[w];R.copy(_),R.sub(T.multiplyScalar(T.dot(_))).normalize(),y.crossVectors(P,_);const k=y.dot(l[w])<0?-1:1;r.setXYZW(w,R.x,R.y,R.z,k)}for(let w=0,_=b.length;w<_;++w){const S=b[w],k=S.start,F=S.count;for(let D=k,N=k+F;D<N;D+=3)B(e.getX(D+0)),B(e.getX(D+1)),B(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,u=new X,c=new X,h=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new ei(d,c,h)}if(this.index===null)return St("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const o=e.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $f{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Gn=new X;class Oi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),o=Kt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new ei(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Oi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const El=new X,$m=new X,Xm=new wt;class ds{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=El.subVectors(i,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(El),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Xm.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let qm=0;class xo extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=qo,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Rf,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){St(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){St(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ds().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class rr extends xo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qs;const Po=new X,Ys=new X,Ks=new X,Zs=new rt,Lo=new rt,Xf=new nn,Rr=new X,Do=new X,Pr=new X,Od=new rt,Tl=new rt,Fd=new rt;class Aa extends _n{constructor(e=new rr){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $f(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new Oi(i,3,0,!1)),qs.setAttribute("uv",new Oi(i,2,3,!1))}this.geometry=qs,this.material=e,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Ks.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Lr(Rr.set(-.5,-.5,0),Ks,r,Ys,s,o),Lr(Do.set(.5,-.5,0),Ks,r,Ys,s,o),Lr(Pr.set(.5,.5,0),Ks,r,Ys,s,o),Od.set(0,0),Tl.set(1,0),Fd.set(1,1);let a=e.ray.intersectTriangle(Rr,Do,Pr,!1,Po);if(a===null&&(Lr(Do.set(-.5,.5,0),Ks,r,Ys,s,o),Tl.set(0,1),a=e.ray.intersectTriangle(Rr,Pr,Do,!1,Po),a===null))return;const l=e.ray.origin.distanceTo(Po);l<e.near||l>e.far||t.push({distance:l,point:Po.clone(),uv:hi.getInterpolation(Po,Rr,Do,Pr,Od,Tl,Fd,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Lr(n,e,t,i,s,o){Zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Lo.x=o*Zs.x-s*Zs.y,Lo.y=s*Zs.x+o*Zs.y):Lo.copy(Zs),n.copy(e),n.x+=Lo.x,n.y+=Lo.y,n.applyMatrix4(Xf)}const Xi=new X,Al=new X,Dr=new X,Ir=new X;class qf{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Al.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(Al);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Dr),a=Ir.dot(this.direction),l=-Ir.dot(Dr),u=Ir.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const x=1/c;h*=x,d*=x,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Al).addScaledVector(Dr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);const i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,m=t.x-r.x,x=t.y-r.y,p=t.z-r.z,g=i.x-r.x,b=i.y-r.y,R=i.z-r.z,y=Math.abs(l),T=Math.abs(u),P=Math.abs(c);let B,w,_,S,k,F,D,N,A,O,M,I;if(y>=T&&y>=P?(_=l,F=h,A=m,I=g,l>=0?(B=u,w=c,S=d,k=f,D=x,N=p,O=b,M=R):(B=c,w=u,S=f,k=d,D=p,N=x,O=R,M=b)):T>=P?(_=u,F=d,A=x,I=b,u>=0?(B=c,w=l,S=f,k=h,D=p,N=m,O=R,M=g):(B=l,w=c,S=h,k=f,D=m,N=p,O=g,M=R)):(_=c,F=f,A=p,I=R,c>=0?(B=l,w=u,S=h,k=d,D=m,N=x,O=g,M=b):(B=u,w=l,S=d,k=h,D=x,N=m,O=b,M=g)),_===0)return null;const U=B/_,G=w/_,z=1/_,oe=S-U*F,ue=k-G*F,_e=D-U*A,Pe=N-G*A,Ve=O-U*I,Y=M-G*I,j=Ve*Pe-Y*_e,Se=oe*Y-ue*Ve,Qe=_e*ue-Pe*oe;if(s){if(j<0||Se<0||Qe<0)return null}else if((j<0||Se<0||Qe<0)&&(j>0||Se>0||Qe>0))return null;const Fe=j+Se+Qe;if(Fe===0)return null;const _t=z*(j*F+Se*A+Qe*I);return(Fe>0?_t<0:_t>0)?null:this.at(_t/Fe,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fi extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kd=new nn,_s=new qf,Ur=new ur,Bd=new X,Nr=new X,Or=new X,Fr=new X,Cl=new X,kr=new X,zd=new X,Br=new X;class ft extends _n{constructor(e=new hn,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){kr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(Cl.fromBufferAttribute(h,e),r?kr.addScaledVector(Cl,c):kr.addScaledVector(Cl.sub(t),c))}t.add(kr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(o),_s.copy(e.ray).recast(e.near),!(Ur.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ur,Bd)===null||_s.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(kd.copy(o).invert(),_s.copy(e.ray).applyMatrix4(kd),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,T=R;y<T;y+=3){const P=a.getX(y),B=a.getX(y+1),w=a.getX(y+2);s=zr(this,g,e,i,u,c,h,P,B,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const b=a.getX(p),R=a.getX(p+1),y=a.getX(p+2);s=zr(this,r,e,i,u,c,h,b,R,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,T=R;y<T;y+=3){const P=y,B=y+1,w=y+2;s=zr(this,g,e,i,u,c,h,P,B,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const b=p,R=p+1,y=p+2;s=zr(this,r,e,i,u,c,h,b,R,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ym(n,e,t,i,s,o,r,a){let l;if(e.side===ti?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Cs,a),l===null)return null;Br.copy(a),Br.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Br);return u<t.near||u>t.far?null:{distance:u,point:Br.clone(),object:n}}function zr(n,e,t,i,s,o,r,a,l,u){n.getVertexPosition(a,Nr),n.getVertexPosition(l,Or),n.getVertexPosition(u,Fr);const c=Ym(n,e,t,i,Nr,Or,Fr,zd);if(c){const h=new X;hi.getBarycoord(zd,Nr,Or,Fr,h),s&&(c.uv=hi.getInterpolatedAttribute(s,a,l,u,h,new rt)),o&&(c.uv1=hi.getInterpolatedAttribute(o,a,l,u,h,new rt)),r&&(c.normal=hi.getInterpolatedAttribute(r,a,l,u,h,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new X,materialIndex:0};hi.getNormal(Nr,Or,Fr,d.normal),c.face=d,c.barycoord=h}return c}class Km extends Ln{constructor(e=null,t=1,i=1,s,o,r,a,l,u=Pn,c=Pn,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xs=new ur,Zm=new rt(.5,.5),Hr=new X;class Bu{constructor(e=new ds,t=new ds,i=new ds,s=new ds,o=new ds,r=new ds){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],x=o[9],p=o[10],g=o[11],b=o[12],R=o[13],y=o[14],T=o[15];if(s[0].setComponents(u-r,f-c,g-m,T-b).normalize(),s[1].setComponents(u+r,f+c,g+m,T+b).normalize(),s[2].setComponents(u+a,f+h,g+x,T+R).normalize(),s[3].setComponents(u-a,f-h,g-x,T-R).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(u-l,f-d,g-p,T-y).normalize();else if(s[4].setComponents(u-l,f-d,g-p,T-y).normalize(),t===Ni)s[5].setComponents(u+l,f+d,g+p,T+y).normalize();else if(t===sr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=Zm.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Hr.x=s.normal.x>0?e.max.x:e.min.x,Hr.y=s.normal.y>0?e.max.y:e.min.y,Hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yf extends Ln{constructor(e=[],t=Rs,i,s,o,r,a,l,u,c){super(e,t,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Us extends Ln{constructor(e,t,i,s,o,r,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ar extends Ln{constructor(e,t,i=Bi,s,o,r,a=Pn,l=Pn,u,c=ns,h=1){if(c!==ns&&c!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jm extends ar{constructor(e,t=Bi,i=Rs,s,o,r=Pn,a=Pn,l,u=ns){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kf extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends hn{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,r,o,0),m("z","y","x",1,-1,i,t,-e,r,o,1),m("x","z","y",1,1,e,i,t,s,r,2),m("x","z","y",1,-1,e,i,-t,s,r,3),m("x","y","z",1,-1,e,t,i,s,o,4),m("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2));function m(x,p,g,b,R,y,T,P,B,w,_){const S=y/B,k=T/w,F=y/2,D=T/2,N=P/2,A=B+1,O=w+1;let M=0,I=0;const U=new X;for(let G=0;G<O;G++){const z=G*k-D;for(let oe=0;oe<A;oe++){const ue=oe*S-F;U[x]=ue*b,U[p]=z*R,U[g]=N,u.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[g]=P>0?1:-1,c.push(U.x,U.y,U.z),h.push(oe/B),h.push(1-G/w),M+=1}}for(let G=0;G<w;G++)for(let z=0;z<B;z++){const oe=d+z+A*G,ue=d+z+A*(G+1),_e=d+(z+1)+A*(G+1),Pe=d+(z+1)+A*G;l.push(oe,ue,Pe),l.push(ue,_e,Pe),I+=6}a.addGroup(f,I,_),f+=I,d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zu extends hn{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=i*2+o,x=s+1,p=new X,g=new X;for(let b=0;b<=m;b++){let R=0,y=0,T=0,P=0;if(b<=i){const _=b/i,S=_*Math.PI/2;y=-c-e*Math.cos(S),T=e*Math.sin(S),P=-e*Math.cos(S),R=_*h}else if(b<=i+o){const _=(b-i)/o;y=-c+_*t,T=e,P=0,R=h+_*d}else{const _=(b-i-o)/i,S=_*Math.PI/2;y=c+e*Math.sin(S),T=e*Math.cos(S),P=e*Math.sin(S),R=h+d+_*h}const B=Math.max(0,Math.min(1,R/f));let w=0;b===0?w=.5/s:b===m&&(w=-.5/s);for(let _=0;_<=s;_++){const S=_/s,k=S*Math.PI*2,F=Math.sin(k),D=Math.cos(k);g.x=-T*D,g.y=y,g.z=T*F,a.push(g.x,g.y,g.z),p.set(-T*D,P,T*F),p.normalize(),l.push(p.x,p.y,p.z),u.push(S+w,B)}if(b>0){const _=(b-1)*x;for(let S=0;S<s;S++){const k=_+S,F=_+S+1,D=b*x+S,N=b*x+S+1;r.push(k,F,D),r.push(F,N,D)}}}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Hu extends hn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],u=new X,c=new rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kn extends hn{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const x=[],p=i/2;let g=0;b(),r===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function b(){const y=new X,T=new X;let P=0;const B=(t-e)/i;for(let w=0;w<=o;w++){const _=[],S=w/o,k=S*(t-e)+e;for(let F=0;F<=s;F++){const D=F/s,N=D*l+a,A=Math.sin(N),O=Math.cos(N);T.x=k*A,T.y=-S*i+p,T.z=k*O,h.push(T.x,T.y,T.z),y.set(A,B,O).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-S),_.push(m++)}x.push(_)}for(let w=0;w<s;w++)for(let _=0;_<o;_++){const S=x[_][w],k=x[_+1][w],F=x[_+1][w+1],D=x[_][w+1];(e>0||_!==0)&&(c.push(S,k,D),P+=3),(t>0||_!==o-1)&&(c.push(k,F,D),P+=3)}u.addGroup(g,P,0),g+=P}function R(y){const T=m,P=new rt,B=new X;let w=0;const _=y===!0?e:t,S=y===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),m++;const k=m;for(let F=0;F<=s;F++){const N=F/s*l+a,A=Math.cos(N),O=Math.sin(N);B.x=_*O,B.y=p*S,B.z=_*A,h.push(B.x,B.y,B.z),d.push(0,S,0),P.x=A*.5+.5,P.y=O*.5*S+.5,f.push(P.x,P.y),m++}for(let F=0;F<s;F++){const D=T+F,N=k+F;y===!0?c.push(N,N+1,D):c.push(N+1,N,D),w+=3}u.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ba extends hn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(o.slice(),3)),this.setAttribute("uv",new kt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const R=new X,y=new X,T=new X;for(let P=0;P<t.length;P+=3)f(t[P+0],R),f(t[P+1],y),f(t[P+2],T),l(R,y,T,b)}function l(b,R,y,T){const P=T+1,B=[];for(let w=0;w<=P;w++){B[w]=[];const _=b.clone().lerp(y,w/P),S=R.clone().lerp(y,w/P),k=P-w;for(let F=0;F<=k;F++)F===0&&w===P?B[w][F]=_:B[w][F]=_.clone().lerp(S,F/k)}for(let w=0;w<P;w++)for(let _=0;_<2*(P-w)-1;_++){const S=Math.floor(_/2);_%2===0?(d(B[w][S+1]),d(B[w+1][S]),d(B[w][S])):(d(B[w][S+1]),d(B[w+1][S+1]),d(B[w+1][S]))}}function u(b){const R=new X;for(let y=0;y<o.length;y+=3)R.x=o[y+0],R.y=o[y+1],R.z=o[y+2],R.normalize().multiplyScalar(b),o[y+0]=R.x,o[y+1]=R.y,o[y+2]=R.z}function c(){const b=new X;for(let R=0;R<o.length;R+=3){b.x=o[R+0],b.y=o[R+1],b.z=o[R+2];const y=p(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;r.push(y,1-T)}m(),h()}function h(){for(let b=0;b<r.length;b+=6){const R=r[b+0],y=r[b+2],T=r[b+4],P=Math.max(R,y,T),B=Math.min(R,y,T);P>.9&&B<.1&&(R<.2&&(r[b+0]+=1),y<.2&&(r[b+2]+=1),T<.2&&(r[b+4]+=1))}}function d(b){o.push(b.x,b.y,b.z)}function f(b,R){const y=b*3;R.x=e[y+0],R.y=e[y+1],R.z=e[y+2]}function m(){const b=new X,R=new X,y=new X,T=new X,P=new rt,B=new rt,w=new rt;for(let _=0,S=0;_<o.length;_+=9,S+=6){b.set(o[_+0],o[_+1],o[_+2]),R.set(o[_+3],o[_+4],o[_+5]),y.set(o[_+6],o[_+7],o[_+8]),P.set(r[S+0],r[S+1]),B.set(r[S+2],r[S+3]),w.set(r[S+4],r[S+5]),T.copy(b).add(R).add(y).divideScalar(3);const k=p(T);x(P,S+0,b,k),x(B,S+2,R,k),x(w,S+4,y,k)}}function x(b,R,y,T){T<0&&b.x===1&&(r[R]=b.x-1),y.x===0&&y.z===0&&(r[R]=T/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.vertices,e.indices,e.radius,e.detail)}}class Gu extends Ba{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gu(e.radius,e.detail)}}class Vu extends Ba{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vu(e.radius,e.detail)}}class zi extends hn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=e/a,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<c;g++){const b=g*d-r;for(let R=0;R<u;R++){const y=R*h-o;m.push(y,-b,0),x.push(0,0,1),p.push(R/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){const R=b+u*g,y=b+u*(g+1),T=b+1+u*(g+1),P=b+1+u*g;f.push(R,y,P),f.push(y,T,P)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wu extends hn{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/s,f=new X,m=new rt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let g=0;g<i;g++){const b=g+p,R=b,y=b+i+1,T=b+i+2,P=b+1;a.push(R,y,P),a.push(y,T,P)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Di extends hn{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new X,d=new X,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){const b=[],R=g/i,y=r+R*a,T=e*Math.cos(y),P=Math.sqrt(e*e-T*T);let B=0;g===0&&r===0?B=.5/t:g===i&&l===Math.PI&&(B=-.5/t);for(let w=0;w<=t;w++){const _=w/t,S=s+_*o;h.x=-P*Math.cos(S),h.y=T,h.z=P*Math.sin(S),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(_+B,1-R),b.push(u++)}c.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){const R=c[g][b+1],y=c[g][b],T=c[g+1][b],P=c[g+1][b+1];(g!==0||r>0)&&f.push(R,y,P),(g!==i-1||l<Math.PI)&&f.push(y,T,P)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _i extends hn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new X,f=new X,m=new X;for(let x=0;x<=i;x++){const p=r+x/i*a;for(let g=0;g<=s;g++){const b=g/s*o;f.x=(e+t*Math.cos(p))*Math.cos(b),f.y=(e+t*Math.cos(p))*Math.sin(b),f.z=t*Math.sin(p),u.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const g=(s+1)*x+p-1,b=(s+1)*(x-1)+p-1,R=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(g,b,y),l.push(b,R,y)}this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class jm extends hn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new X,o=new X;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,x=d+f;m<x;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),b=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,b),Hd(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),Hd(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new kt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Hd(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function go(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Gd(s))s.isRenderTargetTexture?(St("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){const e={};for(let t=0;t<n.length;t++){const i=go(n[t]);for(const s in i)e[s]=i[s]}return e}function Gd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const Ls={clone:go,merge:Wn};var eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jf extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wi extends xo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ng extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ig extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Rl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Vd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Vd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vd(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class sg{constructor(e,t,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const og=new sg;class $u{constructor(e){this.manager=e!==void 0?e:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}$u.DEFAULT_MATERIAL_NAME="__DEFAULT";const Js=new WeakMap;class rg extends $u{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=Rl.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let h=Js.get(r);h===void 0&&(h=[],Js.set(r,h)),h.push({onLoad:t,onError:s})}return r}const a=or("img");function l(){c(),t&&t(this);const h=Js.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Js.delete(this),o.manager.itemEnd(e)}function u(h){c(),s&&s(h),Rl.remove(`image:${e}`);const d=Js.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}Js.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Rl.add(`image:${e}`,a),o.manager.itemStart(e),a.src=e,a}}class ag extends $u{constructor(e){super(e)}load(e,t,i,s){const o=new Ln,r=new rg(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}}class za extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class lg extends za{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Pl=new nn,Wd=new X,$d=new X;class Xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bu,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pl,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gr=new X,Vr=new _o,Ti=new X;let jf=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gr,Vr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Vr,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Gr,Vr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Vr,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const cs=new X,Xd=new rt,qd=new rt;class Jn extends jf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cg extends Xu{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=mo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Qf extends za{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new cg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ug extends Xu{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ha extends za{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ug}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ga extends jf{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dg extends Xu{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yd extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new dg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class hg extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const js=-90,Qs=1;class fg extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(js,Qs,e,t);s.layers=this.layers,this.add(s);const o=new Jn(js,Qs,e,t);o.layers=this.layers,this.add(o);const r=new Jn(js,Qs,e,t);r.layers=this.layers,this.add(r);const a=new Jn(js,Qs,e,t);a.layers=this.layers,this.add(a);const l=new Jn(js,Qs,e,t);l.layers=this.layers,this.add(l);const u=new Jn(js,Qs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const u of t)this.remove(u);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class pg extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class mg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function gg(){this._document.hidden===!1&&this.reset()}class eu extends $f{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Kd=new nn;class vg{constructor(e,t,i=0,s=1/0){this.ray=new qf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ku,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):zt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(e,t=!0,i=[]){return tu(e,this,i,t),i.sort(Zd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)tu(e[s],this,i,t);return i.sort(Zd),i}}function Zd(n,e){return n.distance-e.distance}function tu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)tu(o[r],e,t,!0)}}class ep{static{ep.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}}const Jd=new X,Wr=new X,eo=new X,to=new X,Ll=new X,_g=new X,xg=new X;class yg{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Jd.subVectors(e,this.start),Wr.subVectors(this.end,this.start);const i=Wr.dot(Wr);if(i===0)return 0;let o=Wr.dot(Jd)/i;return t&&(o=Ct(o,0,1)),o}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=_g,i=xg){const s=10000000000000001e-32;let o,r;const a=this.start,l=e.start,u=this.end,c=e.end;eo.subVectors(u,a),to.subVectors(c,l),Ll.subVectors(a,l);const h=eo.dot(eo),d=to.dot(to),f=to.dot(Ll);if(h<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(h<=s)o=0,r=f/d,r=Ct(r,0,1);else{const m=eo.dot(Ll);if(d<=s)r=0,o=Ct(-m/h,0,1);else{const x=eo.dot(to),p=h*d-x*x;p!==0?o=Ct((x*f-m*d)/p,0,1):o=0,r=(x*o+f)/d,r<0?(r=0,o=Ct(-m/h,0,1)):r>1&&(r=1,o=Ct((x-m)/h,0,1))}}return t.copy(a).addScaledVector(eo,o),i.copy(l).addScaledVector(to,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function jd(n,e,t,i){const s=Mg(i);switch(t){case Of:return n*e;case kf:return n*e/s.components*s.byteLength;case Lu:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case Du:return n*e*2/s.components*s.byteLength;case Ff:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case Iu:return n*e*4/s.components*s.byteLength;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:case Tc:return Math.max(n,16)*Math.max(e,8)/4;case bc:case Ec:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Cc:case Pc:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Sa:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qc:case Yc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ba:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mg(n){switch(n){case ai:case Df:return{byteLength:1,components:1};case nr:case If:case zn:return{byteLength:2,components:1};case Ru:case Pu:return{byteLength:2,components:4};case Bi:case Cu:case Ui:return{byteLength:4,components:1};case Uf:case Nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mu}}));typeof window<"u"&&(window.__THREE__?St("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tp(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Sg(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const x=h[f];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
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
}`,dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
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
#endif`,Mv=`uniform sampler2D dfgLUT;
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
}`,Sv=`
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ev=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iv=`#if defined( USE_POINTS_UV )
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
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b_=`varying vec2 vUv;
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:bg,alphahash_pars_fragment:wg,alphamap_fragment:Eg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Rg,aomap_pars_fragment:Pg,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:Ig,beginnormal_vertex:Ug,bsdfs:Ng,iridescence_fragment:Og,bumpmap_pars_fragment:Fg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:$g,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:ov,fog_vertex:rv,fog_pars_vertex:av,fog_fragment:lv,fog_pars_fragment:cv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:dv,lights_lambert_fragment:hv,lights_lambert_pars_fragment:fv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:vv,lights_phong_fragment:_v,lights_phong_pars_fragment:xv,lights_physical_fragment:yv,lights_physical_pars_fragment:Mv,lights_fragment_begin:Sv,lights_fragment_maps:bv,lights_fragment_end:wv,lightprobes_pars_fragment:Ev,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Rv,map_fragment:Pv,map_pars_fragment:Lv,map_particle_fragment:Dv,map_particle_pars_fragment:Iv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Ov,morphcolor_vertex:Fv,morphnormal_vertex:kv,morphtarget_pars_vertex:Bv,morphtarget_vertex:zv,normal_fragment_begin:Hv,normal_fragment_maps:Gv,normal_pars_fragment:Vv,normal_pars_vertex:Wv,normal_vertex:$v,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:Zv,opaque_fragment:Jv,packing:jv,premultiplied_alpha_fragment:Qv,project_vertex:e_,dithering_fragment:t_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:h_,specularmap_fragment:f_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:v_,transmission_pars_fragment:__,uv_pars_fragment:x_,uv_pars_vertex:y_,uv_vertex:M_,worldpos_vertex:S_,background_vert:b_,background_frag:w_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:C_,depth_vert:R_,depth_frag:P_,distance_vert:L_,distance_frag:D_,equirect_vert:I_,equirect_frag:U_,linedashed_vert:N_,linedashed_frag:O_,meshbasic_vert:F_,meshbasic_frag:k_,meshlambert_vert:B_,meshlambert_frag:z_,meshmatcap_vert:H_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:$_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:K_,meshtoon_frag:Z_,points_vert:J_,points_frag:j_,shadow_vert:Q_,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},Ge={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},jn={basic:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Wn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Wn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new et(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Wn([Ge.points,Ge.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Wn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Wn([Ge.common,Ge.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Wn([Ge.sprite,Ge.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:Wn([Ge.common,Ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:Wn([Ge.lights,Ge.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};jn.physical={uniforms:Wn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const $r={r:0,b:0,g:0},i1=new nn,np=new wt;np.set(-1,0,0,0,1,0,0,0,1);function s1(n,e,t,i,s,o){const r=new et(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){const y=b.backgroundBlurriness>0;R=e.get(R,y)}return R}function m(b){let R=!1;const y=f(b);y===null?p(r,a):y&&y.isColor&&(p(y,1),R=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,R){const y=f(R);y&&(y.isCubeTexture||y.mapping===ka)?(u===void 0&&(u=new ft(new qn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:go(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(R.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(np),u.material.toneMapped=Ot.getTransfer(y.colorSpace)!==Yt,(c!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ft(new zi(2,2),new vn({name:"BackgroundMaterial",uniforms:go(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(y.colorSpace)!==Yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,R){b.getRGB($r,Zf(n)),t.buffers.color.setClear($r.r,$r.g,$r.b,R,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,R=1){r.set(b),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:m,addToRenderList:x,dispose:g}}function o1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(k,F,D,N,A){let O=!1;const M=h(k,N,D,F);o!==M&&(o=M,u(o.object)),O=f(k,N,D,A),O&&m(k,N,D,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,y(k,F,D,N),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return n.createVertexArray()}function u(k){return n.bindVertexArray(k)}function c(k){return n.deleteVertexArray(k)}function h(k,F,D,N){const A=N.wireframe===!0;let O=i[F.id];O===void 0&&(O={},i[F.id]=O);const M=k.isInstancedMesh===!0?k.id:0;let I=O[M];I===void 0&&(I={},O[M]=I);let U=I[D.id];U===void 0&&(U={},I[D.id]=U);let G=U[A];return G===void 0&&(G=d(l()),U[A]=G),G}function d(k){const F=[],D=[],N=[];for(let A=0;A<t;A++)F[A]=0,D[A]=0,N[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:N,object:k,attributes:{},index:null}}function f(k,F,D,N){const A=o.attributes,O=F.attributes;let M=0;const I=D.getAttributes();for(const U in I)if(I[U].location>=0){const z=A[U];let oe=O[U];if(oe===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(oe=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(oe=k.instanceColor)),z===void 0||z.attribute!==oe||oe&&z.data!==oe.data)return!0;M++}return o.attributesNum!==M||o.index!==N}function m(k,F,D,N){const A={},O=F.attributes;let M=0;const I=D.getAttributes();for(const U in I)if(I[U].location>=0){let z=O[U];z===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(z=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(z=k.instanceColor));const oe={};oe.attribute=z,z&&z.data&&(oe.data=z.data),A[U]=oe,M++}o.attributes=A,o.attributesNum=M,o.index=N}function x(){const k=o.newAttributes;for(let F=0,D=k.length;F<D;F++)k[F]=0}function p(k){g(k,0)}function g(k,F){const D=o.newAttributes,N=o.enabledAttributes,A=o.attributeDivisors;D[k]=1,N[k]===0&&(n.enableVertexAttribArray(k),N[k]=1),A[k]!==F&&(n.vertexAttribDivisor(k,F),A[k]=F)}function b(){const k=o.newAttributes,F=o.enabledAttributes;for(let D=0,N=F.length;D<N;D++)F[D]!==k[D]&&(n.disableVertexAttribArray(D),F[D]=0)}function R(k,F,D,N,A,O,M){M===!0?n.vertexAttribIPointer(k,F,D,A,O):n.vertexAttribPointer(k,F,D,N,A,O)}function y(k,F,D,N){x();const A=N.attributes,O=D.getAttributes(),M=F.defaultAttributeValues;for(const I in O){const U=O[I];if(U.location>=0){let G=A[I];if(G===void 0&&(I==="instanceMatrix"&&k.instanceMatrix&&(G=k.instanceMatrix),I==="instanceColor"&&k.instanceColor&&(G=k.instanceColor)),G!==void 0){const z=G.normalized,oe=G.itemSize,ue=e.get(G);if(ue===void 0)continue;const _e=ue.buffer,Pe=ue.type,Ve=ue.bytesPerElement,Y=Pe===n.INT||Pe===n.UNSIGNED_INT||G.gpuType===Cu;if(G.isInterleavedBufferAttribute){const j=G.data,Se=j.stride,Qe=G.offset;if(j.isInstancedInterleavedBuffer){for(let Fe=0;Fe<U.locationSize;Fe++)g(U.location+Fe,j.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Fe=0;Fe<U.locationSize;Fe++)p(U.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Fe=0;Fe<U.locationSize;Fe++)R(U.location+Fe,oe/U.locationSize,Pe,z,Se*Ve,(Qe+oe/U.locationSize*Fe)*Ve,Y)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)g(U.location+j,G.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<U.locationSize;j++)p(U.location+j);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let j=0;j<U.locationSize;j++)R(U.location+j,oe/U.locationSize,Pe,z,oe*Ve,oe/U.locationSize*j*Ve,Y)}}else if(M!==void 0){const z=M[I];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(U.location,z);break;case 3:n.vertexAttrib3fv(U.location,z);break;case 4:n.vertexAttrib4fv(U.location,z);break;default:n.vertexAttrib1fv(U.location,z)}}}}b()}function T(){_();for(const k in i){const F=i[k];for(const D in F){const N=F[D];for(const A in N){const O=N[A];for(const M in O)c(O[M].object),delete O[M];delete N[A]}}delete i[k]}}function P(k){if(i[k.id]===void 0)return;const F=i[k.id];for(const D in F){const N=F[D];for(const A in N){const O=N[A];for(const M in O)c(O[M].object),delete O[M];delete N[A]}}delete i[k.id]}function B(k){for(const F in i){const D=i[F];for(const N in D){const A=D[N];if(A[k.id]===void 0)continue;const O=A[k.id];for(const M in O)c(O[M].object),delete O[M];delete A[k.id]}}}function w(k){for(const F in i){const D=i[F],N=k.isInstancedMesh===!0?k.id:0,A=D[N];if(A!==void 0){for(const O in A){const M=A[O];for(const I in M)c(M[I].object),delete M[I];delete A[O]}delete D[N],Object.keys(D).length===0&&delete i[F]}}}function _(){S(),r=!0,o!==s&&(o=s,u(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function r1(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function a1(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(B){return!(B!==Mi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const w=B===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==ai&&B!==Ui&&!w&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(St("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&St("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:y,maxSamples:T,samples:P}}function l1(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new ds,a=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const b=o?0:i,R=b*4;let y=g.clippingState||null;l.value=y,y=c(m,d,R,f);for(let T=0;T!==R;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,f,m){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,y=f;R!==x;++R,y+=4)r.copy(h[R]).applyMatrix4(b,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const co=4,c1=6,u1=20,d1=256,Io=new Ga,Qd=new et;let Dl=null,Il=0,Ul=0,Nl=!1;const h1=new X,ys=new X;class eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=h1}=o;Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Il,Ul),this._renderer.xr.enabled=Nl,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:zn,format:Mi,colorSpace:wa,depthBuffer:!1},s=th(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=f1(o)),this._blurMaterial=m1(o,e,t),this._ggxMaterial=p1(o,e,t)}return s}_compileMaterial(e){const t=new ft(new hn,e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,i,s,o){const l=new Jn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Qd),h.toneMapping=ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new qn,new fi({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let g=!1;const b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,g=!0):(p.color.copy(Qd),g=!0);for(let R=0;R<6;R++){const y=R%3;y===0?(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):y===1?(l.up.set(0,0,u[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const T=this._cubeSize;no(s,y*T,R>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(x,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Rs||e.mapping===po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;no(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Io)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,x=this._sizeLods[i],p=3*x*(i>m-co?i-m+co:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,no(o,p,g,3*x,2*x),s.setRenderTarget(o),s.render(a,Io),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,no(e,p,g,3*x,2*x),s.setRenderTarget(e),s.render(a,Io)}_blur(e,t,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,r),this._blurPass(o,e,i,i,r)}_blurPass(e,t,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-co?s-this._lodMax+co:0),d=4*(this._cubeSize-c);no(t,h,d,3*c,2*c),r.setRenderTarget(t),r.render(l,Io)}}function f1(n){const e=[],t=[];let i=n;const s=n-co+1+c1;for(let o=0;o<s;o++){const r=Math.pow(2,i);e.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),x=new Float32Array(f*d*h);for(let g=0;g<h;g++){const b=g%3*2/3-1,R=g>2?0:-1,y=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];m.set(y,f*d*g);for(let T=0;T<d;T++){const P=c[T*2]*2-1,B=c[T*2+1]*2-1;g===0?ys.set(1,B,P):g===1?ys.set(-P,1,-B):g===2?ys.set(-P,B,1):g===3?ys.set(-1,B,-P):g===4?ys.set(-P,-1,B):ys.set(P,B,-1),ys.toArray(x,(g*d+T)*f)}}const p=new hn;p.setAttribute("position",new ei(m,f)),p.setAttribute("outputDirection",new ei(x,f)),t.push(new ft(p,null)),i>co&&i--}return{lodMeshes:t,sizeLods:e}}function th(n,e,t){const i=new Dn(n,e,t);return i.texture.mapping=ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function p1(n,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:d1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Va(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function m1(n,e,t){return new vn({name:"SphericalGaussianBlur",defines:{SAMPLES:u1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Va(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function nh(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Va(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function ih(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Va(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ip extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),o=new vn({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Fi});o.uniforms.tEquirect.value=t;const r=new ft(s,o),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=En),new fg(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function g1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===sl||f===ol)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new ip(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",u),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===sl||f===ol,x=f===Rs||f===po;if(m||x){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new eh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const b=d.image;return m&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new eh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===sl?d.mapping=Rs:f===ol&&(d.mapping=po),d}function l(d){let f=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function v1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ho("WebGLRenderer: "+i+" extension not supported."),s}}}function _1(n,e,t,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(e.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let x=0;if(m===void 0)return;if(f!==null){const b=f.array;x=f.version;for(let R=0,y=b.length;R<y;R+=3){const T=b[R+0],P=b[R+1],B=b[R+2];d.push(T,P,P,B,B,T)}}else{const b=m.array;x=m.version;for(let R=0,y=b.length/3-1;R<y;R+=3){const T=R+0,P=R+1,B=R+2;d.push(T,P,P,B,B,T)}}const p=new(m.count>=65535?Wf:Vf)(d,1);p.version=x;const g=o.get(h);g&&e.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function x1(n,e,t){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),t.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),t.update(d,i,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function y1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:zt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function M1(n,e,t){const i=new WeakMap,s=new Jt;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let _=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let R=0;f===!0&&(R=1),m===!0&&(R=2),x===!0&&(R=3);let y=a.attributes.position.count*R,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const P=new Float32Array(y*T*4*h),B=new Hf(P,y,T,h);B.type=Ui,B.needsUpdate=!0;const w=R*4;for(let S=0;S<h;S++){const k=p[S],F=g[S],D=b[S],N=y*T*4*S;for(let A=0;A<k.count;A++){const O=A*w;f===!0&&(s.fromBufferAttribute(k,A),P[N+O+0]=s.x,P[N+O+1]=s.y,P[N+O+2]=s.z,P[N+O+3]=0),m===!0&&(s.fromBufferAttribute(F,A),P[N+O+4]=s.x,P[N+O+5]=s.y,P[N+O+6]=s.z,P[N+O+7]=0),x===!0&&(s.fromBufferAttribute(D,A),P[N+O+8]=s.x,P[N+O+9]=s.y,P[N+O+10]=s.z,P[N+O+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:B,size:new rt(y,T)},i.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<u.length;x++)f+=u[x];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function S1(n,e,t,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=e.get(u,h);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const b1={[Su]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[wu]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[Tu]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function w1(n,e,t,i,s,o){const r=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new hn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const c=new Jf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,c),d=new Ga(-1,1,1,-1,0,1);let f=null,m=null,x=!1,p,g=null,b=[],R=!1;this.setSize=function(y,T){r.setSize(y,T),a!==null&&a.setSize(y,T),l!==null&&l.setSize(y,T);for(let P=0;P<b.length;P++){const B=b[P];B.setSize&&B.setSize(y,T)}},this.setEffects=function(y){b=y,R=b.length>0&&b[0].isRenderPass===!0;const T=r.width,P=r.height;b.length>0&&a===null&&(a=new Dn(T,P,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(T,P,{type:zn,depthBuffer:!1,stencilBuffer:!1}));for(let B=0;B<b.length;B++){const w=b[B];w.setSize&&w.setSize(T,P)}},this.begin=function(y,T){if(x||y.toneMapping===ki&&b.length===0)return!1;if(g=T,T!==null){const P=T.width,B=T.height;(r.width!==P||r.height!==B)&&this.setSize(P,B)}return R===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=ki,!0},this.hasRenderPass=function(){return R},this.end=function(y,T){y.toneMapping=p,x=!0;let P=r,B=a;for(let w=0;w<b.length;w++){const _=b[w];_.enabled!==!1&&(_.render(y,B,P,T),_.needsSwap!==!1&&(P=B,B=B===a?l:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,c.defines={},Ot.getTransfer(f)===Yt&&(c.defines.SRGB_TRANSFER="");const w=b1[m];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(g),y.render(h,d),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const sp=new Ln,nu=new ar(1,1),op=new Hf,rp=new Im,ap=new Yf,sh=[],oh=[],rh=new Float32Array(16),ah=new Float32Array(9),lh=new Float32Array(4);function yo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=sh[s];if(o===void 0&&(o=new Float32Array(s),sh[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wa(n,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function T1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function A1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function C1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function R1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,i))return;lh.set(i),n.uniformMatrix2fv(this.addr,!1,lh),bn(t,i)}}function P1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,i))return;ah.set(i),n.uniformMatrix3fv(this.addr,!1,ah),bn(t,i)}}function L1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,i))return;rh.set(i),n.uniformMatrix4fv(this.addr,!1,rh),bn(t,i)}}function D1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function I1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function U1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function N1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function O1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function F1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function k1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function B1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function z1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(nu.compareFunction=t.isReversedDepthBuffer()?Nu:Uu,o=nu):o=sp,t.setTexture2D(e||o,s)}function H1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rp,s)}function G1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ap,s)}function V1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||op,s)}function W1(n){switch(n){case 5126:return E1;case 35664:return T1;case 35665:return A1;case 35666:return C1;case 35674:return R1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return I1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return O1;case 36294:return F1;case 36295:return k1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return V1}}function $1(n,e){n.uniform1fv(this.addr,e)}function X1(n,e){const t=yo(e,this.size,2);n.uniform2fv(this.addr,t)}function q1(n,e){const t=yo(e,this.size,3);n.uniform3fv(this.addr,t)}function Y1(n,e){const t=yo(e,this.size,4);n.uniform4fv(this.addr,t)}function K1(n,e){const t=yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z1(n,e){const t=yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J1(n,e){const t=yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j1(n,e){n.uniform1iv(this.addr,e)}function Q1(n,e){n.uniform2iv(this.addr,e)}function ex(n,e){n.uniform3iv(this.addr,e)}function tx(n,e){n.uniform4iv(this.addr,e)}function nx(n,e){n.uniform1uiv(this.addr,e)}function ix(n,e){n.uniform2uiv(this.addr,e)}function sx(n,e){n.uniform3uiv(this.addr,e)}function ox(n,e){n.uniform4uiv(this.addr,e)}function rx(n,e,t){const i=this.cache,s=e.length,o=Wa(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=nu:r=sp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function ax(n,e,t){const i=this.cache,s=e.length,o=Wa(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||rp,o[r])}function lx(n,e,t){const i=this.cache,s=e.length,o=Wa(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||ap,o[r])}function cx(n,e,t){const i=this.cache,s=e.length,o=Wa(t,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||op,o[r])}function ux(n){switch(n){case 5126:return $1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return K1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}class dx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W1(t.type)}}class hx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}}class fx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Ol=/(\w+)(\])?(\[|\.)?/g;function ch(n,e){n.seq.push(e),n.map[e.id]=e}function px(n,e,t){const i=n.name,s=i.length;for(Ol.lastIndex=0;;){const o=Ol.exec(i),r=Ol.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){ch(t,u===void 0?new dx(a,n,e):new hx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new fx(a),ch(t,h)),t=h}}}class pa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);px(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function uh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mx=37297;let gx=0;function vx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const dh=new wt;function _x(n){Ot._getMatrix(dh,Ot.workingColorSpace,n);const e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case Ea:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return St("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+vx(n.getShaderSource(e),a)}else return o}function xx(n,e){const t=_x(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const yx={[Su]:"Linear",[bu]:"Reinhard",[wu]:"Cineon",[Fa]:"ACESFilmic",[Tu]:"AgX",[Au]:"Neutral",[Eu]:"Custom"};function Mx(n,e){const t=yx[e];return t===void 0?(St("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xr=new X;function Sx(){Ot.getLuminanceCoefficients(Xr);const n=Xr.x.toFixed(4),e=Xr.y.toFixed(4),t=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function wx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ex(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Vo(n){return n!==""}function fh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ph(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(Tx,Cx)}const Ax=new Map;function Cx(n,e){let t=Dt[e];if(t===void 0){const i=Ax.get(e);if(i!==void 0)t=Dt[i],St('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return iu(t)}const Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(n){return n.replace(Rx,Px)}function Px(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function gh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Lx={[Xo]:"SHADOWMAP_TYPE_PCF",[Go]:"SHADOWMAP_TYPE_VSM"};function Dx(n){return Lx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ix={[Rs]:"ENVMAP_TYPE_CUBE",[po]:"ENVMAP_TYPE_CUBE",[ka]:"ENVMAP_TYPE_CUBE_UV"};function Ux(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Ix[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Nx={[po]:"ENVMAP_MODE_REFRACTION"};function Ox(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fx={[Pf]:"ENVMAP_BLENDING_MULTIPLY",[Z0]:"ENVMAP_BLENDING_MIX",[J0]:"ENVMAP_BLENDING_ADD"};function kx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[n.combine]||"ENVMAP_BLENDING_NONE"}function Bx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zx(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Dx(t),u=Ux(t),c=Ox(t),h=kx(t),d=Bx(t),f=bx(t),m=wx(o),x=s.createProgram();let p,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vo).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(p=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Dt.tonemapping_pars_fragment:"",t.toneMapping!==ki?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,xx("linearToOutputTexel",t.outputColorSpace),Sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),r=iu(r),r=fh(r,t),r=ph(r,t),a=iu(a),a=fh(a,t),a=ph(a,t),r=mh(r),a=mh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const R=b+p+r,y=b+g+a,T=uh(s,s.VERTEX_SHADER,R),P=uh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function B(k){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(P)||"",A=F.trim(),O=D.trim(),M=N.trim();let I=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,P);else{const G=hh(s,T,"vertex"),z=hh(s,P,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+A+`
`+G+`
`+z)}else A!==""?St("WebGLProgram: Program Info Log:",A):(O===""||M==="")&&(U=!1);U&&(k.diagnostics={runnable:I,programLog:A,vertexShader:{log:O,prefix:p},fragmentShader:{log:M,prefix:g}})}s.deleteShader(T),s.deleteShader(P),w=new pa(s,x),_=Ex(s,x)}let w;this.getUniforms=function(){return w===void 0&&B(this),w};let _;this.getAttributes=function(){return _===void 0&&B(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,mx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=P,this}let Hx=0;class Gx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Vx(e),t.set(e,i)),i}}class Vx{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}}function Wx(n){return n===Ps||n===Sa||n===ba}function $x(n,e,t,i,s,o){const r=new ku,a=new Gx,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,_,S,k,F,D){const N=k.fog,A=F.geometry,O=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,M=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,I=e.get(w.envMap||O,M),U=I&&I.mapping===ka?I.image.height:null,G=f[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&St("WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,oe=z!==void 0?z.length:0;let ue=0;A.morphAttributes.position!==void 0&&(ue=1),A.morphAttributes.normal!==void 0&&(ue=2),A.morphAttributes.color!==void 0&&(ue=3);let _e,Pe,Ve,Y;if(G){const Gt=jn[G];_e=Gt.vertexShader,Pe=Gt.fragmentShader}else{_e=w.vertexShader,Pe=w.fragmentShader;const Gt=a.getVertexShaderStage(w),Ut=a.getFragmentShaderStage(w);a.update(w,Gt,Ut),Ve=Gt.id,Y=Ut.id}const j=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,Fe=F.isBatchedMesh===!0,_t=!!w.map,Vt=!!w.matcap,xt=!!I,Rt=!!w.aoMap,Wt=!!w.lightMap,bt=!!w.bumpMap&&w.wireframe===!1,yt=!!w.normalMap,jt=!!w.displacementMap,xn=!!w.emissiveMap,Xt=!!w.metalnessMap,Qt=!!w.roughnessMap,Z=w.anisotropy>0,on=w.clearcoat>0,Pt=w.dispersion>0,W=w.retroreflectivity>0,E=w.iridescence>0,ee=w.sheen>0,le=w.transmission>0,fe=Z&&!!w.anisotropyMap,Te=on&&!!w.clearcoatMap,ke=on&&!!w.clearcoatNormalMap,he=on&&!!w.clearcoatRoughnessMap,me=E&&!!w.iridescenceMap,De=E&&!!w.iridescenceThicknessMap,Je=ee&&!!w.sheenColorMap,Ie=ee&&!!w.sheenRoughnessMap,we=!!w.specularMap,tt=!!w.specularColorMap,ct=!!w.specularIntensityMap,ut=le&&!!w.transmissionMap,J=le&&!!w.thicknessMap,ze=!!w.gradientMap,ge=!!w.alphaMap,Be=w.alphaTest>0,$e=!!w.alphaHash,xe=!!w.extensions;let lt=ki;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=n.toneMapping);const je={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:_e,fragmentShader:Pe,defines:w.defines,customVertexShaderID:Ve,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:_t,matcap:Vt,envMap:xt,envMapMode:xt&&I.mapping,envMapCubeUVHeight:U,aoMap:Rt,lightMap:Wt,bumpMap:bt,normalMap:yt,displacementMap:jt,emissiveMap:xn,normalMapObjectSpace:yt&&w.normalMapType===em,normalMapTangentSpace:yt&&w.normalMapType===Qc,packedNormalMap:yt&&w.normalMapType===Qc&&Wx(w.normalMap.format),metalnessMap:Xt,roughnessMap:Qt,anisotropy:Z,anisotropyMap:fe,clearcoat:on,clearcoatMap:Te,clearcoatNormalMap:ke,clearcoatRoughnessMap:he,dispersion:Pt,retroreflection:W,iridescence:E,iridescenceMap:me,iridescenceThicknessMap:De,sheen:ee,sheenColorMap:Je,sheenRoughnessMap:Ie,specularMap:we,specularColorMap:tt,specularIntensityMap:ct,transmission:le,transmissionMap:ut,thicknessMap:J,gradientMap:ze,opaque:w.transparent===!1&&w.blending===qo&&w.alphaToCoverage===!1,alphaMap:ge,alphaTest:Be,alphaHash:$e,combine:w.combine,mapUv:_t&&m(w.map.channel),aoMapUv:Rt&&m(w.aoMap.channel),lightMapUv:Wt&&m(w.lightMap.channel),bumpMapUv:bt&&m(w.bumpMap.channel),normalMapUv:yt&&m(w.normalMap.channel),displacementMapUv:jt&&m(w.displacementMap.channel),emissiveMapUv:xn&&m(w.emissiveMap.channel),metalnessMapUv:Xt&&m(w.metalnessMap.channel),roughnessMapUv:Qt&&m(w.roughnessMap.channel),anisotropyMapUv:fe&&m(w.anisotropyMap.channel),clearcoatMapUv:Te&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:ke&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:De&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&m(w.sheenRoughnessMap.channel),specularMapUv:we&&m(w.specularMap.channel),specularColorMapUv:tt&&m(w.specularColorMap.channel),specularIntensityMapUv:ct&&m(w.specularIntensityMap.channel),transmissionMapUv:ut&&m(w.transmissionMap.channel),thicknessMapUv:J&&m(w.thicknessMap.channel),alphaMapUv:ge&&m(w.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(yt||Z),vertexNormals:!!A.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!A.attributes.uv&&(_t||ge),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||A.attributes.normal===void 0&&yt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:_t&&w.map.isVideoTexture===!0&&Ot.getTransfer(w.map.colorSpace)===Yt,decodeVideoTextureEmissive:xn&&w.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(w.emissiveMap.colorSpace)===Yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===di,flipSided:w.side===ti,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:xe&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&w.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const S in w.defines)_.push(S),_.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(g(_,w),b(_,w),_.push(n.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function g(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numSunLights),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numSunLightShadows),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function b(w,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),w.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),w.push(r.mask)}function R(w){const _=f[w.type];let S;if(_){const k=jn[_];S=Ls.clone(k.uniforms)}else S=w.uniforms;return S}function y(w,_){let S=c.get(_);return S!==void 0?++S.usedTimes:(S=new zx(n,_,w,s),u.push(S),c.set(_,S)),S}function T(w){if(--w.usedTimes===0){const _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),c.delete(w.cacheKey),w.destroy()}}function P(w){a.remove(w)}function B(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:R,acquireProgram:y,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:B}}function Xx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _h(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,p,g){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=r(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=g),e++,b}function l(d,f,m,x,p,g,b){b.reversedDepth===!0&&(p=-p);const R=a(d,f,m,x,p,g);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):t.push(R)}function u(d,f,m,x,p,g){const b=a(d,f,m,x,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function c(d,f){t.length>1&&t.sort(d||qx),i.length>1&&i.sort(f||vh),s.length>1&&s.sort(f||vh)}function h(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function Yx(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new _h,n.set(i,[r])):s>=o.length?(r=new _h,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new et};break;case"SpotLight":t={position:new X,direction:new X,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Zx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Jx=0;function jx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qx(n){const e=new Kx,t=Zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,o=new nn,r=new nn;function a(u){let c=0,h=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,b=0,R=0,y=0,T=0,P=0,B=0,w=0,_=0,S=0;u.sort(jx);for(let F=0,D=u.length;F<D;F++){const N=u[F],A=N.color,O=N.intensity,M=N.distance;let I=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ps?I=N.shadow.map.texture:I=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=A.r*O,h+=A.g*O,d+=A.b*O;else if(N.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(N.sh.coefficients[U],O);S++}else if(N.isSunLight){const U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const G=N.shadow,z=t.get(N);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=z,i.sunShadowMap[m]=I;const oe=G.getViewportCount();for(let ue=0;ue<oe;ue++)i.sunShadowMatrix[x+ue]=G.getMatrix(ue),i.sunShadowCascade[x+ue]=G._cascadeData[ue];x+=oe,m++}i.sun[f]=U,f++}else if(N.isDirectionalLight){const U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const G=N.shadow,z=t.get(N);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=N.shadow.matrix,T++}i.directional[p]=U,p++}else if(N.isSpotLight){const U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(A).multiplyScalar(O),U.distance=M,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[b]=U;const G=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,G.updateMatrices(N),N.castShadow&&_++),i.spotLightMatrix[b]=G.matrix,N.castShadow){const z=t.get(N);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.spotShadow[b]=z,i.spotShadowMap[b]=I,B++}b++}else if(N.isRectAreaLight){const U=e.get(N);U.color.copy(A).multiplyScalar(O),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=U,R++}else if(N.isPointLight){const U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){const G=N.shadow,z=t.get(N);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=N.shadow.matrix,P++}i.point[g]=U,g++}else if(N.isHemisphereLight){const U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(O),U.groundColor.copy(N.groundColor).multiplyScalar(O),i.hemi[y]=U,y++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const k=i.hash;(k.sunLength!==f||k.directionalLength!==p||k.pointLength!==g||k.spotLength!==b||k.rectAreaLength!==R||k.hemiLength!==y||k.numSunShadows!==m||k.numDirectionalShadows!==T||k.numPointShadows!==P||k.numSpotShadows!==B||k.numSpotMaps!==w||k.numLightProbes!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=R,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=B,i.spotShadowMap.length=B,i.spotLightMatrix.length=B+w-_,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,k.sunLength=f,k.directionalLength=p,k.pointLength=g,k.spotLength=b,k.rectAreaLength=R,k.hemiLength=y,k.numSunShadows=m,k.numDirectionalShadows=T,k.numPointShadows=P,k.numSpotShadows=B,k.numSpotMaps=w,k.numLightProbes=S,i.version=Jx++)}function l(u,c){let h=0,d=0,f=0,m=0,x=0,p=0;const g=c.matrixWorldInverse;for(let b=0,R=u.length;b<R;b++){const y=u[b];if(y.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),h++}else if(y.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function xh(n){const e=new Qx(n),t=[],i=[],s=[];function o(d){h.camera=d,t.length=0,i.length=0,s.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function ey(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new xh(n),e.set(s,[a])):o>=r.length?(a=new xh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`,iy=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],sy=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],yh=new nn,Uo=new X,Fl=new X;function oy(n,e,t){let i=new Bu;const s=new rt,o=new rt,r=new Jt,a=new ng,l=new ig,u={},c=t.maxTextureSize,h={[Cs]:ti,[ti]:Cs,[di]:di},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:ty,fragmentShader:ny}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ft(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let g=this.type;this.render=function(P,B,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===L0&&(St("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);const _=n.getRenderTarget(),S=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Fi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=g!==this.type;D&&B.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(A=>A.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,A=P.length;N<A;N++){const O=P[N],M=O.shadow;if(M===void 0){St("WebGLShadowMap:",O,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);const I=M.getFrameExtents();s.multiply(I),o.copy(M.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/I.x),s.x=o.x*I.x,M.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/I.y),s.y=o.y*I.y,M.mapSize.y=o.y));const U=n.state.buffers.depth.getReversed();if(M.camera._reversedDepth=U,M.map===null||D===!0){if(M.map!==null&&(M.map.depthTexture!==null&&(M.map.depthTexture.dispose(),M.map.depthTexture=null),M.map.dispose()),this.type===Go){if(O.isPointLight){St("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}M.map=new Dn(s.x,s.y,{format:Ps,type:zn,minFilter:En,magFilter:En,generateMipmaps:!1}),M.map.texture.name=O.name+".shadowMap",M.map.depthTexture=new ar(s.x,s.y,Ui),M.map.depthTexture.name=O.name+".shadowMapDepth",M.map.depthTexture.format=ns,M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=Pn,M.map.depthTexture.magFilter=Pn}else O.isPointLight?(M.map=new ip(s.x),M.map.depthTexture=new Jm(s.x,Bi)):(M.map=new Dn(s.x,s.y),M.map.depthTexture=new ar(s.x,s.y,Bi)),M.map.depthTexture.name=O.name+".shadowMap",M.map.depthTexture.format=ns,this.type===Xo?(M.map.depthTexture.compareFunction=U?Nu:Uu,M.map.depthTexture.minFilter=En,M.map.depthTexture.magFilter=En):(M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=Pn,M.map.depthTexture.magFilter=Pn);M.camera.updateProjectionMatrix()}M.map.isWebGLCubeRenderTarget!==!0&&(M.map.width!==s.x||M.map.height!==s.y)&&M.map.setSize(s.x,s.y);const G=M.map.isWebGLCubeRenderTarget?6:M.getViewportCount();O.isPointLight!==!0&&M.updateMatrices(O,w);for(let z=0;z<G;z++){const oe=M.getCamera(z);if(O.isPointLight){const ue=M.camera,_e=M.matrix,Pe=O.distance||ue.far;Pe!==ue.far&&(ue.far=Pe,ue.updateProjectionMatrix()),Uo.setFromMatrixPosition(O.matrixWorld),ue.position.copy(Uo),Fl.copy(ue.position),Fl.add(iy[z]),ue.up.copy(sy[z]),ue.lookAt(Fl),ue.updateMatrixWorld(),_e.makeTranslation(-Uo.x,-Uo.y,-Uo.z),yh.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),M._frustum.setFromProjectionMatrix(yh,ue.coordinateSystem,ue.reversedDepth)}if(M.map.isWebGLCubeRenderTarget)n.setRenderTarget(M.map,z),n.clear();else{z===0&&(n.setRenderTarget(M.map),n.clear());const ue=M.getViewport(z);r.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),F.viewport(r)}i=M.getFrustum(z),y(B,w,oe,O,this.type)}M.isPointLightShadow!==!0&&this.type===Go&&b(M,w),M.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(_,S,k)};function b(P,B){const w=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new Dn(s.x,s.y,{format:Ps,type:zn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(B,null,w,d,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(B,null,w,f,x,null)}function R(P,B,w,_){let S=null;const k=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)S=k;else if(S=w.isPointLight===!0?l:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const F=S.uuid,D=B.uuid;let N=u[F];N===void 0&&(N={},u[F]=N);let A=N[D];A===void 0&&(A=S.clone(),N[D]=A,B.addEventListener("dispose",T)),S=A}if(S.visible=B.visible,S.wireframe=B.wireframe,_===Go?S.side=B.shadowSide!==null?B.shadowSide:B.side:S.side=B.shadowSide!==null?B.shadowSide:h[B.side],S.alphaMap=B.alphaMap,S.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,S.map=B.map,S.clipShadows=B.clipShadows,S.clippingPlanes=B.clippingPlanes,S.clipIntersection=B.clipIntersection,S.displacementMap=B.displacementMap,S.displacementScale=B.displacementScale,S.displacementBias=B.displacementBias,S.wireframeLinewidth=B.wireframeLinewidth,S.linewidth=B.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=n.properties.get(S);F.light=w}return S}function y(P,B,w,_,S){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Go)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);const D=e.update(P),N=P.material;if(Array.isArray(N)){const A=D.groups;for(let O=0,M=A.length;O<M;O++){const I=A[O],U=N[I.materialIndex];if(U&&U.visible){const G=R(P,U,_,S);P.onBeforeShadow(n,P,B,w,D,G,I),n.renderBufferDirect(w,null,D,G,P,I),P.onAfterShadow(n,P,B,w,D,G,I)}}}else if(N.visible){const A=R(P,N,_,S);P.onBeforeShadow(n,P,B,w,D,A,null),n.renderBufferDirect(w,null,D,A,P,null),P.onAfterShadow(n,P,B,w,D,A,null)}}const F=P.children;for(let D=0,N=F.length;D<N;D++)y(F[D],B,w,_,S)}function T(P){P.target.removeEventListener("dispose",T);for(const w in u){const _=u[w],S=P.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}function ry(n,e){function t(){let J=!1;const ze=new Jt;let ge=null;const Be=new Jt(0,0,0,0);return{setMask:function($e){ge!==$e&&!J&&(n.colorMask($e,$e,$e,$e),ge=$e)},setLocked:function($e){J=$e},setClear:function($e,xe,lt,je,Gt){Gt===!0&&($e*=je,xe*=je,lt*=je),ze.set($e,xe,lt,je),Be.equals(ze)===!1&&(n.clearColor($e,xe,lt,je),Be.copy(ze))},reset:function(){J=!1,ge=null,Be.set(-1,0,0,0)}}}function i(){let J=!1,ze=!1,ge=null,Be=null,$e=null;return{setReversed:function(xe){if(ze!==xe){const lt=e.get("EXT_clip_control");xe?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ze=xe;const je=$e;$e=null,this.setClear(je)}},getReversed:function(){return ze},setTest:function(xe){xe?j(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(xe){ge!==xe&&!J&&(n.depthMask(xe),ge=xe)},setFunc:function(xe){if(ze&&(xe=dm[xe]),Be!==xe){switch(xe){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case vc:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case _c:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case yc:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=xe}},setLocked:function(xe){J=xe},setClear:function(xe){$e!==xe&&($e=xe,ze&&(xe=1-xe),n.clearDepth(xe))},reset:function(){J=!1,ge=null,Be=null,$e=null,ze=!1}}}function s(){let J=!1,ze=null,ge=null,Be=null,$e=null,xe=null,lt=null,je=null,Gt=null;return{setTest:function(Ut){J||(Ut?j(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(Ut){ze!==Ut&&!J&&(n.stencilMask(Ut),ze=Ut)},setFunc:function(Ut,In,Hn){(ge!==Ut||Be!==In||$e!==Hn)&&(n.stencilFunc(Ut,In,Hn),ge=Ut,Be=In,$e=Hn)},setOp:function(Ut,In,Hn){(xe!==Ut||lt!==In||je!==Hn)&&(n.stencilOp(Ut,In,Hn),xe=Ut,lt=In,je=Hn)},setLocked:function(Ut){J=Ut},setClear:function(Ut){Gt!==Ut&&(n.clearStencil(Ut),Gt=Ut)},reset:function(){J=!1,ze=null,ge=null,Be=null,$e=null,xe=null,lt=null,je=null,Gt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,R=null,y=null,T=null,P=null,B=null,w=new et(0,0,0),_=0,S=!1,k=null,F=null,D=null,N=null,A=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let M=!1,I=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(U)[1]),M=I>=1):U.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),M=I>=2);let G=null,z={};const oe=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),_e=new Jt().fromArray(oe),Pe=new Jt().fromArray(ue);function Ve(J,ze,ge,Be){const $e=new Uint8Array(4),xe=n.createTexture();n.bindTexture(J,xe),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<ge;lt++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(ze,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,$e):n.texImage2D(ze+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$e);return xe}const Y={};Y[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),j(n.DEPTH_TEST),r.setFunc(tr),bt(!1),yt(_d),j(n.CULL_FACE),Rt(Fi);function j(J){c[J]!==!0&&(n.enable(J),c[J]=!0)}function Se(J){c[J]!==!1&&(n.disable(J),c[J]=!1)}function Qe(J,ze){return d[J]!==ze?(n.bindFramebuffer(J,ze),d[J]=ze,J===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ze),J===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ze),!0):!1}function Fe(J,ze){let ge=m,Be=!1;if(J){ge=f.get(ze),ge===void 0&&(ge=[],f.set(ze,ge));const $e=J.textures;if(ge.length!==$e.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,lt=$e.length;xe<lt;xe++)ge[xe]=n.COLOR_ATTACHMENT0+xe;ge.length=$e.length,Be=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Be=!0);Be&&n.drawBuffers(ge)}function _t(J){return x!==J?(n.useProgram(J),x=J,!0):!1}const Vt={[ao]:n.FUNC_ADD,[I0]:n.FUNC_SUBTRACT,[U0]:n.FUNC_REVERSE_SUBTRACT};Vt[N0]=n.MIN,Vt[O0]=n.MAX;const xt={[F0]:n.ZERO,[k0]:n.ONE,[B0]:n.SRC_COLOR,[Cf]:n.SRC_ALPHA,[$0]:n.SRC_ALPHA_SATURATE,[V0]:n.DST_COLOR,[H0]:n.DST_ALPHA,[z0]:n.ONE_MINUS_SRC_COLOR,[Rf]:n.ONE_MINUS_SRC_ALPHA,[W0]:n.ONE_MINUS_DST_COLOR,[G0]:n.ONE_MINUS_DST_ALPHA,[X0]:n.CONSTANT_COLOR,[q0]:n.ONE_MINUS_CONSTANT_COLOR,[Y0]:n.CONSTANT_ALPHA,[K0]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(J,ze,ge,Be,$e,xe,lt,je,Gt,Ut){if(J===Fi){p===!0&&(Se(n.BLEND),p=!1);return}if(p===!1&&(j(n.BLEND),p=!0),J!==D0){if(J!==g||Ut!==S){if((b!==ao||T!==ao)&&(n.blendEquation(n.FUNC_ADD),b=ao,T=ao),Ut)switch(J){case qo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFunc(n.ONE,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",J);break}else switch(J){case qo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xd:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yd:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",J);break}R=null,y=null,P=null,B=null,w.set(0,0,0),_=0,g=J,S=Ut}return}$e=$e||ze,xe=xe||ge,lt=lt||Be,(ze!==b||$e!==T)&&(n.blendEquationSeparate(Vt[ze],Vt[$e]),b=ze,T=$e),(ge!==R||Be!==y||xe!==P||lt!==B)&&(n.blendFuncSeparate(xt[ge],xt[Be],xt[xe],xt[lt]),R=ge,y=Be,P=xe,B=lt),(je.equals(w)===!1||Gt!==_)&&(n.blendColor(je.r,je.g,je.b,Gt),w.copy(je),_=Gt),g=J,S=!1}function Wt(J,ze){J.side===di?Se(n.CULL_FACE):j(n.CULL_FACE);let ge=J.side===ti;ze&&(ge=!ge),bt(ge),J.blending===qo&&J.transparent===!1?Rt(Fi):Rt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),o.setMask(J.colorWrite);const Be=J.stencilWrite;a.setTest(Be),Be&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),xn(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(J){k!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),k=J)}function yt(J){J!==R0?(j(n.CULL_FACE),J!==F&&(J===_d?n.cullFace(n.BACK):J===P0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),F=J}function jt(J){J!==D&&(M&&n.lineWidth(J),D=J)}function xn(J,ze,ge){J?(j(n.POLYGON_OFFSET_FILL),(N!==ze||A!==ge)&&(N=ze,A=ge,r.getReversed()&&(ze=-ze),n.polygonOffset(ze,ge))):Se(n.POLYGON_OFFSET_FILL)}function Xt(J){J?j(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Qt(J){J===void 0&&(J=n.TEXTURE0+O-1),G!==J&&(n.activeTexture(J),G=J)}function Z(J,ze,ge){ge===void 0&&(G===null?ge=n.TEXTURE0+O-1:ge=G);let Be=z[ge];Be===void 0&&(Be={type:void 0,texture:void 0},z[ge]=Be),(Be.type!==J||Be.texture!==ze)&&(G!==ge&&(n.activeTexture(ge),G=ge),n.bindTexture(J,ze||Y[J]),Be.type=J,Be.texture=ze)}function on(){const J=z[G];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function E(){try{n.texSubImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function ee(){try{n.texSubImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function Te(){try{n.texStorage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function ke(){try{n.texStorage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function he(){try{n.texImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function me(){try{n.texImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function De(J){return h[J]!==void 0?h[J]:n.getParameter(J)}function Je(J,ze){h[J]!==ze&&(n.pixelStorei(J,ze),h[J]=ze)}function Ie(J){_e.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),_e.copy(J))}function we(J){Pe.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),Pe.copy(J))}function tt(J,ze){let ge=u.get(ze);ge===void 0&&(ge=new WeakMap,u.set(ze,ge));let Be=ge.get(J);Be===void 0&&(Be=n.getUniformBlockIndex(ze,J.name),ge.set(J,Be))}function ct(J,ze){const Be=u.get(ze).get(J);l.get(ze)!==Be&&(n.uniformBlockBinding(ze,Be,J.__bindingPointIndex),l.set(ze,Be))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},G=null,z={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,R=null,y=null,T=null,P=null,B=null,w=new et(0,0,0),_=0,S=!1,k=null,F=null,D=null,N=null,A=null,_e.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:j,disable:Se,bindFramebuffer:Qe,drawBuffers:Fe,useProgram:_t,setBlending:Rt,setMaterial:Wt,setFlipSided:bt,setCullFace:yt,setLineWidth:jt,setPolygonOffset:xn,setScissorTest:Xt,activeTexture:Qt,bindTexture:Z,unbindTexture:on,compressedTexImage2D:Pt,compressedTexImage3D:W,texImage2D:he,texImage3D:me,pixelStorei:Je,getParameter:De,updateUBOMapping:tt,uniformBlockBinding:ct,texStorage2D:Te,texStorage3D:ke,texSubImage2D:E,texSubImage3D:ee,compressedTexSubImage2D:le,compressedTexSubImage3D:fe,scissor:Ie,viewport:we,reset:ut}}function ay(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new rt,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(W,E){return m?new OffscreenCanvas(W,E):or("canvas")}function p(W,E,ee){let le=1;const fe=Pt(W);if((fe.width>ee||fe.height>ee)&&(le=ee/Math.max(fe.width,fe.height)),le<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const Te=Math.floor(le*fe.width),ke=Math.floor(le*fe.height);d===void 0&&(d=x(Te,ke));const he=E?x(Te,ke):d;return he.width=Te,he.height=ke,he.getContext("2d").drawImage(W,0,0,Te,ke),St("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Te+"x"+ke+")."),he}else return"data"in W&&St("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),W;return W}function g(W){return W.generateMipmaps}function b(W){n.generateMipmap(W)}function R(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(W,E,ee,le,fe,Te=!1){if(W!==null){if(n[W]!==void 0)return n[W];St("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let ke;le&&(ke=e.get("EXT_texture_norm16"),ke||St("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=E;if(E===n.RED&&(ee===n.FLOAT&&(he=n.R32F),ee===n.HALF_FLOAT&&(he=n.R16F),ee===n.UNSIGNED_BYTE&&(he=n.R8),ee===n.UNSIGNED_SHORT&&ke&&(he=ke.R16_EXT),ee===n.SHORT&&ke&&(he=ke.R16_SNORM_EXT)),E===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.R8UI),ee===n.UNSIGNED_SHORT&&(he=n.R16UI),ee===n.UNSIGNED_INT&&(he=n.R32UI),ee===n.BYTE&&(he=n.R8I),ee===n.SHORT&&(he=n.R16I),ee===n.INT&&(he=n.R32I)),E===n.RG&&(ee===n.FLOAT&&(he=n.RG32F),ee===n.HALF_FLOAT&&(he=n.RG16F),ee===n.UNSIGNED_BYTE&&(he=n.RG8),ee===n.UNSIGNED_SHORT&&ke&&(he=ke.RG16_EXT),ee===n.SHORT&&ke&&(he=ke.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RG8UI),ee===n.UNSIGNED_SHORT&&(he=n.RG16UI),ee===n.UNSIGNED_INT&&(he=n.RG32UI),ee===n.BYTE&&(he=n.RG8I),ee===n.SHORT&&(he=n.RG16I),ee===n.INT&&(he=n.RG32I)),E===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(he=n.RGB16UI),ee===n.UNSIGNED_INT&&(he=n.RGB32UI),ee===n.BYTE&&(he=n.RGB8I),ee===n.SHORT&&(he=n.RGB16I),ee===n.INT&&(he=n.RGB32I)),E===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),ee===n.UNSIGNED_INT&&(he=n.RGBA32UI),ee===n.BYTE&&(he=n.RGBA8I),ee===n.SHORT&&(he=n.RGBA16I),ee===n.INT&&(he=n.RGBA32I)),E===n.RGB&&(ee===n.UNSIGNED_SHORT&&ke&&(he=ke.RGB16_EXT),ee===n.SHORT&&ke&&(he=ke.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),E===n.RGBA){const me=Te?Ea:Ot.getTransfer(fe);ee===n.FLOAT&&(he=n.RGBA32F),ee===n.HALF_FLOAT&&(he=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(he=me===Yt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&ke&&(he=ke.RGBA16_EXT),ee===n.SHORT&&ke&&(he=ke.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function T(W,E){let ee;return W?E===null||E===Bi||E===ir?ee=n.DEPTH24_STENCIL8:E===Ui?ee=n.DEPTH32F_STENCIL8:E===nr&&(ee=n.DEPTH24_STENCIL8,St("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bi||E===ir?ee=n.DEPTH_COMPONENT24:E===Ui?ee=n.DEPTH_COMPONENT32F:E===nr&&(ee=n.DEPTH_COMPONENT16),ee}function P(W,E){return g(W)===!0||W.isFramebufferTexture&&W.minFilter!==Pn&&W.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?E.mipmaps.length:1}function B(W){const E=W.target;E.removeEventListener("dispose",B),_(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&h.delete(E)}function w(W){const E=W.target;E.removeEventListener("dispose",w),k(E)}function _(W){const E=i.get(W);if(E.__webglInit===void 0)return;const ee=W.source,le=f.get(ee);if(le){const fe=le[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(W),Object.keys(le).length===0&&f.delete(ee)}i.remove(W)}function S(W){const E=i.get(W);n.deleteTexture(E.__webglTexture);const ee=W.source,le=f.get(ee);delete le[E.__cacheKey],r.memory.textures--}function k(W){const E=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let fe=0;fe<E.__webglFramebuffer[le].length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[le][fe]);else n.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)n.deleteFramebuffer(E.__webglFramebuffer[le]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ee=W.textures;for(let le=0,fe=ee.length;le<fe;le++){const Te=i.get(ee[le]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),r.memory.textures--),i.remove(ee[le])}i.remove(W)}let F=0;function D(){F=0}function N(){return F}function A(W){F=W}function O(){const W=F;return W>=s.maxTextures&&St("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,W}function M(W){const E=[];return E.push(W.wrapS),E.push(W.wrapT),E.push(W.wrapR||0),E.push(W.magFilter),E.push(W.minFilter),E.push(W.anisotropy),E.push(W.internalFormat),E.push(W.format),E.push(W.type),E.push(W.generateMipmaps),E.push(W.premultiplyAlpha),E.push(W.flipY),E.push(W.unpackAlignment),E.push(W.colorSpace),E.join()}function I(W,E){const ee=i.get(W);if(W.isVideoTexture&&Z(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ee.__version!==W.version){const le=W.image;if(le===null)St("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)St("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(ee,W,E);return}}else W.isExternalTexture&&(ee.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+E)}function U(W,E){const ee=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ee.__version!==W.version){Se(ee,W,E);return}else W.isExternalTexture&&(ee.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+E)}function G(W,E){const ee=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ee.__version!==W.version){Se(ee,W,E);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+E)}function z(W,E){const ee=i.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&ee.__version!==W.version){Qe(ee,W,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+E)}const oe={[Ma]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},ue={[Pn]:n.NEAREST,[j0]:n.NEAREST_MIPMAP_NEAREST,[Mr]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},_e={[nm]:n.NEVER,[am]:n.ALWAYS,[im]:n.LESS,[Uu]:n.LEQUAL,[sm]:n.EQUAL,[Nu]:n.GEQUAL,[om]:n.GREATER,[rm]:n.NOTEQUAL};function Pe(W,E){if(E.type===Ui&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===En||E.magFilter===rl||E.magFilter===Mr||E.magFilter===Es||E.minFilter===En||E.minFilter===rl||E.minFilter===Mr||E.minFilter===Es)&&St("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,oe[E.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,oe[E.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,oe[E.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,ue[E.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==Mr&&E.minFilter!==Es||E.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(W,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ve(W,E){let ee=!1;W.__webglInit===void 0&&(W.__webglInit=!0,E.addEventListener("dispose",B));const le=E.source;let fe=f.get(le);fe===void 0&&(fe={},f.set(le,fe));const Te=M(E);if(Te!==W.__cacheKey){fe[Te]===void 0&&(fe[Te]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ee=!0),fe[Te].usedTimes++;const ke=fe[W.__cacheKey];ke!==void 0&&(fe[W.__cacheKey].usedTimes--,ke.usedTimes===0&&S(E)),W.__cacheKey=Te,W.__webglTexture=fe[Te].texture}return ee}function Y(W,E,ee){return Math.floor(Math.floor(W/ee)/E)}function j(W,E,ee,le){const Te=W.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,ee,le,E.data);else{Te.sort((Je,Ie)=>Je.start-Ie.start);let ke=0;for(let Je=1;Je<Te.length;Je++){const Ie=Te[ke],we=Te[Je],tt=Ie.start+Ie.count,ct=Y(we.start,E.width,4),ut=Y(Ie.start,E.width,4);we.start<=tt+1&&ct===ut&&Y(we.start+we.count-1,E.width,4)===ct?Ie.count=Math.max(Ie.count,we.start+we.count-Ie.start):(++ke,Te[ke]=we)}Te.length=ke+1;const he=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Je=0,Ie=Te.length;Je<Ie;Je++){const we=Te[Je],tt=Math.floor(we.start/4),ct=Math.ceil(we.count/4),ut=tt%E.width,J=Math.floor(tt/E.width),ze=ct,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,ut,J,ze,ge,ee,le,E.data)}W.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function Se(W,E,ee){let le=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=n.TEXTURE_3D);const fe=Ve(W,E),Te=E.source;t.bindTexture(le,W.__webglTexture,n.TEXTURE0+ee);const ke=i.get(Te);if(Te.version!==ke.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ge=Ot.getPrimaries(Ot.workingColorSpace),Be=E.colorSpace===hs?null:Ot.getPrimaries(E.colorSpace),$e=E.colorSpace===hs||ge===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let me=p(E.image,!1,s.maxTextureSize);me=on(E,me);const De=o.convert(E.format,E.colorSpace),Je=o.convert(E.type);let Ie=y(E.internalFormat,De,Je,E.normalized,E.colorSpace,E.isVideoTexture);Pe(le,E);let we;const tt=E.mipmaps,ct=E.isVideoTexture!==!0,ut=ke.__version===void 0||fe===!0,J=Te.dataReady,ze=P(E,me);if(E.isDepthTexture)Ie=T(E.format===Ts,E.type),ut&&(ct?t.texStorage2D(n.TEXTURE_2D,1,Ie,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ie,me.width,me.height,0,De,Je,null));else if(E.isDataTexture)if(tt.length>0){ct&&ut&&t.texStorage2D(n.TEXTURE_2D,ze,Ie,tt[0].width,tt[0].height);for(let ge=0,Be=tt.length;ge<Be;ge++)we=tt[ge],ct?J&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,we.width,we.height,De,Je,we.data):t.texImage2D(n.TEXTURE_2D,ge,Ie,we.width,we.height,0,De,Je,we.data);E.generateMipmaps=!1}else ct?(ut&&t.texStorage2D(n.TEXTURE_2D,ze,Ie,me.width,me.height),J&&j(E,me,De,Je)):t.texImage2D(n.TEXTURE_2D,0,Ie,me.width,me.height,0,De,Je,me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ie,tt[0].width,tt[0].height,me.depth);for(let ge=0,Be=tt.length;ge<Be;ge++)if(we=tt[ge],E.format!==Mi)if(De!==null)if(ct){if(J)if(E.layerUpdates.size>0){const $e=jd(we.width,we.height,E.format,E.type);for(const xe of E.layerUpdates){const lt=we.data.subarray(xe*$e/we.data.BYTES_PER_ELEMENT,(xe+1)*$e/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,xe,we.width,we.height,1,De,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,we.width,we.height,me.depth,De,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Ie,we.width,we.height,me.depth,0,we.data,0,0);else St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,we.width,we.height,me.depth,De,Je,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Ie,we.width,we.height,me.depth,0,De,Je,we.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ct&&ut&&t.texStorage2D(n.TEXTURE_2D,ze,Ie,tt[0].width,tt[0].height);for(let ge=0,Be=tt.length;ge<Be;ge++)we=tt[ge],E.format!==Mi?De!==null?ct?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,we.width,we.height,De,we.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Ie,we.width,we.height,0,we.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?J&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,we.width,we.height,De,Je,we.data):t.texImage2D(n.TEXTURE_2D,ge,Ie,we.width,we.height,0,De,Je,we.data)}else if(E.isDataArrayTexture)if(ct){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ie,me.width,me.height,me.depth),J)if(E.layerUpdates.size>0){const ge=jd(me.width,me.height,E.format,E.type);for(const Be of E.layerUpdates){const $e=me.data.subarray(Be*ge/me.data.BYTES_PER_ELEMENT,(Be+1)*ge/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,me.width,me.height,1,De,Je,$e)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,De,Je,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,me.width,me.height,me.depth,0,De,Je,me.data);else if(E.isData3DTexture)ct?(ut&&t.texStorage3D(n.TEXTURE_3D,ze,Ie,me.width,me.height,me.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,De,Je,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,me.width,me.height,me.depth,0,De,Je,me.data);else if(E.isFramebufferTexture){if(ut)if(ct)t.texStorage2D(n.TEXTURE_2D,ze,Ie,me.width,me.height);else{let ge=me.width,Be=me.height;for(let $e=0;$e<ze;$e++)t.texImage2D(n.TEXTURE_2D,$e,Ie,ge,Be,0,De,Je,null),ge>>=1,Be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const ge=n.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),me.parentNode!==ge){ge.appendChild(me),h.add(E),ge.onpaint=Be=>{const $e=Be.changedElements;for(const xe of h)$e.includes(xe.image)&&(xe.needsUpdate=!0)},ge.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{const $e=n.RGBA,xe=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,xe,lt,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(ct&&ut){const ge=Pt(tt[0]);t.texStorage2D(n.TEXTURE_2D,ze,Ie,ge.width,ge.height)}for(let ge=0,Be=tt.length;ge<Be;ge++)we=tt[ge],ct?J&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,De,Je,we):t.texImage2D(n.TEXTURE_2D,ge,Ie,De,Je,we);E.generateMipmaps=!1}else if(ct){if(ut){const ge=Pt(me);t.texStorage2D(n.TEXTURE_2D,ze,Ie,ge.width,ge.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,Je,me)}else t.texImage2D(n.TEXTURE_2D,0,Ie,De,Je,me);g(E)&&b(le),ke.__version=Te.version,E.onUpdate&&E.onUpdate(E)}W.__version=E.version}function Qe(W,E,ee){if(E.image.length!==6)return;const le=Ve(W,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+ee);const Te=i.get(fe);if(fe.version!==Te.__version||le===!0){t.activeTexture(n.TEXTURE0+ee);const ke=Ot.getPrimaries(Ot.workingColorSpace),he=E.colorSpace===hs?null:Ot.getPrimaries(E.colorSpace),me=E.colorSpace===hs||ke===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const De=E.isCompressedTexture||E.image[0].isCompressedTexture,Je=E.image[0]&&E.image[0].isDataTexture,Ie=[];for(let xe=0;xe<6;xe++)!De&&!Je?Ie[xe]=p(E.image[xe],!0,s.maxCubemapSize):Ie[xe]=Je?E.image[xe].image:E.image[xe],Ie[xe]=on(E,Ie[xe]);const we=Ie[0],tt=o.convert(E.format,E.colorSpace),ct=o.convert(E.type),ut=y(E.internalFormat,tt,ct,E.normalized,E.colorSpace),J=E.isVideoTexture!==!0,ze=Te.__version===void 0||le===!0,ge=fe.dataReady;let Be=P(E,we);Pe(n.TEXTURE_CUBE_MAP,E);let $e;if(De){J&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ut,we.width,we.height);for(let xe=0;xe<6;xe++){$e=Ie[xe].mipmaps;for(let lt=0;lt<$e.length;lt++){const je=$e[lt];E.format!==Mi?tt!==null?J?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,0,0,je.width,je.height,tt,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,ut,je.width,je.height,0,je.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,0,0,je.width,je.height,tt,ct,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,ut,je.width,je.height,0,tt,ct,je.data)}}}else{if($e=E.mipmaps,J&&ze){$e.length>0&&Be++;const xe=Pt(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ut,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Je){J?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ie[xe].width,Ie[xe].height,tt,ct,Ie[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ut,Ie[xe].width,Ie[xe].height,0,tt,ct,Ie[xe].data);for(let lt=0;lt<$e.length;lt++){const Gt=$e[lt].image[xe].image;J?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,0,0,Gt.width,Gt.height,tt,ct,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,ut,Gt.width,Gt.height,0,tt,ct,Gt.data)}}else{J?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,tt,ct,Ie[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ut,tt,ct,Ie[xe]);for(let lt=0;lt<$e.length;lt++){const je=$e[lt];J?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,0,0,tt,ct,je.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,ut,tt,ct,je.image[xe])}}}g(E)&&b(n.TEXTURE_CUBE_MAP),Te.__version=fe.version,E.onUpdate&&E.onUpdate(E)}W.__version=E.version}function Fe(W,E,ee,le,fe,Te){const ke=o.convert(ee.format,ee.colorSpace),he=o.convert(ee.type),me=y(ee.internalFormat,ke,he,ee.normalized,ee.colorSpace),De=i.get(E),Je=i.get(ee);if(Je.__renderTarget=E,!De.__hasExternalTextures){const Ie=Math.max(1,E.width>>Te),we=Math.max(1,E.height>>Te);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Te,me,Ie,we,E.depth,0,ke,he,null):t.texImage2D(fe,Te,me,Ie,we,0,ke,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,W),Qt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,fe,Je.__webglTexture,0,Xt(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,fe,Je.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(W,E,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,W),E.depthBuffer){const le=E.depthTexture,fe=le&&le.isDepthTexture?le.type:null,Te=T(E.stencilBuffer,fe),ke=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Qt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(E),Te,E.width,E.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(E),Te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Te,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,W)}else{const le=E.textures;for(let fe=0;fe<le.length;fe++){const Te=le[fe],ke=o.convert(Te.format,Te.colorSpace),he=o.convert(Te.type),me=y(Te.internalFormat,ke,he,Te.normalized,Te.colorSpace);Qt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(E),me,E.width,E.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(E),me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(W,E,ee){const le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,W),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(E.depthTexture);if(fe.__renderTarget=E,(!fe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),le){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,E.depthTexture.addEventListener("dispose",B)),fe.__webglTexture===void 0){fe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,E.depthTexture);const De=o.convert(E.depthTexture.format),Je=o.convert(E.depthTexture.type);let Ie;E.depthTexture.format===ns?Ie=n.DEPTH_COMPONENT24:E.depthTexture.format===Ts&&(Ie=n.DEPTH24_STENCIL8);for(let we=0;we<6;we++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ie,E.width,E.height,0,De,Je,null)}}else I(E.depthTexture,0);const Te=fe.__webglTexture,ke=Xt(E),he=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,me=E.depthTexture.format===Ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ns)Qt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,he,Te,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,me,he,Te,0);else if(E.depthTexture.format===Ts)Qt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,he,Te,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,me,he,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(W){const E=i.get(W),ee=W.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==W.depthTexture){const le=W.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",fe)};le.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=le}if(W.depthTexture&&!E.__autoAllocateDepthBuffer)if(ee)for(let le=0;le<6;le++)Vt(E.__webglFramebuffer[le],W,le);else{const le=W.texture.mipmaps;le&&le.length>0?Vt(E.__webglFramebuffer[0],W,0):Vt(E.__webglFramebuffer,W,0)}else if(ee){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=n.createRenderbuffer(),_t(E.__webglDepthbuffer[le],W,!1);else{const fe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=E.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Te)}}else{const le=W.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),_t(E.__webglDepthbuffer,W,!1);else{const fe=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(W,E,ee){const le=i.get(W);E!==void 0&&Fe(le.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&xt(W)}function Wt(W){const E=W.texture,ee=i.get(W),le=i.get(E);W.addEventListener("dispose",w);const fe=W.textures,Te=W.isWebGLCubeRenderTarget===!0,ke=fe.length>1;if(ke||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=E.version,r.memory.textures++),Te){ee.__webglFramebuffer=[];for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[he]=[];for(let me=0;me<E.mipmaps.length;me++)ee.__webglFramebuffer[he][me]=n.createFramebuffer()}else ee.__webglFramebuffer[he]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let he=0;he<E.mipmaps.length;he++)ee.__webglFramebuffer[he]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(ke)for(let he=0,me=fe.length;he<me;he++){const De=i.get(fe[he]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),r.memory.textures++)}if(W.samples>0&&Qt(W)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let he=0;he<fe.length;he++){const me=fe[he];ee.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[he]);const De=o.convert(me.format,me.colorSpace),Je=o.convert(me.type),Ie=y(me.internalFormat,De,Je,me.normalized,me.colorSpace,W.isXRRenderTarget===!0),we=Xt(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Ie,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ee.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(ee.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,E);for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0)for(let me=0;me<E.mipmaps.length;me++)Fe(ee.__webglFramebuffer[he][me],W,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else Fe(ee.__webglFramebuffer[he],W,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(E)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let he=0,me=fe.length;he<me;he++){const De=fe[he],Je=i.get(De);let Ie=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Ie=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ie,Je.__webglTexture),Pe(Ie,De),Fe(ee.__webglFramebuffer,W,De,n.COLOR_ATTACHMENT0+he,Ie,0),g(De)&&b(Ie)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(he=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,le.__webglTexture),Pe(he,E),E.mipmaps&&E.mipmaps.length>0)for(let me=0;me<E.mipmaps.length;me++)Fe(ee.__webglFramebuffer[me],W,E,n.COLOR_ATTACHMENT0,he,me);else Fe(ee.__webglFramebuffer,W,E,n.COLOR_ATTACHMENT0,he,0);g(E)&&b(he),t.unbindTexture()}W.depthBuffer&&xt(W)}function bt(W){const E=W.textures;for(let ee=0,le=E.length;ee<le;ee++){const fe=E[ee];if(g(fe)){const Te=R(W),ke=i.get(fe).__webglTexture;t.bindTexture(Te,ke),b(Te),t.unbindTexture()}}}const yt=[],jt=[];function xn(W){if(W.samples>0){if(Qt(W)===!1){const E=W.textures,ee=W.width,le=W.height;let fe=n.COLOR_BUFFER_BIT;const Te=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(W),he=E.length>1;if(he)for(let De=0;De<E.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const me=W.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let De=0;De<E.length;De++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);const Je=i.get(E[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,ee,le,0,0,ee,le,fe,n.NEAREST),l===!0&&(yt.length=0,jt.length=0,yt.push(n.COLOR_ATTACHMENT0+De),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(yt.push(Te),jt.push(Te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,jt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<E.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,ke.__webglColorRenderbuffer[De]);const Je=i.get(E[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){const E=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Xt(W){return Math.min(s.maxSamples,W.samples)}function Qt(W){const E=i.get(W);return W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Z(W){const E=r.render.frame;c.get(W)!==E&&(c.set(W,E),W.update())}function on(W,E){const ee=W.colorSpace,le=W.format,fe=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ee!==wa&&ee!==hs&&(Ot.getTransfer(ee)===Yt?(le!==Mi||fe!==ai)&&St("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",ee)),E}function Pt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(u.width=W.naturalWidth||W.width,u.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(u.width=W.displayWidth,u.height=W.displayHeight):(u.width=W.width,u.height=W.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.getTextureUnits=N,this.setTextureUnits=A,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=Rt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ly(n,e){function t(i,s=hs){let o;const r=Ot.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Df)return n.BYTE;if(i===If)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===Cu)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Of)return n.ALPHA;if(i===Ff)return n.RGB;if(i===Mi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===kf)return n.RED;if(i===Lu)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Du)return n.RG_INTEGER;if(i===Iu)return n.RGBA_INTEGER;if(i===ua||i===da||i===ha||i===fa)if(r===Yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ua)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ua)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===wc||i===Ec||i===Tc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===bc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ec)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Sa||i===Dc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ac||i===Cc)return r===Yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Rc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pc)return o.COMPRESSED_R11_EAC;if(i===Lc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Sa)return o.COMPRESSED_RG11_EAC;if(i===Dc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Uc||i===Nc||i===Oc||i===Fc||i===kc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===$c||i===Xc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ic)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return r===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qc||i===Yc||i===Kc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===qc)return r===Yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===Jc||i===ba||i===jc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Zc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`;class dy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Kf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:cy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hy extends Is{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new dy,g={},b=t.getContextAttributes();let R=null,y=null;const T=[],P=[],B=new rt;let w=null,_=null;const S=new Jn;S.viewport=new Jt;const k=new Jn;k.viewport=new Jt;const F=[S,k],D=new pg;let N=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=T[Y];return j===void 0&&(j=new fl,T[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=T[Y];return j===void 0&&(j=new fl,T[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=T[Y];return j===void 0&&(j=new fl,T[Y]=j),j.getHandSpace()};function O(Y){const j=P.indexOf(Y.inputSource);if(j===-1)return;const Se=T[j];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,u||r),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function M(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",M),s.removeEventListener("inputsourceschange",I);for(let Y=0;Y<T.length;Y++){const j=P[Y];j!==null&&(P[Y]=null,T[Y].disconnect(j))}N=null,A=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(R),f=null,d=null,h=null,s=null,y=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(B.width,B.height,!1),_!==null){const Y=_.camera;Y.fov=_.fov,Y.zoom=_.zoom,Y.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&St("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&St("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",M),s.addEventListener("inputsourceschange",I),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Qe=null,Fe=null;b.depth&&(Fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?Ts:ns,Qe=b.stencil?ir:Bi);const _t={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Dn(d.textureWidth,d.textureHeight,{format:Mi,type:ai,depthTexture:new ar(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Dn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(Y){for(let j=0;j<Y.removed.length;j++){const Se=Y.removed[j],Qe=P.indexOf(Se);Qe>=0&&(P[Qe]=null,T[Qe].disconnect(Se))}for(let j=0;j<Y.added.length;j++){const Se=Y.added[j];let Qe=P.indexOf(Se);if(Qe===-1){for(let _t=0;_t<T.length;_t++)if(_t>=P.length){P.push(Se),Qe=_t;break}else if(P[_t]===null){P[_t]=Se,Qe=_t;break}if(Qe===-1)break}const Fe=T[Qe];Fe&&Fe.connect(Se)}}const U=new X,G=new X;function z(Y,j,Se){U.setFromMatrixPosition(j.matrixWorld),G.setFromMatrixPosition(Se.matrixWorld);const Qe=U.distanceTo(G),Fe=j.projectionMatrix.elements,_t=Se.projectionMatrix.elements,Vt=Fe[14]/(Fe[10]-1),xt=Fe[14]/(Fe[10]+1),Rt=(Fe[9]+1)/Fe[5],Wt=(Fe[9]-1)/Fe[5],bt=(Fe[8]-1)/Fe[0],yt=(_t[8]+1)/_t[0],jt=Vt*bt,xn=Vt*yt,Xt=Qe/(-bt+yt),Qt=Xt*-bt;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Qt),Y.translateZ(Xt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Fe[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Z=Vt+Xt,on=xt+Xt,Pt=jt-Qt,W=xn+(Qe-Qt),E=Rt*xt/on*Z,ee=Wt*xt/on*Z;Y.projectionMatrix.makePerspective(Pt,W,E,ee,Z,on),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function oe(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,Se=Y.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),D.near=k.near=S.near=j,D.far=k.far=S.far=Se,(N!==D.near||A!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,A=D.far),D.layers.mask=Y.layers.mask|6,S.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;const Qe=Y.parent,Fe=D.cameras;oe(D,Qe);for(let _t=0;_t<Fe.length;_t++)oe(Fe[_t],Qe);Fe.length===2?z(D,S,k):D.projectionMatrix.copy(S.projectionMatrix),_===null&&Y.isPerspectiveCamera&&(_={camera:Y,fov:Y.fov,zoom:Y.zoom}),ue(Y,D,Qe)};function ue(Y,j,Se){Se===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=mo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Y){return g[Y]};let _e=null;function Pe(Y,j){if(c=j.getViewerPose(u||r),m=j,c!==null){const Se=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Qe=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Qe=!0);for(let xt=0;xt<Se.length;xt++){const Rt=Se[xt];let Wt=null;if(f!==null)Wt=f.getViewport(Rt);else{const yt=h.getViewSubImage(d,Rt);Wt=yt.viewport,xt===0&&(e.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(y))}let bt=F[xt];bt===void 0&&(bt=new Jn,bt.layers.enable(xt),bt.viewport=new Jt,F[xt]=bt),bt.matrix.fromArray(Rt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Rt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),xt===0&&(D.matrix.copy(bt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Qe===!0&&D.cameras.push(bt)}const Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const xt=h.getDepthInformation(Se[0]);xt&&xt.isValid&&xt.texture&&p.init(xt,s.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let xt=0;xt<Se.length;xt++){const Rt=Se[xt].camera;if(Rt){let Wt=g[Rt];Wt||(Wt=new Kf,g[Rt]=Wt);const bt=h.getCameraImage(Rt);Wt.sourceTexture=bt}}}}for(let Se=0;Se<T.length;Se++){const Qe=P[Se],Fe=T[Se];Qe!==null&&Fe!==void 0&&Fe.update(Qe,j,u||r)}_e&&_e(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}const Ve=new tp;Ve.setAnimationLoop(Pe),this.setAnimationLoop=function(Y){_e=Y},this.dispose=function(){}}}const fy=new nn,lp=new wt;lp.set(-1,0,0,0,1,0,0,0,1);function py(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Zf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,R,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),x(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,b,R):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ti&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ti&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const b=e.get(g),R=b.envMap,y=b.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=R*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ti&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function my(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){const P=T.program;i.uniformBlockBinding(y,P)}function u(y,T){let P=s[y.id];P===void 0&&(p(y),P=c(y),s[y.id]=P,y.addEventListener("dispose",b));const B=T.program;i.updateUBOMapping(y,B);const w=e.render.frame;o[y.id]!==w&&(d(y),o[y.id]=w)}function c(y){const T=h();y.__bindingPointIndex=T;const P=n.createBuffer(),B=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,B,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,P),P}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const T=s[y.id],P=y.uniforms,B=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,_=P.length;w<_;w++){const S=P[w];if(Array.isArray(S))for(let k=0,F=S.length;k<F;k++)f(S[k],w,k,B);else f(S,w,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,T,P,B){if(x(y,T,P,B)===!0){const w=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let k=0;k<_.length;k++){const F=_[k],D=g(F);m(F,y.__data,S),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(S+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function m(y,T,P){typeof y=="number"||typeof y=="boolean"?T[0]=y:y.isMatrix3?(T[0]=y.elements[0],T[1]=y.elements[1],T[2]=y.elements[2],T[3]=0,T[4]=y.elements[3],T[5]=y.elements[4],T[6]=y.elements[5],T[7]=0,T[8]=y.elements[6],T[9]=y.elements[7],T[10]=y.elements[8],T[11]=0):ArrayBuffer.isView(y)?T.set(new y.constructor(y.buffer,y.byteOffset,T.length)):y.toArray(T,P)}function x(y,T,P,B){const w=y.value,_=T+"_"+P;if(B[_]===void 0)return typeof w=="number"||typeof w=="boolean"?B[_]=w:ArrayBuffer.isView(w)?B[_]=w.slice():B[_]=w.clone(),!0;{const S=B[_];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return B[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(S.equals(w)===!1)return S.copy(w),!0}}return!1}function p(y){const T=y.uniforms;let P=0;const B=16;for(let _=0,S=T.length;_<S;_++){const k=Array.isArray(T[_])?T[_]:[T[_]];for(let F=0,D=k.length;F<D;F++){const N=k[F],A=Array.isArray(N.value)?N.value:[N.value];for(let O=0,M=A.length;O<M;O++){const I=A[O],U=g(I),G=P%B,z=G%U.boundary,oe=G+z;P+=z,oe!==0&&B-oe<U.storage&&(P+=B-oe),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=P,P+=U.storage}}}const w=P%B;return w>0&&(P+=B-w),y.__size=P,y.__cache={},this}function g(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?St("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):St("WebGLRenderer: Unsupported uniform value type.",y),T}function b(y){const T=y.target;T.removeEventListener("dispose",b);const P=r.indexOf(T.__bindingPointIndex);r.splice(P,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete o[T.id]}function R(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:u,dispose:R}}const gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function vy(){return Ai===null&&(Ai=new Km(gy,16,16,Ps,zn),Ai.name="DFG_LUT",Ai.minFilter=En,Ai.magFilter=En,Ai.wrapS=Ji,Ai.wrapT=Ji,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class _y{constructor(e={}){const{canvas:t=cm(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ai}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const x=f,p=new Set([Iu,Du,Lu]),g=new Set([ai,Bi,nr,ir,Ru,Pu]),b=new Uint32Array(4),R=new Int32Array(4),y=new X;let T=null,P=null;const B=[],w=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let k=!1,F=null,D=null,N=null,A=null;this._outputColorSpace=gn;let O=0,M=0,I=null,U=-1,G=null;const z=new Jt,oe=new Jt;let ue=null;const _e=new et(0);let Pe=0,Ve=t.width,Y=t.height,j=1,Se=null,Qe=null;const Fe=new Jt(0,0,Ve,Y),_t=new Jt(0,0,Ve,Y);let Vt=!1;const xt=new Bu;let Rt=!1,Wt=!1;const bt=new nn,yt=new X,jt=new Jt,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Qt(){return I===null?j:1}let Z=i;function on(C,$){return t.getContext(C,$)}let Pt,W,E,ee,le,fe,Te,ke,he,me,De,Je,Ie,we,tt,ct,ut,J,ze,ge,Be,$e,xe;try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mu}`),t.addEventListener("webglcontextlost",Gt,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",In,!1),Z===null){const $="webgl2";if(Z=on($,C),Z===null)throw on($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(C){throw t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",In,!1),zt("WebGLRenderer: "+C.message),C}function lt(){Pt=new v1(Z),Pt.init(),Be=new ly(Z,Pt),W=new a1(Z,Pt,e,Be),E=new ry(Z,Pt),W.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),D=Z.createFramebuffer(),N=Z.createFramebuffer(),A=Z.createFramebuffer(),ee=new y1(Z),le=new Xx,fe=new ay(Z,Pt,E,le,W,Be,ee),Te=new g1(S),ke=new Sg(Z),$e=new o1(Z,ke),he=new _1(Z,ke,ee,$e),me=new S1(Z,he,ke,$e,ee),J=new M1(Z,W,fe),tt=new l1(le),De=new $x(S,Te,Pt,W,$e,tt),Je=new py(S,le),Ie=new Yx,we=new ey(Pt),ut=new s1(S,Te,E,me,m,l),ct=new oy(S,me,W),xe=new my(Z,ee,W,E),ze=new r1(Z,Pt,ee),ge=new x1(Z,Pt,ee),ee.programs=De.programs,S.capabilities=W,S.extensions=Pt,S.properties=le,S.renderLists=Ie,S.shadowMap=ct,S.state=E,S.info=ee}x!==ai&&(_=new w1(x,t.width,t.height,a,s,o));const je=new hy(S,Z);this.xr=je,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=Pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(Ve,Y,!1))},this.getSize=function(C){return C.set(Ve,Y)},this.setSize=function(C,$,re=!0){if(je.isPresenting){St("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=C,Y=$,t.width=Math.floor(C*j),t.height=Math.floor($*j),re===!0&&(t.style.width=C+"px",t.style.height=$+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(Ve*j,Y*j).floor()},this.setDrawingBufferSize=function(C,$,re){Ve=C,Y=$,j=re,t.width=Math.floor(C*re),t.height=Math.floor($*re),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(x===ai){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){St("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Fe)},this.setViewport=function(C,$,re,ne){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,$,re,ne),E.viewport(z.copy(Fe).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(_t)},this.setScissor=function(C,$,re,ne){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,$,re,ne),E.scissor(oe.copy(_t).multiplyScalar(j).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){E.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){Se=C},this.setTransparentSort=function(C){Qe=C},this.getClearColor=function(C){return C.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,re=!0){let ne=0;if(C){let se=!1;if(I!==null){const pe=I.texture.format;se=p.has(pe)}if(se){const pe=I.texture.type,be=g.has(pe),ce=ut.getClearColor(),Ee=ut.getClearAlpha(),ye=ce.r,Xe=ce.g,pt=ce.b;be?(b[0]=ye,b[1]=Xe,b[2]=pt,b[3]=Ee,Z.clearBufferuiv(Z.COLOR,0,b)):(R[0]=ye,R[1]=Xe,R[2]=pt,R[3]=Ee,Z.clearBufferiv(Z.COLOR,0,R))}else ne|=Z.COLOR_BUFFER_BIT}$&&(ne|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",In,!1),ut.dispose(),Ie.dispose(),we.dispose(),le.dispose(),Te.dispose(),me.dispose(),$e.dispose(),xe.dispose(),De.dispose(),je.dispose(),je.removeEventListener("sessionstart",ae),je.removeEventListener("sessionend",ve),Le.stop()};function Gt(C){C.preventDefault(),Ta("WebGLRenderer: Context Lost."),k=!0}function Ut(){Ta("WebGLRenderer: Context Restored."),k=!1;const C=ee.autoReset,$=ct.enabled,re=ct.autoUpdate,ne=ct.needsUpdate,se=ct.type;lt(),ee.autoReset=C,ct.enabled=$,ct.autoUpdate=re,ct.needsUpdate=ne,ct.type=se}function In(C){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Hn(C){const $=C.target;$.removeEventListener("dispose",Hn),Yn($)}function Yn(C){ms(C),le.remove(C)}function ms(C){const $=le.get(C).programs;$!==void 0&&($.forEach(function(re){De.releaseProgram(re)}),C.isShaderMaterial&&De.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,re,ne,se,pe){$===null&&($=xn);const be=se.isMesh&&se.matrixWorld.determinantAffine()<0,ce=It(C,$,re,ne,se);E.setMaterial(ne,be);let Ee=re.index,ye=1;if(ne.wireframe===!0){if(Ee=he.getWireframeAttribute(re),Ee===void 0)return;ye=2}const Xe=re.drawRange,pt=re.attributes.position;let qe=Xe.start*ye,st=(Xe.start+Xe.count)*ye;pe!==null&&(qe=Math.max(qe,pe.start*ye),st=Math.min(st,(pe.start+pe.count)*ye)),Ee!==null?(qe=Math.max(qe,0),st=Math.min(st,Ee.count)):pt!=null&&(qe=Math.max(qe,0),st=Math.min(st,pt.count));const dt=st-qe;if(dt<0||dt===1/0)return;$e.setup(se,ne,ce,re,Ee);let vt,ht=ze;if(Ee!==null&&(vt=ke.get(Ee),ht=ge,ht.setIndex(vt)),se.isMesh)ne.wireframe===!0?(E.setLineWidth(ne.wireframeLinewidth*Qt()),ht.setMode(Z.LINES)):ht.setMode(Z.TRIANGLES);else if(se.isLine){let mt=ne.linewidth;mt===void 0&&(mt=1),E.setLineWidth(mt*Qt()),se.isLineSegments?ht.setMode(Z.LINES):se.isLineLoop?ht.setMode(Z.LINE_LOOP):ht.setMode(Z.LINE_STRIP)}else se.isPoints?ht.setMode(Z.POINTS):se.isSprite&&ht.setMode(Z.TRIANGLES);if(se.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))ht.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const mt=se._multiDrawStarts,He=se._multiDrawCounts,an=se._multiDrawCount,Et=Ee?ke.get(Ee).bytesPerElement:1,sn=le.get(ne).currentProgram.getUniforms();for(let yn=0;yn<an;yn++)sn.setValue(Z,"_gl_DrawID",yn),ht.render(mt[yn]/Et,He[yn])}else if(se.isInstancedMesh)ht.renderInstances(qe,dt,se.count);else if(re.isInstancedBufferGeometry){const mt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,He=Math.min(re.instanceCount,mt);ht.renderInstances(qe,dt,He)}else ht.render(qe,dt)};function Hi(C,$,re,ne){F!==null&&C.isNodeMaterial&&F.setObject(ne,C),Rt===!0&&tt.setState(C,re,!1),C.transparent===!0&&C.side===di&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,Ze(C,$,ne),C.side=Cs,C.needsUpdate=!0,Ze(C,$,ne),C.side=di):Ze(C,$,ne)}this.compile=function(C,$,re=null){re===null&&(re=C),F!==null&&F.renderStart(C,$,re),P=we.get(re),P.init($),w.push(P),re.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(P.pushLight(se),se.castShadow&&P.pushShadow(se))}),C!==re&&C.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(P.pushLight(se),se.castShadow&&P.pushShadow(se))}),P.setupLights(),F!==null&&F.updateLights(P.state.lightsArray),Wt=this.localClippingEnabled,Rt=tt.init(this.clippingPlanes,Wt),Rt===!0&&tt.setGlobalState(this.clippingPlanes,$),F!==null&&ct.render(P.state.shadowsArray,re,$);const ne=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const pe=se.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){const ce=pe[be];Hi(ce,re,$,se),ne.add(ce)}else Hi(pe,re,$,se),ne.add(pe)}),P=w.pop(),F!==null&&F.renderEnd(),ne},this.compileAsync=function(C,$,re=null){const ne=this.compile(C,$,re);return new Promise(se=>{function pe(){if(ne.forEach(function(be){const Ee=le.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&ne.delete(be)}),ne.size===0){se(C);return}setTimeout(pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Tn=null;function V(C){Tn&&Tn(C)}function ae(){Le.stop()}function ve(){Le.start()}const Le=new tp;Le.setAnimationLoop(V),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(C){Tn=C,je.setAnimationLoop(C),C===null?Le.stop():Le.start()},je.addEventListener("sessionstart",ae),je.addEventListener("sessionend",ve),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;F!==null&&F.renderStart(C,$);const re=je.enabled===!0&&je.isPresenting===!0,ne=_!==null&&(I===null||re)&&_.begin(S,I);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),je.enabled===!0&&je.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(je.cameraAutoUpdate===!0&&je.updateCamera($),$=je.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,$,I),P=we.get(C,w.length),P.init($),P.state.textureUnits=fe.getTextureUnits(),w.push(P),bt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),xt.setFromProjectionMatrix(bt,Ni,$.reversedDepth),Wt=this.localClippingEnabled,Rt=tt.init(this.clippingPlanes,Wt),T=Ie.get(C,B.length),T.init(),B.push(T),je.enabled===!0&&je.isPresenting===!0){const be=S.xr.getDepthSensingMesh();be!==null&&Ne(be,$,-1/0,S.sortObjects)}Ne(C,$,0,S.sortObjects),T.finish(),F!==null&&F.updateLights(P.state.lightsArray),S.sortObjects===!0&&T.sort(Se,Qe),Xt=je.enabled===!1||je.isPresenting===!1||je.hasDepthSensing()===!1,Xt&&ut.addToRenderList(T,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Rt===!0&&tt.beginShadows();const se=P.state.shadowsArray;if(ct.render(se,C,$),Rt===!0&&tt.endShadows(),(ne&&_.hasRenderPass())===!1){const be=T.opaque,ce=T.transmissive;if(P.setupLights(),$.isArrayCamera){const Ee=$.cameras;if(ce.length>0)for(let ye=0,Xe=Ee.length;ye<Xe;ye++){const pt=Ee[ye];Ce(be,ce,C,pt)}Xt&&ut.render(C);for(let ye=0,Xe=Ee.length;ye<Xe;ye++){const pt=Ee[ye];Ue(T,C,pt,pt.viewport)}}else ce.length>0&&Ce(be,ce,C,$),Xt&&ut.render(C),Ue(T,C,$)}I!==null&&M===0&&(fe.updateMultisampleRenderTarget(I),fe.updateRenderTargetMipmap(I)),ne&&_.end(S),C.isScene===!0&&C.onAfterRender(S,C,$),$e.resetDefaultState(),U=-1,G=null,w.pop(),w.length>0?(P=w[w.length-1],fe.setTextureUnits(P.state.textureUnits),Rt===!0&&tt.setGlobalState(S.clippingPlanes,P.state.camera)):P=null,B.pop(),B.length>0?T=B[B.length-1]:T=null,F!==null&&F.renderEnd()};function Ne(C,$,re,ne){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLightProbeGrid)P.pushLightProbeGrid(C);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(xt)){ne&&jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const be=me.update(C),ce=C.material;ce.visible&&T.push(C,be,ce,re,jt.z,null,$)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(xt))){const be=me.update(C),ce=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),jt.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),jt.copy(be.boundingSphere.center)),jt.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(ce)){const Ee=be.groups;for(let ye=0,Xe=Ee.length;ye<Xe;ye++){const pt=Ee[ye],qe=ce[pt.materialIndex];qe&&qe.visible&&T.push(C,be,qe,re,jt.z,pt,$)}}else ce.visible&&T.push(C,be,ce,re,jt.z,null,$)}}const pe=C.children;for(let be=0,ce=pe.length;be<ce;be++)Ne(pe[be],$,re,ne)}function Ue(C,$,re,ne){const{opaque:se,transmissive:pe,transparent:be}=C;P.setupLightsView(re),Rt===!0&&tt.setGlobalState(S.clippingPlanes,re),ne&&E.viewport(z.copy(ne)),se.length>0&&Oe(se,$,re),pe.length>0&&Oe(pe,$,re),be.length>0&&Oe(be,$,re),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Ce(C,$,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ne.id]===void 0){const qe=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ne.id]=new Dn(1,1,{generateMipmaps:!0,type:qe?zn:ai,minFilter:Es,samples:Math.max(4,W.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}const pe=P.state.transmissionRenderTarget[ne.id],be=ne.viewport||z;pe.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);const ce=S.getRenderTarget(),Ee=S.getActiveCubeFace(),ye=S.getActiveMipmapLevel();S.setRenderTarget(pe),S.getClearColor(_e),Pe=S.getClearAlpha(),Pe<1&&S.setClearColor(16777215,.5),S.clear(),Xt&&ut.render(re);const Xe=S.toneMapping;S.toneMapping=ki;const pt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),P.setupLightsView(ne),Rt===!0&&tt.setGlobalState(S.clippingPlanes,ne),Oe(C,re,ne),fe.updateMultisampleRenderTarget(pe),fe.updateRenderTargetMipmap(pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let st=0,dt=$.length;st<dt;st++){const vt=$[st],{object:ht,geometry:mt,material:He,group:an}=vt;if(He.side===di&&ht.layers.test(ne.layers)){const Et=He.side;He.side=ti,He.needsUpdate=!0,Q(ht,re,ne,mt,He,an),He.side=Et,He.needsUpdate=!0,qe=!0}}qe===!0&&(fe.updateMultisampleRenderTarget(pe),fe.updateRenderTargetMipmap(pe))}S.setRenderTarget(ce,Ee,ye),S.setClearColor(_e,Pe),pt!==void 0&&(ne.viewport=pt),S.toneMapping=Xe}function Oe(C,$,re){const ne=$.isScene===!0?$.overrideMaterial:null;for(let se=0,pe=C.length;se<pe;se++){const be=C[se],{object:ce,geometry:Ee,group:ye}=be;let Xe=be.material;Xe.allowOverride===!0&&ne!==null&&(Xe=ne),ce.layers.test(re.layers)&&Q(ce,$,re,Ee,Xe,ye)}}function Q(C,$,re,ne,se,pe){F!==null&&se.isNodeMaterial&&F.setObject(C,se),C.onBeforeRender(S,$,re,ne,se,pe),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(S,$,re,ne,C,pe),se.transparent===!0&&se.side===di&&se.forceSinglePass===!1?(se.side=ti,se.needsUpdate=!0,S.renderBufferDirect(re,$,ne,se,C,pe),se.side=Cs,se.needsUpdate=!0,S.renderBufferDirect(re,$,ne,se,C,pe),se.side=di):S.renderBufferDirect(re,$,ne,se,C,pe),C.onAfterRender(S,$,re,ne,se,pe)}function Ze(C,$,re){$.isScene!==!0&&($=xn);const ne=le.get(C),se=P.state.lights,pe=P.state.shadowsArray,be=se.state.version,ce=De.getParameters(C,se.state,pe,$,re,P.state.lightProbeGridArray),Ee=De.getProgramCacheKey(ce);let ye=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,ne.fog=$.fog;const Xe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=Te.get(C.envMap||ne.environment,Xe),ne.envMapRotation=ne.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,ye===void 0&&(C.addEventListener("dispose",Hn),ye=new Map,ne.programs=ye);let pt=ye.get(Ee);if(pt!==void 0){if(ne.currentProgram===pt&&ne.lightsStateVersion===be)return Ke(C,ce),pt}else ce.uniforms=De.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,re,ce),C.onBeforeCompile(ce,S),pt=De.acquireProgram(ce,Ee),ye.set(Ee,pt),ne.uniforms=ce.uniforms;const qe=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=tt.uniform),Ke(C,ce),ne.needsLights=en(C),ne.lightsStateVersion=be,ne.needsLights&&(qe.ambientLightColor.value=se.state.ambient,qe.lightProbe.value=se.state.probe,qe.sunLights.value=se.state.sun,qe.sunLightShadows.value=se.state.sunShadow,qe.directionalLights.value=se.state.directional,qe.directionalLightShadows.value=se.state.directionalShadow,qe.spotLights.value=se.state.spot,qe.spotLightShadows.value=se.state.spotShadow,qe.rectAreaLights.value=se.state.rectArea,qe.ltc_1.value=se.state.rectAreaLTC1,qe.ltc_2.value=se.state.rectAreaLTC2,qe.pointLights.value=se.state.point,qe.pointLightShadows.value=se.state.pointShadow,qe.hemisphereLights.value=se.state.hemi,qe.sunShadowMatrix.value=se.state.sunShadowMatrix,qe.sunShadowCascade.value=se.state.sunShadowCascade,qe.directionalShadowMatrix.value=se.state.directionalShadowMatrix,qe.spotLightMatrix.value=se.state.spotLightMatrix,qe.spotLightMap.value=se.state.spotLightMap,qe.pointShadowMatrix.value=se.state.pointShadowMatrix),ne.lightProbeGrid=P.state.lightProbeGridArray.length>0,ne.currentProgram=pt,ne.uniformsList=null,pt}function it(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=pa.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Ke(C,$){const re=le.get(C);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function gt(C,$){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition($.matrixWorld);for(let re=0,ne=C.length;re<ne;re++){const se=C[re];if(se.texture!==null&&se.boundingBox.containsPoint(y))return se}return null}function It(C,$,re,ne,se){$.isScene!==!0&&($=xn),fe.resetTextureUnits();const pe=$.fog,be=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?$.environment:null,ce=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ot.workingColorSpace,Ee=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,ye=Te.get(ne.envMap||be,Ee),Xe=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pt=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),qe=!!re.morphAttributes.position,st=!!re.morphAttributes.normal,dt=!!re.morphAttributes.color;let vt=ki;ne.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(vt=S.toneMapping);const ht=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,mt=ht!==void 0?ht.length:0,He=le.get(ne),an=P.state.lights;if(Rt===!0&&(Wt===!0||C!==G)){const Ht=C===G&&ne.id===U;tt.setState(ne,C,Ht)}let Et=!1;ne.version===He.__version?(He.needsLights&&He.lightsStateVersion!==an.state.version||He.outputColorSpace!==ce||se.isBatchedMesh&&He.batching===!1||!se.isBatchedMesh&&He.batching===!0||se.isBatchedMesh&&He.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&He.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&He.instancing===!1||!se.isInstancedMesh&&He.instancing===!0||se.isSkinnedMesh&&He.skinning===!1||!se.isSkinnedMesh&&He.skinning===!0||se.isInstancedMesh&&He.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&He.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&He.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&He.instancingMorph===!1&&se.morphTexture!==null||He.envMap!==ye||ne.fog===!0&&He.fog!==pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==tt.numPlanes||He.numIntersection!==tt.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==pt||He.morphTargets!==qe||He.morphNormals!==st||He.morphColors!==dt||He.toneMapping!==vt||He.morphTargetsCount!==mt||!!He.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(Et=!0):(Et=!0,He.__version=ne.version);let sn=He.currentProgram;Et===!0&&(sn=Ze(ne,$,se),F&&ne.isNodeMaterial&&F.onUpdateProgram(ne,sn,He));let yn=!1,ni=!1,Tt=!1;const at=sn.getUniforms(),At=He.uniforms;if(E.useProgram(sn.program)&&(yn=!0,ni=!0,Tt=!0),ne.id!==U&&(U=ne.id,ni=!0),He.needsLights){const Ht=gt(P.state.lightProbeGridArray,se);He.lightProbeGrid!==Ht&&(He.lightProbeGrid=Ht,ni=!0)}if(yn||G!==C){E.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),at.setValue(Z,"projectionMatrix",C.projectionMatrix),at.setValue(Z,"viewMatrix",C.matrixWorldInverse);const Un=at.map.cameraPosition;Un!==void 0&&Un.setValue(Z,yt.setFromMatrixPosition(C.matrixWorld)),W.logarithmicDepthBuffer&&at.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&at.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,ni=!0,Tt=!0)}if(He.needsLights&&(an.state.sunShadowMap.length>0&&at.setValue(Z,"sunShadowMap",an.state.sunShadowMap,fe),an.state.directionalShadowMap.length>0&&at.setValue(Z,"directionalShadowMap",an.state.directionalShadowMap,fe),an.state.spotShadowMap.length>0&&at.setValue(Z,"spotShadowMap",an.state.spotShadowMap,fe),an.state.pointShadowMap.length>0&&at.setValue(Z,"pointShadowMap",an.state.pointShadowMap,fe)),se.isSkinnedMesh){at.setOptional(Z,se,"bindMatrix"),at.setOptional(Z,se,"bindMatrixInverse");const Ht=se.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),at.setValue(Z,"boneTexture",Ht.boneTexture,fe))}se.isBatchedMesh&&(at.setOptional(Z,se,"batchingTexture"),at.setValue(Z,"batchingTexture",se._matricesTexture,fe),at.setOptional(Z,se,"batchingIdTexture"),at.setValue(Z,"batchingIdTexture",se._indirectTexture,fe),at.setOptional(Z,se,"batchingColorTexture"),se._colorsTexture!==null&&at.setValue(Z,"batchingColorTexture",se._colorsTexture,fe));const fn=re.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&J.update(se,re,sn),(ni||He.receiveShadow!==se.receiveShadow)&&(He.receiveShadow=se.receiveShadow,at.setValue(Z,"receiveShadow",se.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&$.environment!==null&&(At.envMapIntensity.value=$.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=vy()),ni){if(at.setValue(Z,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&$t(At,Tt),pe&&ne.fog===!0&&Je.refreshFogUniforms(At,pe),Je.refreshMaterialUniforms(At,ne,j,Y,P.state.transmissionRenderTarget[C.id]),He.needsLights&&He.lightProbeGrid){const Ht=He.lightProbeGrid;At.probesSH.value=Ht.texture,At.probesMin.value.copy(Ht.boundingBox.min),At.probesMax.value.copy(Ht.boundingBox.max),At.probesResolution.value.copy(Ht.resolution)}pa.upload(Z,it(He),At,fe)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(pa.upload(Z,it(He),At,fe),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&at.setValue(Z,"center",se.center),at.setValue(Z,"modelViewMatrix",se.modelViewMatrix),at.setValue(Z,"normalMatrix",se.normalMatrix),at.setValue(Z,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){const Ht=ne.uniformsGroups;for(let Un=0,ii=Ht.length;Un<ii;Un++){const bo=Ht[Un];xe.update(bo,sn),xe.bind(bo,sn)}}return sn}function $t(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function en(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,$,re){const ne=le.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),le.get(C.texture).__webglTexture=$,le.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){const re=le.get(C);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,re=0){I=C,O=$,M=re;let ne=null,se=!1,pe=!1;if(C){const ce=le.get(C);if(ce.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(Z.FRAMEBUFFER,ce.__webglFramebuffer),z.copy(C.viewport),oe.copy(C.scissor),ue=C.scissorTest,E.viewport(z),E.scissor(oe),E.setScissorTest(ue),U=-1;return}else if(ce.__webglFramebuffer===void 0)fe.setupRenderTarget(C);else if(ce.__hasExternalTextures)fe.rebindTextures(C,le.get(C.texture).__webglTexture,le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xe=C.depthTexture;if(ce.__boundDepthTexture!==Xe){if(Xe!==null&&le.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(C)}}const Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(pe=!0);const ye=le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ye[$])?ne=ye[$][re]:ne=ye[$],se=!0):C.samples>0&&fe.useMultisampledRTT(C)===!1?ne=le.get(C).__webglMultisampledFramebuffer:Array.isArray(ye)?ne=ye[re]:ne=ye,z.copy(C.viewport),oe.copy(C.scissor),ue=C.scissorTest}else z.copy(Fe).multiplyScalar(j).floor(),oe.copy(_t).multiplyScalar(j).floor(),ue=Vt;if(re!==0&&(ne=D),E.bindFramebuffer(Z.FRAMEBUFFER,ne)&&E.drawBuffers(C,ne),E.viewport(z),E.scissor(oe),E.setScissorTest(ue),se){const ce=le.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce.__webglTexture,re)}else if(pe){const ce=$;for(let Ee=0;Ee<C.textures.length;Ee++){const ye=le.get(C.textures[Ee]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ee,ye.__webglTexture,re,ce)}}else if(C!==null&&re!==0){const ce=le.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ce.__webglTexture,re)}U=-1};function Bt(C){const $=le.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=W.textureFormatReadable(C.format),$.__typeReadable=W.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,re,ne,se,pe,be,ce=0){if(!(C&&C.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){E.bindFramebuffer(Z.FRAMEBUFFER,Ee);try{const ye=C.textures[ce],Xe=ye.format,pt=ye.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ce);const qe=Bt(ye);if(qe.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ne&&re>=0&&re<=C.height-se&&Z.readPixels($,re,ne,se,Be.convert(Xe),Be.convert(pt),pe)}finally{const ye=I!==null?le.get(I).__webglFramebuffer:null;E.bindFramebuffer(Z.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(C,$,re,ne,se,pe,be,ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee)if($>=0&&$<=C.width-ne&&re>=0&&re<=C.height-se){E.bindFramebuffer(Z.FRAMEBUFFER,Ee);const ye=C.textures[ce],Xe=ye.format,pt=ye.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ce);const qe=Bt(ye);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,st),Z.bufferData(Z.PIXEL_PACK_BUFFER,pe.byteLength,Z.STREAM_READ),Z.readPixels($,re,ne,se,Be.convert(Xe),Be.convert(pt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const dt=I!==null?le.get(I).__webglFramebuffer:null;E.bindFramebuffer(Z.FRAMEBUFFER,dt);const vt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await um(Z,vt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,st),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,pe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(st),Z.deleteSync(vt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,re=0){const ne=Math.pow(2,-re),se=Math.floor(C.image.width*ne),pe=Math.floor(C.image.height*ne),be=$!==null?$.x:0,ce=$!==null?$.y:0;fe.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,be,ce,se,pe),E.unbindTexture()},this.copyTextureToTexture=function(C,$,re=null,ne=null,se=0,pe=0){let be,ce,Ee,ye,Xe,pt,qe,st,dt;const vt=C.isCompressedTexture?C.mipmaps[pe]:C.image;if(re!==null)be=re.max.x-re.min.x,ce=re.max.y-re.min.y,Ee=re.isBox3?re.max.z-re.min.z:1,ye=re.min.x,Xe=re.min.y,pt=re.isBox3?re.min.z:0;else{const At=Math.pow(2,-se);be=Math.floor(vt.width*At),ce=Math.floor(vt.height*At),C.isDataArrayTexture?Ee=vt.depth:C.isData3DTexture?Ee=Math.floor(vt.depth*At):Ee=1,ye=0,Xe=0,pt=0}ne!==null?(qe=ne.x,st=ne.y,dt=ne.z):(qe=0,st=0,dt=0);const ht=Be.convert($.format),mt=Be.convert($.type);let He;$.isData3DTexture?(fe.setTexture3D($,0),He=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(fe.setTexture2DArray($,0),He=Z.TEXTURE_2D_ARRAY):(fe.setTexture2D($,0),He=Z.TEXTURE_2D),E.activeTexture(Z.TEXTURE0),E.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),E.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),E.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);const an=E.getParameter(Z.UNPACK_ROW_LENGTH),Et=E.getParameter(Z.UNPACK_IMAGE_HEIGHT),sn=E.getParameter(Z.UNPACK_SKIP_PIXELS),yn=E.getParameter(Z.UNPACK_SKIP_ROWS),ni=E.getParameter(Z.UNPACK_SKIP_IMAGES);E.pixelStorei(Z.UNPACK_ROW_LENGTH,vt.width),E.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,vt.height),E.pixelStorei(Z.UNPACK_SKIP_PIXELS,ye),E.pixelStorei(Z.UNPACK_SKIP_ROWS,Xe),E.pixelStorei(Z.UNPACK_SKIP_IMAGES,pt);const Tt=C.isDataArrayTexture||C.isData3DTexture,at=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){const At=le.get(C),fn=le.get($),Ht=le.get(At.__renderTarget),Un=le.get(fn.__renderTarget);E.bindFramebuffer(Z.READ_FRAMEBUFFER,Ht.__webglFramebuffer),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let ii=0;ii<Ee;ii++)Tt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,le.get(C).__webglTexture,se,pt+ii),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,le.get($).__webglTexture,pe,dt+ii)),Z.blitFramebuffer(ye,Xe,be,ce,qe,st,be,ce,Z.DEPTH_BUFFER_BIT,Z.NEAREST);E.bindFramebuffer(Z.READ_FRAMEBUFFER,null),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||le.has(C)){const At=le.get(C),fn=le.get($);E.bindFramebuffer(Z.READ_FRAMEBUFFER,N),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,A);for(let Ht=0;Ht<Ee;Ht++)Tt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,At.__webglTexture,se,pt+Ht):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,At.__webglTexture,se),at?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,fn.__webglTexture,pe,dt+Ht):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,fn.__webglTexture,pe),se!==0?Z.blitFramebuffer(ye,Xe,be,ce,qe,st,be,ce,Z.COLOR_BUFFER_BIT,Z.NEAREST):at?Z.copyTexSubImage3D(He,pe,qe,st,dt+Ht,ye,Xe,be,ce):Z.copyTexSubImage2D(He,pe,qe,st,ye,Xe,be,ce);E.bindFramebuffer(Z.READ_FRAMEBUFFER,null),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else at?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(He,pe,qe,st,dt,be,ce,Ee,ht,mt,vt.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(He,pe,qe,st,dt,be,ce,Ee,ht,vt.data):Z.texSubImage3D(He,pe,qe,st,dt,be,ce,Ee,ht,mt,vt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,pe,qe,st,be,ce,ht,mt,vt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,pe,qe,st,vt.width,vt.height,ht,vt.data):Z.texSubImage2D(Z.TEXTURE_2D,pe,qe,st,be,ce,ht,mt,vt);E.pixelStorei(Z.UNPACK_ROW_LENGTH,an),E.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Et),E.pixelStorei(Z.UNPACK_SKIP_PIXELS,sn),E.pixelStorei(Z.UNPACK_SKIP_ROWS,yn),E.pixelStorei(Z.UNPACK_SKIP_IMAGES,ni),pe===0&&$.generateMipmaps&&Z.generateMipmap(He),E.unbindTexture()},this.initRenderTarget=function(C){le.get(C).__webglFramebuffer===void 0&&fe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?fe.setTextureCube(C,0):C.isData3DTexture?fe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?fe.setTexture2DArray(C,0):fe.setTexture2D(C,0),E.unbindTexture()},this.resetState=function(){O=0,M=0,I=null,E.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}}const xy=new URL("media/acs-tv.jpg",document.baseURI).href;class $a{constructor(){this.color=new et("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new ag().load(xy,e=>{try{const t=document.createElement("canvas");t.width=t.height=8;const i=t.getContext("2d");i.drawImage(e.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,gn).multiplyScalar(2.2)}catch{}this.pending=!0,$a.onReady?.()}),this.texture.colorSpace=gn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Mo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const yy=new Ga(-1,1,1,-1,0,1);class My extends hn{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const Sy=new My;class Xa{constructor(e){this._mesh=new ft(Sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class by extends Mo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ls.clone(e.uniforms),this.material=new vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Mh extends Mo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class wy extends Mo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ey{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new rt);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new by(ma),this.copyPass.material.blending=Fi,this.timer=new mg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mh!==void 0&&(r instanceof Mh?i=!0:r instanceof wy&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ty extends Mo{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const Ay={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vo extends Mo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new rt(e.x,e.y):new rt(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(o,r,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Dn(o,r,{type:zn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Dn(o,r,{type:zn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=Ay;this.highPassUniforms=Ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ls.clone(ma.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,premultipliedAlpha:!0,blending:ya,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new fi,this._fsQuad=new Xa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new rt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new vn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}}vo.BlurDirectionX=new rt(1,0);vo.BlurDirectionY=new rt(0,1);const qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Cy extends Mo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ls.clone(qr.uniforms),this.material=new Jf({name:qr.name,uniforms:this.uniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader}),this._fsQuad=new Xa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Su?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Au?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Eu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const No=new X;function ui(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;No.copy(e),No[i]=0,No.normalize();const u=.5*r/(r+a),c=1-No.angleTo(n)/l;return Math.sign(No[t])===1?c*u:a/(r+a)+u+u*(1-c)}class qu extends qn{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,u=new X,c=new X(e,t,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new X,p=.5/r;for(let g=0,b=0;g<h.length;g+=3,b+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[b+0]=ui(x,u,"z","y",o,i),f[b+1]=1-ui(x,u,"y","z",o,t);break;case 1:x.set(-1,0,0),f[b+0]=1-ui(x,u,"z","y",o,i),f[b+1]=1-ui(x,u,"y","z",o,t);break;case 2:x.set(0,1,0),f[b+0]=1-ui(x,u,"x","z",o,e),f[b+1]=ui(x,u,"z","x",o,i);break;case 3:x.set(0,-1,0),f[b+0]=1-ui(x,u,"x","z",o,e),f[b+1]=1-ui(x,u,"z","x",o,i);break;case 4:x.set(0,0,1),f[b+0]=1-ui(x,u,"x","y",o,e),f[b+1]=1-ui(x,u,"y","x",o,t);break;case 5:x.set(0,0,-1),f[b+0]=ui(x,u,"x","y",o,e),f[b+1]=1-ui(x,u,"y","x",o,t);break}}static fromJSON(e){return new qu(e.width,e.height,e.depth,e.segments,e.radius)}}const Sh=new Map,Yu=new WeakSet,Ry=n=>Yu.has(n);function ie(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,e,t,i,s,o].join("|");let a=Sh.get(r);return a||(a=new wi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new et(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Yu.add(a),Sh.set(r,a)),a}function K(n,e,t,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),r=o>.002?new qu(n,e,t,2,o):new qn(n,e,t);return r.translate(0,e/2,0),new ft(r,i)}function ot(n,e,t,i,s=28){const o=new Kn(n,e,t,s);return o.translate(0,t/2,0),new ft(o,i)}function H(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function ps(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const bh=2.4;function So(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new Us(t);return i.wrapS=i.wrapT=Ma,i.colorSpace=gn,i.anisotropy=8,i}function Ds(n,e){const t=new et(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function wh(n){return So(1024,(e,t)=>{const i=ps(n.length*97+n.charCodeAt(3)),s=16,o=t/s;for(let r=0;r<s;r++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=Ds(n,(i()-.5)*.09),e.fillRect(a,r*o,l,o),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,r*o,1.5,o),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,r*o,t,1.5)}})}function Eh(n,e,t){return So(512,(i,s)=>{const o=ps(e*31+n.charCodeAt(2)),r=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=Ds(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function Py(){return So(512,(n,e)=>{const t=ps(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,o=e/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<e+s;l+=s)n.fillStyle=Ds("#9b958c",(t()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function Ly(){return So(512,(n,e)=>{const t=ps(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Ds("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}function Dy(){return So(512,(n,e)=>{const t=ps(9091),i=2,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ds("#ecebe7",(t()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+t()*.18})`,n.lineWidth=.6+t()*1.6;let l=o*s+t()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(t()-.5)*34,u+=10+t()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,e),n.fillRect(0,o*s-.75,e,1.5)})}function Iy(){return So(512,(n,e)=>{const t=ps(5150),i=4,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ds("#6b7079",(t()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ds("#6b7079",(t()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+t()*s,r*s+t()*s,l?3:1,l?1:3)}}})}const Th={marble:Dy,carpet:Iy,paving:Py,grass:Ly,oak:()=>wh("#c7a47c"),walnut:()=>wh("#94705a"),tile:()=>Eh("#d5dade",4,"#aab0b8"),stone:()=>Eh("#a2a7ae",3,"#7c828b")},Yr=new Map;function Uy(n){const e=Th[n]?n:"oak";return Yr.has(e)||(Yr.set(e,new wi({map:Th[e](),roughness:e==="marble"?.28:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"||e==="carpet"?.95:.75})),Yu.add(Yr.get(e))),Yr.get(e)}function Ny(n,e){const t=new zi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/bh,i.getZ(r)/bh);const o=new ft(t,Uy(e));return o.receiveShadow=!0,o}const lo=.2,cp=.1,Ah=.14,io=1e-4,Ch=.15,Rh=.05,Oy=.28,Oo=n=>Math.round(n*1e3);function Fy(n){const e=new Map,t=(a,l)=>{const u=`${a}:${Oo(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${Oo(a.from[1])}`:`z:${Oo(a.from[0])}`,c=e.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[Oo(c.a),Oo(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(x=>x.a<h&&h<x.b);if(!d.length||d.length>1&&d.every(x=>x.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(x=>x.a<h&&h<x.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<io&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<io),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<io)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?lo:cp)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<io&&u.a-io<=a.c&&a.c<=u.b+io);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function ky(n){const e=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let x=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[b,R]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];x=x.flatMap(([y,T])=>[[y,Math.min(T,b)],[Math.max(y,R),T]].filter(([P,B])=>B-P>1e-6))}for(const[p,g]of x)e.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return e}function By(n,e=n.levels[0]){const t=new Ft,i=[],s=e.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===e.id),a=n.openings.filter(S=>S.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:h}=e.bounds;if(e.elevation===0){const S=K(c-l+.7,.3,h-u+.7,ie("#141927",{rough:.9}),{r:.12});H(S,(l+c)/2,-.305,(u+h)/2),S.receiveShadow=!0,t.add(S)}else{const S=ie("#1d2232",{rough:.9});for(const k of r){const F=K(k.w+lo,xa-.01,k.d+lo,S,{r:0});H(F,k.x+k.w/2,-xa,k.z+k.d/2),F.receiveShadow=!0,t.add(F)}}for(const S of r){const k=Ny(S,S.floor);k.userData={kind:"room",id:S.id},i.push(k),t.add(k)}const d=new fi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:di}),f=o+.06;for(const S of new Set(r.filter(k=>k.active===!1).map(k=>k.id))){const k=r.filter(F=>F.id===S);for(const F of k){const D=new ft(new zi(F.w,F.d),d);D.rotation.x=-Math.PI/2,D.position.set(F.x+F.w/2,f+.002,F.z+F.d/2),D.renderOrder=5,t.add(D)}for(const[F,D,N,A]of ky(k)){const O=Math.hypot(N-F,A-D),M=new ft(new zi(O,f),d);M.position.set((F+N)/2,f/2+.002,(D+A)/2),D===A?M.rotation.y=0:M.rotation.y=Math.PI/2,M.renderOrder=5,t.add(M)}}const m=ie(e.wallColor||"#e7e3db",{rough:.95}),x=ie("#262b3a",{rough:.8}),p=[m,m,x,m,m,m],g=new fi({colorWrite:!1,depthWrite:!1}),b=new wi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=ie("#2c3142",{rough:.6}),y=(S,k,F,D,N,A,O=p,M=t)=>{const I=F-k,U=S.axis==="x"?new qn(I,N-D,A):new qn(A,N-D,I),G=new ft(U,O),z=(k+F)/2;return G.position.set(S.axis==="x"?z:S.c,(D+N)/2,S.axis==="x"?S.c:z),G.castShadow=G.receiveShadow=!0,M.add(G),G},T=new Map,P=(S,k)=>{const F=`${S},${k}`;if(!T.has(F)){const D={nx:S,nz:k,tall:new Ft,curb:new Ft,near:null,up:1};t.add(D.tall,D.curb),T.set(F,D)}return T.get(F)},B=r.filter(S=>!S.outdoor);for(const S of Fy({roomParts:B,openings:a})){const k=S.kind==="exterior",F=k?lo:cp,D=S.a-S.extA,N=S.b+S.extB,A=S.opening?.type;let O=t;if(k&&A!=="open"){const I=(U,G)=>{const z=y(S,D,N,U,G,F+.02,g,t);z.receiveShadow=!1};A==="window"?(I(0,S.opening.sill),I(Math.min(S.opening.head,s),s+.05)):I(0,s+.05)}if(k){const I=P(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);A!=="door"&&y(S,D,N,0,Ah,F,p,I.curb),O=I.tall}if(A==="door"||A==="open")continue;const M=k?s:o;if(A==="window"&&k){const{sill:I,head:U}=S.opening;y(S,D,N,0,I,F,p,O),y(S,D,N,Math.min(U,s),s,F,p,O);const G=y(S,D,N,I,U,.03,b,O);G.castShadow=!1;const z=.05,oe=[[D,D+z,I,U],[N-z,N,I,U],[D,N,I,I+z],[D,N,U-z,U]];N-D>1.2&&oe.push([(D+N)/2-z/2,(D+N)/2+z/2,I,U]);for(const[ue,_e,Pe,Ve]of oe)y(S,ue,_e,Pe,Ve,.07,R,O);continue}A!=="window"&&(y(S,D,N,0,M,F,p,O),!k&&o<s&&(y(S,D,N,o,s,.04,g).receiveShadow=!1))}for(const S of B){const k=new ft(new qn(S.w+lo,.06,S.d+lo),g);k.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),k.castShadow=!0,t.add(k)}const w=Ah/s,_=S=>{const k=S.up===0;S.curb.visible=k,S.tall.visible=!k,S.tall.scale.y=w+(1-w)*S.up*S.up*(3-2*S.up)};return{group:t,floors:i,glass:b,view(S,k){for(const F of T.values()){const D=F.nx*S+F.nz*k;F.near===null?(F.near=D>Ch,F.up=F.near?0:1,_(F)):F.near=D>Ch+(F.near?-Rh:Rh)}},update(S){let k=!1,F=!1;for(const D of T.values()){const N=D.near?0:1;if(D.up===N)continue;const A=S/Oy;D.up=N>D.up?Math.min(N,D.up+A):Math.max(N,D.up-A),_(D),D.up===N?F=!0:k=!0}return k?"moving":F?"stopped":null}}}const us="#a98459",so="#5a4334",qi="#eceae5",Mn="#1b1c21",oo="#9a9fa8",rn=(...n)=>{const e=new Ft;return e.add(...n.flat().filter(Boolean)),e};function ga(n,e=.75){return`#${new et(n).multiplyScalar(e).getHexString()}`}function Pi(n,e,t,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(H(ot(o,o*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return r}function Ph(n,e,t,i){const s=ie(t,{rough:1}),o=ie(ga(t,.82),{rough:1}),r=.2,a=n-r*2,l=[...Pi(n,e,.1,ie(Mn,{rough:.5}),.08),H(K(n,.2,e,o,{r:.05}),0,.1,0),H(K(a,.52,.24,o,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(H(K(r,.36,e,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(H(K(u-.02,.17,e-.3,s,{r:.06}),h,.3,.1));const d=H(K(u-.04,.36,.16,s,{r:.07}),h,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return rn(l)}function Kr(n=Mn){const e=ie(n,{rough:.7}),t=H(K(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,rn(...Pi(.42,.42,.44,e,.04,.015),H(K(.44,.05,.44,e,{r:.02}),0,.42,0),t)}const Lh=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Dh=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Ih=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Zr({pose:n="stand",look:e=0,shirt:t,pants:i="#232a3a"}={}){const s=ie(t||Lh[e%Lh.length],{rough:.85}),o=ie(i,{rough:.85}),r=ie(Dh[e%Dh.length],{rough:.7}),a=ie(Ih[e%Ih.length],{rough:.9}),l=ie("#141414",{rough:.6}),u=new ft(new Di(.105,18,14),r),c=new ft(new Di(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ft;return n==="sit"?(h.add(H(K(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),H(K(.3,.47,.12,o,{r:.04}),0,.02,.36),H(K(.3,.05,.22,l,{r:.02}),0,0,.42),H(K(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),H(K(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),H(K(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),H(K(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),H(K(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),H(K(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(H(K(.13,.82,.15,o,{r:.05}),-.085,.03,0),H(K(.13,.82,.15,o,{r:.05}),.085,.03,0),H(K(.14,.05,.26,l,{r:.02}),-.085,0,.04),H(K(.14,.05,.26,l,{r:.02}),.085,0,.04),H(K(.4,.6,.23,s,{r:.08}),0,.82,0),H(K(.085,.58,.1,s,{r:.04}),-.245,.84,0),H(K(.085,.58,.1,s,{r:.04}),.245,.84,0),H(K(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new X(0,.012,-.012)),h.add(u,c),h}function zy(n){return[H(K(n,.04,.65,ie(us,{rough:.55}),{r:.012}),0,.72,0),...Pi(n,.65,.72,ie(Mn),.06,.02),H(K(.56,.34,.025,ie(Mn,{rough:.3}),{r:.008}),0,.86,-.18),H(K(.2,.1,.12,ie(Mn),{r:.008}),0,.76,-.18)]}function Ms(n,e,t,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(H(K(.008,e,.006,o,{r:0}),-n/2+n/s*a,t,i));return r}const up={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=rn(H(K(n[0],.016,n[1],ie(e,{rough:1}),{r:.006}),0,0,0),H(K(n[0]-.24,.018,n[1]-.24,ie(ga(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Ph(n,.95,e,n>2?3:2),i=H(K(.36,.36,.12,ie("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Ph(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=ie(us,{rough:.6});return rn(H(K(n,.04,.58,e,{r:.015}),0,.36,0),H(K(n-.16,.02,.44,ie(Mn,{rough:.5}),{r:.008}),0,.14,0),...Pi(n,.58,.36,ie(Mn,{rough:.5}),.07,.015),H(K(.24,.035,.17,ie("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),H(ot(.05,.04,.09,ie(qi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new wi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return rn(H(K(n,.36,.4,ie(so,{rough:.6}),{r:.015}),0,.1,0),...Pi(n,.4,.1,ie(Mn),.08,.015),...Ms(n,.3,.13,.2,3,ie(Mn)),H(K(e+.03,t+.03,.035,ie(Mn,{rough:.4}),{r:.008}),0,.72,-.15),H(K(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),H(K(.5,.07,.09,ie("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return rn(H(K(n,.36,.4,ie(so,{rough:.6}),{r:.015}),0,.1,0),...Pi(n,.4,.1,ie(Mn),.08,.015),...Ms(n,.3,.13,.2,3,ie(Mn)))},sideboard({width:n=1.6}){return rn(...Pi(n,.42,.16,ie(Mn),.07,.015),H(K(n,.6,.42,ie(us,{rough:.6}),{r:.015}),0,.16,0),...Ms(n,.54,.19,.21,4,ie(so)),H(ot(.07,.05,.26,ie("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),H(K(.3,.05,.2,ie("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=ie("#b48d63",{rough:.55}),s=rn(H(K(n,.05,.95,i,{r:.02}),0,.71,0),...Pi(n,.95,.71,ie(Mn,{rough:.5}),.1,.028),H(ot(.16,.1,.07,ie(qi,{rough:.4})),0,.76,0)),o=Math.ceil(e/2);for(let r=0;r<e;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:e-o,c=Kr("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=rn(H(K(n-.12,.88,.62,ie("#39424f",{rough:.7}),{r:.015}),0,0,-.04),H(K(n,.05,.86,ie("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(rn(H(ot(.16,.16,.012,ie(Mn,{rough:.4})),s,0,.62),H(ot(.015,.015,.64,ie(oo,{rough:.3,metal:.8}),10),s,0,.62),H(ot(.17,.15,.05,ie("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=ie("#e4e1da",{rough:.6}),i=ie("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=rn(H(K(n,.86,.6,t,{r:.008}),0,0,0),...Ms(n,.78,.06,.3,s,i),H(K(n+.02,.04,.63,ie("#33363d",{rough:.35}),{r:.008}),0,.86,.005),H(K(.58,.012,.5,ie("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),H(K(.5,.012,.38,ie(oo,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),H(ot(.015,.015,.24,ie(oo,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&o.add(H(K(n,.72,.35,t,{r:.008}),0,1.48,-.125),...Ms(n,.66,1.51,.05,s,i),H(K(.7,.1,.42,ie("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=ie("#c5c9d0",{rough:.35,metal:.5});return rn(H(K(.7,1.92,.68,n,{r:.025}),0,0,0),H(K(.66,.008,.005,ie("#7c8088"),{r:0}),0,1.25,.34),H(K(.02,.5,.03,ie("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),H(K(.02,.4,.03,ie("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=ie("#f1efea",{rough:1}),s=rn(H(K(n+.1,.26,2.1+.04,ie(so,{rough:.7}),{r:.03}),0,.04,0),H(K(n+.16,1.02,.1,ie(ga(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),H(K(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),H(K(n+.05,.13,2.1*.63,ie(e,{rough:1}),{r:.06}),0,.4,2.1*.17),H(K(n+.06,.05,.3,ie(ga(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=H(K(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return rn(H(K(.46,.44,.4,ie(us,{rough:.6}),{r:.015}),0,.06,0),...Pi(.46,.4,.06,ie(Mn),.06,.014),H(K(.4,.006,.005,ie(so),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=rn(...Pi(n,.45,.1,ie(Mn),.06,.015),H(K(n,.74,.45,ie(qi,{rough:.6}),{r:.015}),0,.1,0),H(ot(.09,.07,.18,ie("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(H(K(n-.06,.006,.005,ie("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=ps(Math.round(n*1e3)),t=[ie("#3f7d52",{rough:.9}),ie("#4f9462",{rough:.9}),ie("#35694a",{rough:.9})],i=rn(H(ot(.17,.12,.3,ie("#d7d0c4",{rough:.8})),0,0,0),H(ot(.15,.15,.02,ie("#3a2c22",{rough:1})),0,.285,0),H(ot(.015,.02,n*.55,ie("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=e()*Math.PI*2,c=new ft(new Gu(.13+e()*.1,1),t[o%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new wi({color:"#b9c7dc",roughness:.12,metalness:.9});return rn(H(K(n,.62,.48,ie(us,{rough:.6}),{r:.012}),0,.2,0),...Ms(n,.56,.23,.24,2,ie(so)),H(K(n+.03,.04,.5,ie(qi,{rough:.25}),{r:.012}),0,.82,0),H(ot(.19,.15,.1,ie(qi,{rough:.2})),0,.86,.02),H(ot(.012,.012,.2,ie(oo,{rough:.2,metal:.9}),10),0,.86,-.18),H(K(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return rn(H(K(1.7,.56,.78,ie(qi,{rough:.25}),{r:.1}),0,0,0),H(K(1.5,.02,.58,ie("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),H(ot(.014,.014,.2,ie(oo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=ie(qi,{rough:.25}),e=H(ot(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=H(ot(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,rn(H(K(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4,staff:e=!1,look:t=0}){const i=Kr("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...zy(n),i];if(e){const o=Zr({pose:"sit",look:t});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return rn(...s)},person({pose:n="stand",look:e=0,shirt:t,pants:i}){return n!=="sit"?Zr({pose:n,look:e,shirt:t,pants:i}):rn(Kr("#2b2e37"),Zr({pose:n,look:e,shirt:t,pants:i}))},wardrobe({width:n=1.6,height:e=2.1}){return rn(H(K(n,e,.6,ie(qi,{rough:.6}),{r:.015}),0,0,0),...Ms(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),ie("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=ps(Math.round(n*100+e*7)),i=ie(us,{rough:.6}),s=rn(H(K(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(H(K(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(e/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(e-.03)*(a/o);if(s.add(H(K(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,h=.2+t()*.1;s.add(H(K(c,h,.2,ie(r[Math.floor(t()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:e=1.6,staff:t=!1,look:i=1}){const s=ie(qi,{rough:.45}),o=ie(us,{rough:.5}),r=e/2,a=Kr("#2b2e37");return a.position.z=r-1,rn(H(K(n,1.08,.1,s,{r:.02}),0,0,r-.05),H(K(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),H(K(.1,1.08,e,s,{r:.02}),-n/2+.05,0,0),H(K(.1,1.08,e,s,{r:.02}),n/2-.05,0,0),H(K(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),H(K(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),H(K(.5,.32,.025,ie(Mn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...t?[H(Zr({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:e=.9,height:t=1.78}){const i=e/2,s=ie("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return rn(H(K(n,t-.09,e,ie("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),H(K(n*.62,t*.17,.02,s,{r:.005}),0,t*.58,i+.012),H(K(n*.7,.04,.16,ie(oo,{rough:.35,metal:.6}),{r:.01}),0,t*.47,i+.07),H(K(n+.016,.09,e+.016,ie("#1f4e9c",{rough:.4}),{r:.02}),0,t-.09,0))},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,o=e/i,r=ie("#d9d4cb",{rough:.9}),a=ie(us,{rough:.6}),l=new Ft;for(let f=0;f<i;f++){const m=e/2-o*(f+.5);l.add(H(K(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(H(K(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=ie(Mn,{rough:.5}),c=Math.atan2(t,e),h=Math.hypot(t,e),d=H(K(.04,.04,h,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(H(K(.025,.9,.025,u,{r:0}),n/2-.03,t*f,e/2-e*f));return l}},Ca=Object.keys(up);function Hy(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];case"counter":return[e||2.4,n.depth||1.6];case"atm":return[e||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function Gy(n){const e=new Ft;for(const t of n){const i=up[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=is.degToRad(t.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),e.add(s)}return e}const kl=n=>n==null?[]:Array.isArray(n)?n:[n],Bl=n=>n.split(".")[1]||"",Vy=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),Wy={s:1,sec:1,min:60,h:3600};function Uh(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function $y(n){const e=un(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>kl(p).map(f).filter(Boolean),x=(p,g)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const b=kl(g.actions??g.action).filter(R=>R&&R.enabled!==!1);for(const R of kl(g.triggers??g.trigger)){if(!R||R.enabled===!1)continue;const y=R.trigger??R.platform;if(y==="state"&&String(R.to)==="on"||y==="device"&&R.type==="turned_on")for(const P of m(R.entity_id)){const B=b.findIndex(S=>x(S,P));if(B<0)continue;const w=Uh(R.for);let _=null;if(w)_={mode:"for",delay:w};else{const S=b.slice(0,B).filter(k=>k.delay!=null).reduce((k,F)=>k+(Uh(F.delay)??NaN),0);S>0&&(_={mode:"delay",delay:S})}_&&l.set(P,[...l.get(P)||[],{..._,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const b=r(g),R=Bl(g),y=(S,k)=>b.find(F=>a(F)===S)||(i[k]?k:null),T={entity:g,autos:l.get(g)||[]},P=y("auto_off_at",`sensor.${R}_auto_off_at`);P&&(T.tplink={at:P,enabled:y("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:y("auto_off_minutes",`number.${R}_turn_off_in`)});const B=b.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),w=(S,k)=>{let F=0;for(;F<S.length&&S[F]===k[F];)F++;return F},_=B.sort((S,k)=>w(Bl(k),R)-w(Bl(S),R))[0];_&&(T.countdown=_),(T.tplink||T.countdown||T.autos.length)&&t.set(p.id,T)}return t}function Xy(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!Vy(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(Wy[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>t&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-t)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function dp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function qy(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function zl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function Yy(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await $y(n)}catch{s=new Map}r||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=un()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=Xy(f,c,Date.now(),o);m&&h.set(d,m)}t?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const Jr=128,Ky=.024;function Zy(){const n=document.createElement("canvas");n.width=n.height=Jr;const e=n.getContext("2d"),t=new Us(n);t.colorSpace=gn;const i=new Aa(new rr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(Ky),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=dp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=Jr/2;return e.clearRect(0,0,Jr,Jr),e.beginPath(),e.arc(h,h,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(h,h,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,h,h-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",h,h+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:o}}const Fo=[[2200,new et("#ff9438")],[3e3,new et("#ffbd7a")],[4200,new et("#ffe2c2")],[6500,new et("#dfe9ff")]];function Jy(n,e=new et){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<Fo.length-1;i++){const[s,o]=Fo[i],[r,a]=Fo[i+1];if(t<=r)return e.copy(o).lerp(a,(t-s)/(r-s))}return e.copy(Fo[Fo.length-1][1])}function va(n,e=new et){return n.color?e.set(n.color):Jy(n.temp,e)}const Yi="#23262e";function Nt(){return new wi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function ro(n,e){const t=new Qf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function dn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Ha(16777215,0,i,2);return r.position.set(s,e,o),t&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const jy={ceiling(n,e){const t=n.y??e-.14;return{parts:[H(ot(.012,.012,e-t-.05,ie(Yi),8),0,t+.05,0)],glow:[H(ot(.27,.27,.055,Nt(),40),0,t,0)],lights:[ro(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new ft(new Di(.17,32,20),Nt());return i.position.set(0,t,0),{parts:[H(ot(.006,.006,e-t-.15,ie(Yi),6),0,t+.15,0),H(ot(.04,.05,.05,ie(Yi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[ro(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>H(ot(.055,.045,.1,Nt(),20),s,t-.05,0));return{parts:[H(K(.95,.03,.05,ie(Yi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[ro(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=ot(.14,.19,.3,Nt(),32);return{parts:[H(ot(.15,.16,.025,ie(Yi,{rough:.4,metal:.5})),0,0,0),H(ot(.011,.011,1.3,ie(Yi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[H(e,0,1.28,0)],lights:[dn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[H(ot(.065,.075,.02,ie(Yi,{rough:.4,metal:.5})),0,e,0),H(ot(.01,.01,.18,ie(Yi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[H(ot(.085,.125,.17,Nt(),28),0,e+.18,0)],lights:[dn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(dn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[H(K(t,.022,.022,Nt(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=ie("#c9a25a",{rough:.28,metal:.85}),s=Nt(),o=[H(ot(.008,.008,e-t-.12,i,8),0,t+.12,0),H(ot(.07,.03,.06,i,20),0,e-.06,0),H(new ft(new Di(.075,24,16),i),0,t+.05,0),H(ot(.02,.05,.12,i,16),0,t-.1,0)],r=new ft(new _i(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(H(r,0,t-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=K(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(H(f,0,t+.03,0)),o.push(H(ot(.028,.02,.05,i,14),h,t+.03,d));const m=new ft(new Di(.038,16,12),s);m.scale.y=1.35,a.push(H(m,h,t+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new ft(new Vu(.022),s);h.scale.y=1.8,a.push(H(h,Math.cos(c)*.4,t-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[dn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=ie("#b8925a",{rough:.35,metal:.75});return{parts:[H(K(.07,.16,.02,t,{r:.006}),0,e-.08,.11),H(K(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[H(ot(.05,.05,.2,Nt(),24),0,e-.1,.2)],lights:[dn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),dn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(dn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[H(K(t,.045,.04,ie("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[H(K(t-.02,.014,.012,Nt(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=ie("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[H(K(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(H(ot(.008,.008,.05,s,8),h,t-.085,0)),r.push(H(ot(.035,.04,.12,s,18),h,t-.2,0)),a.push(H(ot(.03,.03,.006,Nt(),18),h,t-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=ro((n.intensity??18)/l,t-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(dn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[H(K(i,.02,.07,ie("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[H(K(i-.02,.008,.05,Nt(),{r:.002}),0,t-.026,0)],lights:o,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(dn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[H(K(i,.1,.035,ie("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),H(K(i,.02,.16,ie("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[H(K(i-.04,.012,.012,Nt(),{r:.003}),0,t+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=ie("#2b2e33",{rough:.55,metal:.35});return{parts:[H(ot(.05,.06,.5,t,20),0,e,0),H(ot(.075,.075,.025,t,24),0,e+.58,0)],glow:[H(ot(.052,.052,.08,Nt(),20),0,e+.5,0)],lights:[dn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[H(ot(.065,.065,.012,ie("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[H(ot(.047,.047,.006,Nt(),24),0,t-.017,0)],lights:[ro(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=ie("#b8925a",{rough:.3,metal:.8}),s=K(.02,.02,.14,i,{r:.006});return{parts:[H(K(.06,.08,.015,i,{r:.006}),0,e-.04,.11),H(s,0,e-.01,.18),H(K(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[H(K(t-.04,.006,.03,Nt(),{r:.002}),0,e-.021,.255)],lights:[dn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[H(K(.12,.07,.015,ie("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[H(K(.09,.012,.01,Nt(),{r:.003}),0,e-.026,.118)],lights:[dn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[H(ot(.075,.075,.012,ie("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[H(ot(.055,.055,.014,Nt(),24),0,e+.001,0)],lights:[dn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=ie("#1f2125",{rough:.5,metal:.4}),i=ot(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[H(K(.06,.16,.02,t,{r:.006}),0,e-.08,.11),H(K(.03,.03,.1,t,{r:.006}),0,e+.02,.16),H(K(.17,.02,.17,t,{r:.004}),0,e-.3,.27),H(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>H(K(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+o*.078))],glow:[H(K(.13,.22,.13,Nt(),{r:.01}),0,e-.27,.27)],lights:[dn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=ie("#1d1f24",{rough:.5}),s=[H(ot(.12,.12,.025,i,28),0,e-.025,0)],o=[],r=Nt(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=t+.15-l;s.push(H(ot(.004,.004,e-m-.07,i,6),d,m+.07,f)),o.push(H(new ft(new Di(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[dn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new ft(new _i(i,.022,12,96),Nt());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(H(ot(.003,.003,e-t,ie("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:o,glow:[H(s,0,t,0)],lights:[dn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=ie("#2a2c30",{rough:.45,metal:.5}),i=new Ft;i.add(H(K(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(H(K(.2,.13,.01,Nt(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],o=ro(n.intensity??14,e-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[H(K(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=ie("#eceef0",{rough:.35}),i=ie("#18191d",{rough:.6}),s=new ft(new _i(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ft(new _i(.045,.008,8,40),Nt());return{parts:[H(K(.24,.36,.1,t,{r:.03}),0,e-.18,.16),H(K(.19,.3,.004,i,{r:.02}),0,e-.15,.211),H(s,.17,e-.06,.16),H(K(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[H(o,0,e+.02,.215)],lights:[dn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){if(n.body==="suv")return tM(n);const e=ie(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=ie("#1b2633",{rough:.08,metal:.4}),i=ie("#141518",{rough:.8}),s=ie("#b9bdc3",{rough:.3,metal:.85}),o=[H(K(1.86,.5,4.6,e,{r:.16}),0,.2,0),H(K(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),H(K(1.5,.06,2,e,{r:.03}),0,1.11,-.3),H(K(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),H(K(1.66,.12,.04,ie("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),H(K(1.66,.06,.04,ie("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=ot(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(H(c,l*.82,.34,u*1.45));const h=ot(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(H(h,l*.95,.34,u*1.45))}o.push(H(K(.08,.06,.2,e,{r:.02}),l*.95,.78,.55))}const r=K(.02,.09,.14,Nt(),{r:.01}),a=K(1.2,.015,.02,Nt(),{r:.006});return{parts:o,glow:[H(r,-.935,.66,-1.5),H(a,0,.74,.7)],lights:[dn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=ie(n.color||"#d8cbb8",{rough:.95}),o=ot(.014,.014,t+.2,ie("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(t+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ft,h=8,d=t/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(H(K(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*t/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[H(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=ie("#e6e4df",{rough:.5}),o=ie("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ft;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=H(K(e,r-.008,.02,o,{r:.006}),0,t-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=H(K(e,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[H(K(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),H(K(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),H(K(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=t-.18-d*r-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[H(K(.085,.125,.012,ie("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[H(K(.032,.062,.014,Nt(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=ie("#3a3d44",{rough:.6});return{parts:[H(K(.075,.12,.012,ie("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),H(K(.03,.028,.004,t,{r:.003}),0,e+.014,.118),H(K(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[H(K(.012,.012,.006,Nt(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=ie("#9aa0a8",{rough:.35,metal:.7}),s=new Ft;for(let o=0;o<4;o++){const r=H(K(.62,.012,.13,ie("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ft;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[H(ot(.012,.012,e-t-.12,i,8),0,t+.12,0),H(ot(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[H(new ft(new Di(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Nt()),0,t+.04,0)],lights:n.hasLight===!1?[]:[dn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=ie("#1c1e22",{rough:.55}),o=ie("#2c3036",{rough:.45,metal:.3}),r=(x,p,g,b,R)=>{const y=new ft(x,p);return y.position.set(g,b,R),y},a=(x,p,g,b=o)=>r(new _i(x,p,6,48),b,0,t,g),l=r(new Kn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=di;const u=x=>Array.from({length:8},(p,g)=>{const b=r(new Kn(.0025,.0025,i*2-.01,4),o,0,t,x);return b.rotation.z=g*Math.PI/8,b}),c=r(new Kn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const h=r(new Kn(.035,.035,.008,24),ie("#3a3e46",{rough:.4,metal:.4}),0,t,.06);h.rotation.x=Math.PI/2;const d=new Ft;for(let x=0;x<3;x++){const p=new Ft;p.add(H(K(.12,.075,.006,ie("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=x*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const f=x=>H(K(.022,t-e+.01,.035,s,{r:.008}),x,e+.02,0),m=x=>{const p=r(new Kn(.026,.026,.02,20),o,x,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[H(K(.38,.035,.2,s,{r:.016}),0,e,-.01),H(ot(.022,.022,.014,o,20),.12,e+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=ie(Yi,{rough:.5,metal:.3}),t=new Ft;for(let i=0;i<3;i++){const s=new Ft;s.add(H(K(.16,.06,.01,ie("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[H(ot(.16,.18,.03,e,24),0,0,0),H(ot(.015,.015,.97,e,8),0,.03,0),H(ot(.07,.07,.12,e,20),0,1,0),H(new ft(new _i(.2,.008,6,40),e),0,1.05,.09),t],glow:[H(K(.02,.02,.01,Nt()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new wi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new $a;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[H(K(t+.03,t*.58,.04,ie("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[H(K(.3,.02,.18,ie("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),H(K(.06,.03,.03,ie("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[H(K(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?.42:.3,lights:[dn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[H(K(t,.065,.12,ie("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),H(K(t-.04,.045,.004,ie("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[H(K(.05,.008,.004,Nt(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=ie("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[H(ot(.11,.12,.02,t,20),0,0,0),H(ot(.012,.012,e-.1,t,8),0,.02,0)],H(K(.14,.2,.13,t,{r:.015}),0,e-.1,0),H(ot(.045,.045,.006,ie("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),H(ot(.018,.018,.006,ie("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[H(K(.012,.012,.004,Nt()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return Nh(n,"#9cc8ff")},fridge(){const n=ie("#c5c9d0",{rough:.35,metal:.5}),e=ie("#70747c",{metal:.7,rough:.3});return{parts:[H(K(.7,1.92,.68,n,{r:.025}),0,0,0),H(K(.66,.008,.005,ie("#7c8088"),{r:0}),0,1.25,.34),H(K(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),H(K(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[H(K(.06,.02,.006,Nt(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Nh(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[H(K(.07,.05,.025,ie("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[H(K(.012,.012,.004,Nt(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=ie("#2b3038",{rough:.35,metal:.6}),e=ie("#15171b",{rough:.8}),t=ie("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(P,B,w=.022,_=n)=>{const S=new X(0,P[0],P[1]),k=new X(0,B[0],B[1]),F=new ft(new Kn(w,w,S.distanceTo(k),12),_);return F.position.copy(S).add(k).multiplyScalar(.5),F.quaternion.setFromUnitVectors(new X(0,1,0),k.clone().sub(S).normalize()),F},a=P=>{const B=[],w=new ft(new _i(i,.03,10,48),e),_=new ft(new _i(i-.035,.011,8,48),t);for(const k of[w,_])k.rotation.y=Math.PI/2,k.position.set(0,s,P),B.push(k);for(let k=0;k<8;k++){const F=new ft(new Kn(.003,.003,(i-.04)*2,4),t);F.rotation.x=k*Math.PI/8,F.position.set(0,s,P),B.push(F)}const S=new ft(new Kn(.03,.03,.1,16),t);return S.rotation.z=Math.PI/2,S.position.set(0,s,P),B.push(S),B},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new ft(new Kn(.075,.075,.07,24),ie("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new ft(new Kn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);m.position.x=.07;const x=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(x)*.06,-Math.cos(x)*.06],b=new ft(new qn(.09,.4,.085),ie("#1d2026",{rough:.45}));b.rotation.x=x,b.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const R=new ft(new qn(.094,.16,.012),Nt());R.rotation.x=x,R.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const y=H(K(.15,.05,.26,e,{r:.02}),0,.93,-.28),T=new ft(new Kn(.014,.014,.62,12),e);return T.rotation.z=Math.PI/2,T.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,b,y,T,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,t),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[H(K(e,e,e,ie("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[H(K(.03,.03,.006,Nt()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function Nh(n,e){const o=ie("#eef0f2",{rough:.45}),r=ie("#b9bec7",{rough:.25,metal:.8}),a=ie("#2a2e36",{rough:.5}),l=new Ft,u=new wi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=H(new ft(new Hu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=H(K(.025,.1,.01,ie("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ft;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new ft(new _i(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[H(K(.6,.85,.6,o,{r:.03}),0,0,0),H(K(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),H(ot(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,H(K(.03,.012,.006,Nt(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let ko=null;function Qy(){if(ko)return ko;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),ko=new Us(n),ko.userData.shared=!0,ko}const Oh=new et,Fh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class eM{constructor(e,t){this.cfg=e,this.id=e.id;const i=jy[e.type](e,t);this.group=new Ft,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=is.degToRad(e.rot||0),this.model=new Ft,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Aa(new rr({map:Qy(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Fh[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Fh[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ft(new qn(s,o,r),new fi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new et("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,va(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=Zy(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(Oh.set("#5b6b93")),s.color.copy(Oh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function tM(n){const e=ie(n.paint||"#4a4f57",{rough:.22,metal:.6}),t=ie("#141c26",{rough:.06,metal:.45}),i=ie("#121316",{rough:.85}),s=ie("#2a2c31",{rough:.6}),o=ie("#c3c7cd",{rough:.28,metal:.85}),r=[H(K(1.96,.2,4.7,s,{r:.06}),0,.26,0),H(K(1.94,.62,4.74,e,{r:.12}),0,.42,0),H(K(1.8,.6,2.9,t,{r:.08}),0,1.02,-.32),H(K(1.84,.08,2.95,e,{r:.04}),0,1.6,-.32),H(K(1.86,.05,1.55,e,{r:.03}),0,1,1.55),H(K(1.86,.08,.05,ie("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),H(K(1.3,.22,.04,i,{r:.03}),0,.6,2.37),H(K(1.8,.07,.04,ie("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(H(K(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(H(K(.1,.08,.22,e,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=ot(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(H(h,u*.86,.4,c*1.5));const d=ot(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(H(d,u*1.01,.4,c*1.5)),r.push(H(K(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=K(.02,.09,.14,Nt(),{r:.01}),l=K(1.4,.015,.02,Nt(),{r:.006});return{parts:r,glow:[H(a,-.985,.9,-1.6),H(l,0,1.04,.85)],lights:[dn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const kh=new bi,jr=new X;class hp extends hg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new kt(e,3)),this.setAttribute("uv",new kt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new eu(t,6,1);return this.setAttribute("instanceStart",new Oi(i,3,0)),this.setAttribute("instanceEnd",new Oi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new eu(t,6,1);return this.setAttribute("instanceColorStart",new Oi(i,3,0)),this.setAttribute("instanceColorEnd",new Oi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new jm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),kh.setFromBufferAttribute(t),this.boundingBox.union(kh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)jr.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(jr)),jr.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(jr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new rt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:Ls.merge([Ge.common,Ge.fog,Ge.line]),vertexShader:`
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
		`};class fp extends vn{constructor(e){super({type:"LineMaterial",uniforms:Ls.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Hl=new Jt,Bh=new X,zh=new X,An=new Jt,Cn=new Jt,Ci=new Jt,Gl=new X,Vl=new nn,Rn=new yg,Hh=new X,Qr=new bi,ea=new ur,Ri=new Jt;let Ii,As;function Gh(n,e,t){return Ri.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Ri.multiplyScalar(1/Ri.w),Ri.x=As/t.width,Ri.y=As/t.height,Ri.applyMatrix4(n.projectionMatrixInverse),Ri.multiplyScalar(1/Ri.w),Math.abs(Math.max(Ri.x,Ri.y))}function nM(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Rn.start.fromBufferAttribute(s,a),Rn.end.fromBufferAttribute(o,a),Rn.applyMatrix4(t);const u=new X,c=new X;Ii.distanceSqToSegment(Rn.start,Rn.end,c,u),c.distanceTo(u)<As*.5&&e.push({point:c,pointOnLine:u,distance:Ii.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function iM(n,e,t){const i=e.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-e.near;Ii.at(1,Ci),Ci.w=1,Ci.applyMatrix4(e.matrixWorldInverse),Ci.applyMatrix4(i),Ci.multiplyScalar(1/Ci.w),Ci.x*=o.x/2,Ci.y*=o.y/2,Ci.z=0,Gl.copy(Ci),Vl.multiplyMatrices(e.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(An.fromBufferAttribute(l,d),Cn.fromBufferAttribute(u,d),An.w=1,Cn.w=1,An.applyMatrix4(Vl),Cn.applyMatrix4(Vl),An.z>h&&Cn.z>h)continue;if(An.z>h){const R=An.z-Cn.z,y=(An.z-h)/R;An.lerp(Cn,y)}else if(Cn.z>h){const R=Cn.z-An.z,y=(Cn.z-h)/R;Cn.lerp(An,y)}An.applyMatrix4(i),Cn.applyMatrix4(i),An.multiplyScalar(1/An.w),Cn.multiplyScalar(1/Cn.w),An.x*=o.x/2,An.y*=o.y/2,Cn.x*=o.x/2,Cn.y*=o.y/2,Rn.start.copy(An),Rn.start.z=0,Rn.end.copy(Cn),Rn.end.z=0;const x=Rn.closestPointToPointParameter(Gl,!0);Rn.at(x,Hh);const p=is.lerp(An.z,Cn.z,x),g=p>=-1&&p<=1,b=Gl.distanceTo(Hh)<As*.5;if(g&&b){Rn.start.fromBufferAttribute(l,d),Rn.end.fromBufferAttribute(u,d),Rn.start.applyMatrix4(r),Rn.end.applyMatrix4(r);const R=new X,y=new X;Ii.distanceSqToSegment(Rn.start,Rn.end,y,R),t.push({point:y,pointOnLine:R,distance:Ii.origin.distanceTo(y),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Vh extends ft{constructor(e=new hp,t=new fp({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let r=0,a=0,l=t.count;r<l;r++,a+=2)Bh.fromBufferAttribute(t,r),zh.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Bh.distanceTo(zh);const o=new eu(s,2,1);return e.setAttribute("instanceDistanceStart",new Oi(o,1,0)),e.setAttribute("instanceDistanceEnd",new Oi(o,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ii=e.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;As=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),ea.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=As*.5;else{const h=Math.max(s.near,ea.distanceToPoint(Ii.origin));u=Gh(s,h,l.resolution)}if(ea.radius+=u,Ii.intersectsSphere(ea)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Qr.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=As*.5;else{const h=Math.max(s.near,Qr.distanceToPoint(Ii.origin));c=Gh(s,h,l.resolution)}Qr.expandByScalar(c),Ii.intersectsBox(Qr)!==!1&&(i?nM(this,t):iM(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Hl),this.material.uniforms.resolution.value.set(Hl.z,Hl.w))}}const $n={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Wl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},sM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},pp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},ta=72,oM=2.5,Wh=.02;class rM{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ft,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=pp[e.wall];const t=new Ft;t.position.z=.1+.105;const i=ie("#f3f4f6",{rough:.35});this.led=new wi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=K(.8,.012,.075,ie("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ft,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Us(this.canvas),this.tex.colorSpace=gn;const s=ie("#fbfbfc",{rough:.18}),o=ie("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(H(K(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new ft(new zi(.1,.0375),new fi({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(H(K(.94,.29,.21,i,{r:.05}),0,-.145,0),H(K(.9,.2,.012,s,{r:.006}),0,-.075,.104),H(K(.82,.03,.09,ie("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),H(K(.94,.006,.012,ie("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,H(K(.115,.05,.004,ie("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),H(this.screen,.3,.005,.1135),H(K(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Ha(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new hp;if(l.setPositions(new Float32Array(ta*6)),l.setColors(new Float32Array(ta*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(Md),this.flowCol.setUsage(Md),this.flow=new Vh(l,new fp({linewidth:2.4,vertexColors:!0,blending:ya,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Wh-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ft;c.rotation.y=u*Math.PI/2;const h=new Vh(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Wh-(e.y+this.flow.position.y),this.seeds=Array.from({length:ta},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new ft(new qn(1.2,.6,.6),new fi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new et($n.cool),this.goalColor=this.color.clone(),this.speed=Wl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:o}){const r=ie("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(H(K(.64,.035,.64,s,{r:.012}),0,-.035,0),H(K(.38,.004,.38,o,{r:.004}),0,-.038,0),H(this.screen,.2,-.039,.2),H(K(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=K(.46,.006,.05,r,{r:.004}),u=new Ft;u.rotation.y=a*Math.PI/2,u.add(H(l,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(H(K(1.2,.02,.16,s,{r:.006}),0,-.02,0),H(K(1.12,.004,.1,r,{r:.002}),0,-.022,0),H(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(H(K(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(H(K(.52,1.76,.3,i,{r:.05}),0,0,0),H(K(.48,1.3,.012,s,{r:.01}),0,.08,.15),H(K(.42,.2,.012,r,{r:.01}),0,1.42,.152),H(this.screen,0,1.2,.158),H(K(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new et($n[e.mode]||$n.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set($n[e.mode]||$n.cool),this.speed=Wl[e.fan]??Wl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:sM[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=is.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=is.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=oM*h,x=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,b=Math.max(0,this.floorY-g);d[f]=c.u*(x+b*.5)+p,d[f+1]=g+b,d[f+2]=o*m+b*.6};for(let c=0;c<ta;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,e.array,c*6),u(h,f,e.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=r*m,t.array[c*6+1]=a*m,t.array[c*6+2]=l*m,t.array[c*6+3]=r*m*.1,t.array[c*6+4]=a*m*.1,t.array[c*6+5]=l*m*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class aM{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ft,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=pp[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Us(this.canvas),this.tex.colorSpace=gn;const t=new Ft;t.position.z=.11,this.led=new wi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(H(K(.11,.14,.022,ie("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),H(new ft(new zi(.084,.105),new fi({map:this.tex,toneMapped:!1})),0,.008,.0125),H(K(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Ha(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ft(new qn(.45,.45,.4),new fi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new et($n.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new et($n[e.mode]||$n.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set($n[e.mode]||$n.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const lM=n=>n.type==="thermostat"?new aM(n):new rM(n),Ra=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Fn=.04,cM=1/0,uM=.45,$h=.6;function Xh(n,e,t,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let h=0;h<=i&&h<e;h++)c+=o[u+h];for(let h=0;h<e;h++)r[u+h]=c/s,h+i+1<e&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=r[c*e+l];for(let c=0;c<t;c++)o[c*e+l]=u/s,c+i+1<t&&(u+=r[(c+i+1)*e+l]),c-i>=0&&(u-=r[(c-i)*e+l])}}return o}const qh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function dM(n,e,t){const i=new Ft,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-o)/Fn)),c=Math.max(1,Math.ceil((l-r)/Fn)),h=n.roomParts.filter(T=>T.level===t.id),d=[...new Set(h.map(T=>T.id))],f=new Int16Array(u*c).fill(-1);for(const T of h){const P=d.indexOf(T.id),B=Math.max(0,Math.floor((T.x-o)/Fn)),w=Math.min(u,Math.ceil((T.x+T.w-o)/Fn)),_=Math.max(0,Math.floor((T.z-r)/Fn)),S=Math.min(c,Math.ceil((T.z+T.d-r)/Fn));for(let k=_;k<S;k++)f.fill(P,k*u+B,k*u+w)}const m=new Set(e.flatMap(T=>T.members)),x=n.lights.filter(T=>T.level===t.id&&!T.plate&&(m.has(T.id)||!T.dumb&&!T.device));if(!x.length)return{group:i,meshes:s};const p=x.map(T=>d.indexOf(T.room)),g=d.map((T,P)=>x.map((B,w)=>w).filter(B=>p[B]===P)),b=new Int16Array(u*c).fill(-1),R=new Float32Array(u*c).fill(1/0);for(let T=0;T<c;T++){const P=r+(T+.5)*Fn;for(let B=0;B<u;B++){const w=f[T*u+B];if(w<0)continue;const _=o+(B+.5)*Fn;let S=1/0,k=-1;for(const F of g[w]){const D=_-x[F].pos[0],N=P-x[F].pos[1],A=D*D+N*N;A<S&&(S=A,k=F)}b[T*u+B]=k,R[T*u+B]=Math.sqrt(S)}}const y=Math.max(1,Math.round(uM/Fn));return e.forEach((T,P)=>{const B=new Set(x.map((Y,j)=>T.members.includes(Y.id)?j:-1).filter(Y=>Y>=0));if(!B.size)return;const w=new Set([...B].map(Y=>d.indexOf(x[Y].room)));let _=0;const S=[...B];for(let Y=0;Y<S.length;Y++)for(let j=Y+1;j<S.length;j++)_=Math.max(_,Math.hypot(x[S[Y]].pos[0]-x[S[j]].pos[0],x[S[Y]].pos[1]-x[S[j]].pos[1]));const k=Math.max($h+.3,Math.min(cM,1.05*_/2)),F=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)B.has(b[Y])&&R[Y]<k&&w.has(f[Y])&&(F[Y]=1);for(const Y of B){const[j,Se]=x[Y].pos,Qe=Math.ceil($h/Fn),Fe=Math.round((j-o)/Fn),_t=Math.round((Se-r)/Fn);for(let Vt=Math.max(0,_t-Qe);Vt<Math.min(c,_t+Qe+1);Vt++)for(let xt=Math.max(0,Fe-Qe);xt<Math.min(u,Fe+Qe+1);xt++)(xt-Fe)**2+(Vt-_t)**2<=Qe*Qe&&w.has(f[Vt*u+xt])&&(F[Vt*u+xt]=1)}const D=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)w.has(f[Y])&&(D[Y]=1);const N=Xh(F,u,c,y),A=Xh(D,u,c,y),O=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)O[Y]=D[Y]&&A[Y]>.001?N[Y]/A[Y]:0;const M=document.createElement("canvas");M.width=u,M.height=c;const I=M.getContext("2d"),U=I.createImageData(u,c),G=new et(T.color||Ra[P%Ra.length]),[z,oe,ue]=[G.r*255,G.g*255,G.b*255];for(let Y=0;Y<u*c;Y++){const j=O[Y],Se=qh(.4,.5,j),Qe=Se*(1-qh(.5,.62,j)),Fe=Se*.32+Qe*.68;U.data[Y*4]=z,U.data[Y*4+1]=oe,U.data[Y*4+2]=ue,U.data[Y*4+3]=Math.round(Fe*255)}I.putImageData(U,0,0);const _e=new Us(M);_e.colorSpace=gn;const Pe=new ft(new zi(u*Fn,c*Fn),new fi({map:_e,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.set(o+u*Fn/2,.008+(e.length-P)*.002,r+c*Fn/2),Pe.renderOrder=2+e.length-P;const Ve=new Uint8Array(u*c);for(let Y=0;Y<u*c;Y++)Ve[Y]=O[Y]>.45?1:0;Pe.userData={kind:"zone",id:T.id,level:0,goal:0,mask:Ve,W:u,H:c},i.add(Pe),s.set(T.id,Pe)}),{group:i,meshes:s}}const hM=4;function fM(){const n=new wi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new ft(new zu(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new ft(new Di(.12,20,14),n);t.position.y=1.08+.12;const i=new Ft;i.add(e,t);const s=new ft(new Wu(.22,.3,40),new fi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:di}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ft;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function pM(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=fM();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new X,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,b)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(b.pos[0]-c.pos[0],b.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=is.degToRad(p.rot||0),!0}l.lying=!1;const d=is.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let x=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),R=Math.hypot(g-f,b-m);(!x||R<x.d)&&(x={d:R,cx:g,cz:b})}return x&&(f=x.cx,m=x.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const h=1-Math.exp(-l*hM);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const mp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],mM=n=>mp.some(e=>n[e]),gM=n=>n.userData?.live===!0;function gp(n){return!gM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function vM(n){return gp(n)?["bake",n.type,...mp.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function $l(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new nn;for(const d of o){if(e(d)||t(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const x=m.index?m.toNonIndexed():m.clone();l.push(x),x.attributes.normal||x.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),x.applyMatrix4(u);const p=u.determinant()<0,g=x.attributes.position.count,b=[].concat(d.material),R=Array.isArray(d.material)&&x.groups.length?x.groups:[{start:0,count:g,materialIndex:0}];let y=!1;for(const T of R){const P=b[T.materialIndex];if(!P)continue;const B=Math.min(T.count,g-T.start);if(B<=0)continue;const w=`${vM(P)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const _=r.get(f);_.has(w)||_.set(w,{mat:P,bake:gp(P),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),_.get(w).parts.push({g:x,start:T.start,count:B,color:P.color,vc:P.vertexColors,flip:p}),y=!0}y&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const x=m.parts.reduce((_,S)=>_+S.count,0),p=mM(m.mat),g=new Float32Array(x*3),b=new Float32Array(x*3),R=p?new Float32Array(x*2):null,y=m.bake?new Float32Array(x*3):null;let T=0;for(const _ of m.parts){const S=_.g.attributes.position,k=_.g.attributes.normal,F=_.g.attributes.uv,D=_.g.attributes.color;for(let N=0;N<_.count;N++){let A=_.start+N;if(_.flip){const M=N%3;M&&(A+=M===1?1:-1)}const O=T+N;if(g[O*3]=S.getX(A),g[O*3+1]=S.getY(A),g[O*3+2]=S.getZ(A),b[O*3]=k.getX(A),b[O*3+1]=k.getY(A),b[O*3+2]=k.getZ(A),R&&(R[O*2]=F?F.getX(A):0,R[O*2+1]=F?F.getY(A):0),y){let M=_.color.r,I=_.color.g,U=_.color.b;_.vc&&D&&(M*=D.getX(A),I*=D.getY(A),U*=D.getZ(A)),y[O*3]=M,y[O*3+1]=I,y[O*3+2]=U}}T+=_.count}const P=new hn;P.setAttribute("position",new ei(g,3)),P.setAttribute("normal",new ei(b,3)),R&&P.setAttribute("uv",new ei(R,2)),y&&P.setAttribute("color",new ei(y,3)),P.computeBoundingSphere(),P.computeBoundingBox(),h.push(P);let B=m.mat;m.bake&&(B=m.mat.clone(),B.vertexColors=!0,B.color.setRGB(1,1,1),h.push(B));const w=new ft(P,B);w.castShadow=m.cast,w.receiveShadow=m.recv,w.renderOrder=m.order,w.layers.mask=m.layers,w.userData.batched=!0,m.mat.colorWrite===!1&&(w.userData.blocker=!0),w.matrixAutoUpdate=!1,d.add(w),c.push(w)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const Xl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,_M=`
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
}`,xM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,yM=`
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
}`,na=(n,e,t={})=>new Dn(Math.max(1,n),Math.max(1,e),{type:zn,minFilter:En,magFilter:En,depthBuffer:!1,...t});class MM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=e,this.samples=o,this.sceneA=na(4,4,{depthBuffer:!0,samples:o}),this.sceneB=na(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:na(4,4),b:na(4,4)})),this.down=new vn({uniforms:{tex:{value:null},texel:{value:new rt},threshold:{value:i},knee:{value:s}},vertexShader:Xl,fragmentShader:_M,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new vn({uniforms:{tex:{value:null},dir:{value:new rt}},vertexShader:Xl,fragmentShader:xM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new vn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Xl,fragmentShader:yM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Xa(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),o=Math.ceil(t/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let su=null;const ou={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Yh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function SM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(t,s),a=n.indexOf(Yh,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+t.length,u=a+Yh.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function bM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(su)return;su={lightCull:n,oneTapLampShadows:e};const t=Dt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=SM(i,r,a,l);u?(i=u,ou[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(t.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,ou.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const wM=()=>su,ru="house3d.quality",EM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function TM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function AM(){try{const n=localStorage.getItem(ru);return n==="low"||n==="high"?n:null}catch{return null}}function CM(n){try{n==="low"||n==="high"?localStorage.setItem(ru,n):localStorage.removeItem(ru)}catch{}}function RM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&CM(n==="auto"?null:n);const e=TM(),t=AM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:EM.test(e)||i,source:"auto",gpu:e}}const es=RM();console.info(`[house3d] quality: ${es.low?"low":"high"} (${es.source}; GPU: ${es.gpu||"unknown"})`);const vp="house3d:layout",Ku="house3d.gfx",_p=n=>{try{return localStorage.getItem(n)}catch{return null}},Zu=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function xp(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=_p(vp);return e==="split"||e==="stack"?e:null}function PM(n){Zu(vp,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const yp={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Mp={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},LM=es.low?{...yp}:{...Mp},au={low:{...yp},full:{...Mp}};function Ju(){try{return JSON.parse(_p(Ku)||"{}")||{}}catch{return{}}}const ri=()=>({...LM,...Ju()});function lu(n){return Zu(Ku,JSON.stringify({...Ju(),...n})),ri()}function DM(){return Zu(Ku,null),ri()}const Sp=()=>Object.keys(Ju()).length>0;function Pa(){document.documentElement.classList.toggle("lowpower",!!ri().flatUI)}const IM="#0a0e1a",Vn=is.degToRad,ia=is.clamp,UM=6,NM=89,OM=.3,FM=1.2,sa=1,kM=.35;function bp(n,e,t,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=IM,renderer:d=null,graphics:f=null}){const m={...ri(),...f};bM({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const x=wM(),p=d||new _y({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,b=(L,q,te={})=>n.addEventListener(L,q,{...te,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=Fa,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=Xo,p.shadowMap.autoUpdate=!1;const R=new Hm;R.background=new et(h);const y=new Jn(24,1,.5,120),{minX:T,minZ:P,maxX:B,maxZ:w}=e.bounds,_=new X((T+B)/2,0,(P+w)/2),S=Math.max(B-T,w-P),k=new Map(e.levels.map(L=>[L.id,L]));let F=k.get(c)||e.levels[0];const D=e.camera.azimuth,N=e.camera.elevation,A=[];let O=null,M=3,I=!1;const U=new Map,G=new Map;let z=null;const oe=.15;for(const L of e.levels){const q=new Ft;q.position.y=L.elevation;const te=By(e,L),de=Gy(e.furniture.filter(Me=>Me.level===L.id));q.add(te.group,de),R.add(q),U.set(L.id,{group:q,house:te}),m.batch&&(A.push($l(te.group,{isScope:Me=>Me.parent===te.group&&Me.isGroup})),A.push($l(de)))}const ue=A.flatMap(L=>L.made.filter(q=>q.userData.blocker));for(const L of ue)L.visible=!1;const _e=new Map,Pe=pM(e,L=>U.get(L)?.group),Ve=[],Y=[];for(const L of e.lights){const q=new eM(L,k.get(L.level).wallHeight);_e.set(L.id,q),U.get(L.level).group.add(q.group);for(const te of q.lights)te.userData.canShadow&&(te.shadow.autoUpdate=!1,Ve.push(te.shadow),Y.push(te))}const j=[..._e.values()].filter(L=>L.movie);$a.onReady=()=>tn(2);const Se={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Qe=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),Fe=()=>m.lampShadows?Math.max(0,Math.min(Qe,m.lampShadowCap??Qe)):0,_t=L=>L.lights.some(q=>q.intensity>0);function Vt(L){if(m.shadowMix!==!1)return null;if(O?.castShadow)return"SpotLight";for(const q of L){const te=q.lights.find(de=>de.userData.canShadow);if(te)return te.type}return null}const xt=(L,q)=>L.lights.some(te=>te.userData.canShadow&&(!q||te.type===q));let Rt=null;const Wt=(L,q)=>L.lights.find(te=>te.userData.canShadow&&(!q||te.type===q))?.type;function bt(L=!1){const q=[..._e.values()].filter(Ae=>Ae.cfg.level===F.id).sort((Ae,We)=>(m.lightBudget?_t(We)-_t(Ae):0)||(Se[Ae.cfg.type]??9)-(Se[We.cfg.type]??9)),te=Vt(q);if(L&&Rt&&Rt.level===F.id&&Rt.only===te){const Ae={...Rt.counts},We=new Set,nt=new Set,Lt=qt=>{const Ei=Wt(qt,te);Ei&&Ae[Ei]>0&&!We.has(qt)&&(We.add(qt),Ae[Ei]--,nt.add(qt.cfg.room))};for(const qt of q)nt.has(qt.cfg.room)||Lt(qt);for(const qt of q)Lt(qt);for(const qt of _e.values()){const Ei=We.has(qt);for(const tl of qt.lights)tl.userData.canShadow&&(tl.castShadow=Ei&&(!te||tl.type===te))}return}const de=[],Me=new Set;for(const Ae of q){if(de.length>=Fe())break;xt(Ae,te)&&!Me.has(Ae.cfg.room)&&(de.push(Ae),Me.add(Ae.cfg.room))}for(const Ae of q){if(de.length>=Fe())break;xt(Ae,te)&&!de.includes(Ae)&&de.push(Ae)}for(const Ae of _e.values()){const We=de.includes(Ae);for(const nt of Ae.lights)nt.userData.canShadow&&(nt.castShadow=We&&(!te||nt.type===te))}const Ye={PointLight:0,SpotLight:0};for(const Ae of de){const We=Wt(Ae,te);We in Ye&&Ye[We]++}Rt={level:F.id,only:te,counts:Ye}}const yt=new Map;for(const L of e.acs){const q=lM(L);yt.set(L.id,q),U.get(L.level).group.add(q.group)}if(m.batch){const L=q=>q.userData?.anim===!0;for(const q of[..._e.values(),...yt.values()])A.push($l(q.group,{isScope:L}))}let jt=[];function xn(){for(const[L,{group:q}]of U)q.visible=k.get(L).elevation<=F.elevation;for(const L of[..._e.values(),...yt.values()])L.group.visible=L.cfg.level===F.id;jt=[...[..._e.values()].filter(L=>L.group.visible).map(L=>L.hit),...[...yt.values()].filter(L=>L.group.visible).map(L=>L.hit),...U.get(F.id).house.floors],bt(),Z.target.position.set(_.x,F.elevation,_.z),z?.(),M=3}function Xt(L){const q=Vn(D),te=Math.sin(q)*3.2+1.5,de=Math.cos(q)*3.2-1.5,Me=Vn(L-D),Ye=Math.cos(Me),Ae=Math.sin(Me);Z.position.set(_.x+te*Ye+de*Ae,F.elevation+10,_.z+de*Ye-te*Ae)}const Qt=new lg(9348863,724503,.42);R.add(Qt);const Z=new Yd(11124991,.6);Z.castShadow=!1,Z.shadow.mapSize.set(2048,2048);const on=Z.shadow.camera;on.left=on.bottom=-S*.85,on.right=on.top=S*.85,on.near=1,on.far=30,xn(),Z.shadow.bias=-8e-4,Z.shadow.normalBias=.04,Z.shadow.radius=4,R.add(Z,Z.target);const Pt=Vn(e.north||0),W=new X(Math.sin(Pt),0,-Math.cos(Pt)),E=new X(Math.cos(Pt),0,Math.sin(Pt)),ee=new Yd(16771010,0);ee.castShadow=!0,O=ee,ee.shadow.mapSize.setScalar(m.sunDetail),Object.assign(ee.shadow.camera,{left:-S*.85,bottom:-S*.85,right:S*.85,top:S*.85,near:1,far:40}),ee.shadow.bias=-8e-4,ee.shadow.normalBias=.04,ee.shadow.radius=3,R.add(ee,ee.target);const le=new Map;for(const L of e.openings){if(L.type!=="window")continue;const q=L.from[1]===L.to[1],te=Math.abs(q?L.to[0]-L.from[0]:L.to[1]-L.from[1]),de=[(L.from[0]+L.to[0])/2,(L.from[1]+L.to[1])/2],Me=(Ye,Ae)=>e.roomParts.find(We=>We.level===L.level&&Ye>We.x&&Ye<We.x+We.w&&Ae>We.z&&Ae<We.z+We.d);for(const Ye of[1,-1]){const Ae=q?0:Ye,We=q?Ye:0,nt=Me(de[0]-Ae*.15,de[1]-We*.15);!nt||Me(de[0]+Ae*.15,de[1]+We*.15)||(le.has(nt.id)||le.set(nt.id,[]),le.get(nt.id).push({nx:Ae,nz:We,area:te*Math.max(.3,(L.head??2.1)-(L.sill??.85)),level:L.level,mid:de,len:te,sill:L.sill??.85,head:L.head??2.1}))}}const fe=[];for(const[L,q]of le){const te=e.roomParts.filter(Lt=>Lt.id===L),de=Math.min(...te.map(Lt=>Lt.x)),Me=Math.max(...te.map(Lt=>Lt.x+Lt.w)),Ye=Math.min(...te.map(Lt=>Lt.z)),Ae=Math.max(...te.map(Lt=>Lt.z+Lt.d)),We=k.get(te[0].level),nt=new Ha(16773596,0,Math.max(Me-de,Ae-Ye)*1.3,1.4);nt.position.set((de+Me)/2,We.elevation+We.wallHeight*.75,(Ye+Ae)/2),R.add(nt),fe.push({light:nt,wins:q,level:We.id})}const Te=[];for(const L of le.values())for(const q of L){const te=k.get(q.level),de=te.elevation+(q.sill+q.head)/2,Me=new Qf(14674687,0,7,1.05,1,1.6);Me.position.set(q.mid[0]+q.nx*.25,de,q.mid[1]+q.nz*.25),Me.target.position.set(q.mid[0]-q.nx*2.4,te.elevation,q.mid[1]-q.nz*2.4),Me.castShadow=!1,Me.visible=m.windowLight,R.add(Me,Me.target),Te.push({beam:Me,w:q,level:te.id})}const ke=(L,q=null)=>{const te=document.createElement("canvas");te.width=te.height=128;const de=te.getContext("2d");if(q)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=L,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(q,64,68);else{const Ye=de.createRadialGradient(64,64,0,64,64,64);Ye.addColorStop(0,L),Ye.addColorStop(.25,L),Ye.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=Ye,de.fillRect(0,0,128,128)}const Me=new Us(te);return Me.colorSpace=gn,Me},he=new Aa(new rr({map:ke("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));he.scale.setScalar(S*.16),he.visible=!1,R.add(he);const me=new Aa(new rr({map:ke("#ff6b5a","N"),transparent:!0,depthWrite:!1}));me.scale.setScalar(.9),R.add(me);let De=null;function Je(){const L=new X(_.x,F.elevation,_.z);me.position.copy(L).addScaledVector(W,S*.5+.45).setY(F.elevation+.35);const q=De?Vn(De.elevation):-1,te=Math.max(0,Math.sin(q)),de=Math.min(1,Math.max(0,De?De.elevation/25:0)),Me=De?Vn(De.azimuth):0,Ye=W.clone().multiplyScalar(Math.cos(Me)).addScaledVector(E,Math.sin(Me)).multiplyScalar(Math.cos(q)).setY(Math.sin(q)).normalize();ee.position.copy(L).addScaledVector(Ye,18),ee.target.position.copy(L),ee.intensity=te>0?.6+2.6*de:0;for(const Ae of fe){let We=0,nt=0;for(const Lt of Ae.wins)We+=Lt.area,nt+=Lt.area*Math.max(0,Lt.nx*Ye.x+Lt.nz*Ye.z);Ae.light.intensity=te>0&&Ae.level===F.id?de*(.2*We+.8*nt):0,Ae.light.color.set("#dfe9ff").lerp(new et("#ffe2b8"),Math.min(1,nt/Math.max(We,.01)))}ee.color.set("#ff9a52").lerp(new et("#fff3dc"),de),Z.intensity=.6*(1-de),Qt.intensity=.42+.3*de;for(const{beam:Ae,w:We,level:nt}of Te){const Lt=Math.max(0,We.nx*Ye.x+We.nz*Ye.z)*Math.cos(q);Ae.intensity=te>0&&nt===F.id?de*We.area*(2.2+9*Lt):0,Ae.color.set("#dfeaff").lerp(new et("#ffd7a0"),Math.min(1,Lt*1.5))}for(const Ae of U.values()){const We=Ae.house.glass;We&&(We.emissive.set("#3d5fae").lerp(new et("#e6f0ff"),de),We.emissiveIntensity=.5+1.1*de,We.opacity=.22+.25*de)}Qt.color.set("#8ea6ff").lerp(new et("#bcd4ff"),de),he.visible=te>0,he.position.copy(L).addScaledVector(Ye,S*1.15),he.material.color.set("#ffb36b").lerp(new et("#ffffff"),de)}Je(),z=Je;let Ie=null,we=null;function tt(){if(we){for(const L of we.passes)L.dispose?.();we.dispose(),Ie?.dispose(),we=null,Ie=null}}function ct(){we||(Ie=new Dn(4,4,{type:zn,samples:4}),we=new Ey(p,Ie),we.addPass(new Ty(R,y)),we.addPass(new vo(new rt(4,4),.34,.5,1)),we.addPass(new Cy),we.setPixelRatio(p.getPixelRatio()),Ke&&gt&&we.setSize(Ke,gt))}let ut=null;const J=new rt;function ze(){ut||(ut=new MM(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(J),ut.setSize(J.x,J.y))}const ge={PointLight:3,SpotLight:2},Be=4,$e=8,xe={PointLight:0,SpotLight:0},lt=new Set(Te.map(L=>L.beam));let je=null,Gt=!1,Ut="";const In=L=>{for(let q=L.parent;q;q=q.parent)if(!q.visible)return!1;return!0};function Hn(){if(je||(je=[],R.traverse(L=>{(L.isPointLight||L.isSpotLight)&&je.push(L)})),!m.lightBudget){if(Gt){for(const L of je)L.visible=lt.has(L)?m.windowLight:!0;Gt=!1}return}if(Gt=!0,m.shadowMix===!1&&O){const L=!!m.sunShadows&&O.intensity>0;O.castShadow!==L&&(O.castShadow=L,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const L=[..._e.values()].filter(q=>q.cfg.level===F.id&&_t(q)).map(q=>q.cfg.id).join(",")+`|sun:${!!O?.castShadow}`;if(L!==Ut){Ut=L;const q=new Map(Y.map(de=>[de,de.castShadow]));bt(!0);let te=!1;for(const[de,Me]of q)de.castShadow!==Me&&(de.shadow.needsUpdate=!0,te=!0);te&&(p.shadowMap.needsUpdate=!0)}}for(const L of["PointLight","SpotLight"]){const q=[],te=[];for(const Me of je)if(Me.type===L){if(lt.has(Me)&&!m.windowLight){Me.visible=!1;continue}In(Me)&&(Me.intensity>0||Me.castShadow?q:te).push(Me)}q.length>xe[L]&&(xe[L]=Math.min($e,Math.max(ge[L],Math.ceil(q.length/Be)*Be))),xe[L]=Math.max(xe[L],ge[L]),q.sort((Me,Ye)=>Ye.castShadow-Me.castShadow||Ye.intensity-Me.intensity);let de=xe[L];for(const Me of q)Me.visible=de>0,de--;for(const Me of te)Me.visible=de>0,de--}}let Yn=null,ms=[];const Hi={calls:0,tris:0},Tn=p.getContext();let V=0,ae=0,ve=null;function Le(){R.traverse(L=>{L.isLight&&L.shadow?.map&&(L.shadow.map.dispose(),L.shadow.map=null,L.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,M=3}function Ne(L){if(L<V)return;V=L+2e3;const q=Tn.getError();for(let te=0;te<8&&Tn.getError()!==Tn.NO_ERROR;te++);if(q!==Tn.INVALID_OPERATION&&q!==Tn.OUT_OF_MEMORY){ae=0;return}ae++,ae===2?(console.warn(`[house3d] GL error ${q} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&we&&tt(),Le()):ae===4&&m.lampShadows&&(ve=`lamp shadows off for this session (GL error ${q})`,console.warn(`[house3d] ${ve}`),m.lampShadows=!1,Ut="",bt(),Le())}const Ue=L=>{const q=Yn?performance.now():0;Yn&&ms.push(q),Yn&&p.info.reset(),Ce(L),Ne(performance.now()),Yn&&(Yn.push(performance.now()-q),Hi.calls=p.info.render.calls,Hi.tris=p.info.render.triangles)},Ce=L=>{Hn();const q=ue.length>0&&p.shadowMap.needsUpdate;if(q)for(const te of ue)te.visible=!0;if(m.glow?m.glowLite?(ze(),ut.render(R,y)):(ct(),we.render(L)):p.render(R,y),q)for(const te of ue)te.visible=!1};let Oe=0;const Q={az:D,el:N,dist:30,target:_.clone(),goal:{az:D,el:N,dist:30,target:_.clone()},zoom:1,focus:null,pan:new X,framed:_.clone()},Ze={az:D,el:N,zoom:1,pan:new X},it=(L,q)=>q+((L-q)%360+540)%360-180;let Ke=1,gt=1,It=0,$t=0,en=0;const Bt=new X,C=new X,$=new X,re=new X;function ne(L,q){const te=Vn(L),de=Vn(q);re.set(-Math.sin(te)*Math.cos(de),-Math.sin(de),-Math.cos(te)*Math.cos(de)),C.set(Math.cos(te),0,-Math.sin(te)),$.crossVectors(C,re)}function se(L,q,te,de){ne(q,te);const Me=L.getCenter(new X),Ye=Math.max(.3,(gt-It-$t)/gt),Ae=Math.tan(Vn(y.fov/2))*de*Ye,We=Math.max(.4,(Ke-en)/Ke),nt=Math.tan(Vn(y.fov/2))*y.aspect*de*We;let Lt=0;for(let qt=0;qt<8;qt++){Bt.set(qt&1?L.max.x:L.min.x,qt&2?L.max.y:L.min.y,qt&4?L.max.z:L.min.z).sub(Me);const Ei=Bt.dot(re);Lt=Math.max(Lt,Math.abs(Bt.dot(C))/nt-Ei,Math.abs(Bt.dot($))/Ae-Ei)}return{dist:Lt,center:Me}}function pe(){const L=Q.focus;let q,te=.96;const de=F.elevation,Me=F.wallHeight;if(L?.kind==="room"){const nt=e.rooms.find(Lt=>Lt.id===L.id);q=new bi(new X(nt.x,de,nt.z),new X(nt.x+nt.w,de+Me*.75,nt.z+nt.d)),te=.84}else if(L?.kind==="ac"){const nt=yt.get(L.id),Lt=nt.group.getWorldPosition(new X),qt=new X(0,0,1).applyQuaternion(nt.group.quaternion);q=new bi().setFromCenterAndSize(new X(Lt.x+qt.x*1.3,de+1.25,Lt.z+qt.z*1.3),new X(3.6,2.6,3.6)),te=.92}else{const nt=F.bounds;q=new bi(new X(nt.minX,de,nt.minZ),new X(nt.maxX,de+Me*.8,nt.maxZ))}const{dist:Ye,center:Ae}=se(q,Q.goal.az,Q.goal.el,te);Q.goal.dist=Ye*Q.zoom,Q.framed.copy(Ae);const We=F.bounds;Q.goal.target.copy(Ae).add(Q.pan),Q.goal.target.x=ia(Q.goal.target.x,We.minX-sa,We.maxX+sa),Q.goal.target.z=ia(Q.goal.target.z,We.minZ-sa,We.maxZ+sa),Q.pan.subVectors(Q.goal.target,Ae)}function be(L,q,te){const de=Vn(Q.goal.az),Me=2*te*Math.tan(Vn(y.fov/2))/gt,Ye=-q*Me/Math.max(kM,Math.sin(Vn(Q.goal.el)));return{x:Math.cos(de)*L*Me-Math.sin(de)*Ye,z:-Math.sin(de)*L*Me-Math.cos(de)*Ye}}let ce=!1;function Ee(){const L=Math.abs(it(Q.goal.az,D)-D)>1||Math.abs(Q.goal.el-N)>1||Math.abs(Q.zoom-1)>.01||Q.pan.lengthSq()>.01;L!==ce&&(ce=L,l(L))}function ye(){Q.focus?.kind!=="ac"&&(Ze.az=Q.goal.az,Ze.el=Q.goal.el),Q.focus||(Ze.zoom=Q.zoom,Ze.pan.copy(Q.pan)),Ee()}function Xe(L,q=!1){const te=At||fn||performance.now()<ii,de=q?1:1-Math.exp(-L*(te?28:5.5)),Me=Q.goal,Ye=Math.abs(Me.az-Q.az)+Math.abs(Me.el-Q.el)+Math.abs(Me.dist-Q.dist)*2+Q.target.distanceTo(Me.target)*4,Ae=gt/(2*Math.tan(Vn(y.fov)/2)),We=S*.5;Oe=(Vn(Math.abs(Me.az-Q.az)+Math.abs(Me.el-Q.el))*de*We/Q.dist+Math.abs(Me.dist-Q.dist)*de/Q.dist*(We/Q.dist)+Q.target.distanceTo(Me.target)*de/Q.dist)*Ae,Q.az+=(Me.az-Q.az)*de,Q.el+=(Me.el-Q.el)*de,Q.dist+=(Me.dist-Q.dist)*de,Q.target.lerp(Me.target,de),ne(Q.az,Q.el),y.position.copy(Q.target).addScaledVector(re,-Q.dist),y.up.set(0,1,0),y.lookAt(Q.target);const nt=Vn(Q.az);for(const{house:Lt}of U.values())Lt.view(Math.sin(nt),Math.cos(nt));return Xt(Q.az),Ye>.002}function pt(L){let q=!1;for(const{house:te}of U.values()){const de=te.update(L);de&&(q=!0),de==="stopped"&&(I=!0)}return q}function qe(L={}){let q=0;for(const[te,de]of _e)de.apply(t.state.lights[te],{...L,delay:L.stagger?.25+q++*.06:0});for(const[te,de]of yt)de.apply(t.state.acs[te],L);tn()}const st=t.on(L=>{L.type!=="tick"&&(L.type==="light"?_e.get(L.id).apply(t.state.lights[L.id]):L.type==="ac"?yt.get(L.id).apply(t.state.acs[L.id]):qe(),tn())}),dt=new vg,vt=new rt;let ht=null,mt=null;function He(L,{zones:q=!1}={}){const te=n.getBoundingClientRect();vt.set((L.clientX-te.left)/te.width*2-1,-((L.clientY-te.top)/te.height)*2+1),dt.setFromCamera(vt,y);const de=dt.intersectObjects(jt,!1),Me=de.find(Ye=>Ye.object.userData.kind!=="room");if(Me)return Me.object.userData;if(q){const Ye=[...G].filter(([We])=>We.startsWith(`${F.id}|`)).map(([,We])=>We);let Ae=null;for(const We of dt.intersectObjects(Ye,!1)){const nt=We.object.userData;if(!nt.mask||!We.uv)continue;const Lt=Math.min(nt.W-1,Math.floor(We.uv.x*nt.W)),qt=Math.min(nt.H-1,Math.floor((1-We.uv.y)*nt.H));nt.mask[Lt+qt*nt.W]&&(!Ae||We.object.renderOrder>Ae.renderOrder)&&(Ae=We.object)}if(Ae)return{kind:"group",id:Ae.userData.id,x:L.clientX-te.left,y:L.clientY-te.top}}return de.length?de[0].object.userData:null}const an=36;function Et(L){const q=n.getBoundingClientRect(),te=L.clientX-q.left,de=L.clientY-q.top;vt.set(te/q.width*2-1,-(de/q.height)*2+1),dt.setFromCamera(vt,y);const Me=new Map;for(const Ye of dt.intersectObjects(jt,!1)){const Ae=Ye.object.userData;Ae.kind!=="room"&&Me.set(`${Ae.kind}|${Ae.id}`,{kind:Ae.kind,id:Ae.id,d:0})}for(const Ye of[..._e.values(),...yt.values()]){if(!Ye.group.visible||(Ye.anchor(Bt).project(y),Bt.z>1))continue;const Ae=Math.hypot((Bt.x*.5+.5)*Ke-te,(-Bt.y*.5+.5)*gt-de),We=Ye.hit.userData,nt=`${We.kind}|${We.id}`;Ae<an&&(!Me.has(nt)||Me.get(nt).d>Ae)&&Me.set(nt,{kind:We.kind,id:We.id,d:Ae})}return[...Me.values()].sort((Ye,Ae)=>Ye.d-Ae.d)}function sn(L){return L?.kind==="light"?_e.get(L.id):L?.kind==="ac"?yt.get(L.id):null}function yn(L){const q=sn(L);return q?(q.anchor(Bt).project(y),{x:(Bt.x*.5+.5)*Ke,y:(-Bt.y*.5+.5)*gt}):null}function ni(L,q){for(const[te,de]of G)te.endsWith(`|${L}`)&&(de.userData.goal=q?1:oe)}function Tt(L){if(ht?.kind===L?.kind&&ht?.id===L?.id)return;const te=sn(ht);te&&(te.hoverGoal=0),ht?.kind==="group"&&ni(ht.id,!1),ht=L&&L.kind!=="room"?L:null;const de=sn(ht);de&&(de.hoverGoal=1),ht?.kind==="group"&&ni(ht.id,!0),n.style.cursor=ht?"pointer":mt?.moved?"grabbing":"grab",i(ht?{...ht,...yn(ht)}:null),tn()}const at=new Map;let At=null,fn=null,Ht=null,Un=0,ii=0;const bo=()=>{const[L,q=L]=at.values();return[L,q]},ed=()=>{const[L,q]=bo();return Math.max(1,Math.hypot(L.x-q.x,L.y-q.y))},qa=(L,q)=>{const te=n.getBoundingClientRect();return{x:L-te.left-Ke/2+en/2,y:q-te.top-gt/2-(It-$t)/2}},td=()=>{const[L,q]=bo();return qa((L.x+q.x)/2,(L.y+q.y)/2)},Ya=L=>{const q=be(L.x,L.y,Q.goal.dist);return{x:Q.goal.target.x+q.x,z:Q.goal.target.z+q.z}};function Bp(L,q){const te=be(q.x,q.y,Q.goal.dist);Q.pan.set(L.x-te.x-Q.framed.x,0,L.z-te.z-Q.framed.z),pe(),ye(),tn()}function Ka(L,q,te){Q.zoom=ia(L,OM,FM),pe(),Bp(q,te)}function Za(){At={fingers:Math.min(2,at.size),spread:ed(),zoom:Q.zoom,spot:Ya(td())}}const zp=()=>Ka(At.zoom*At.spread/ed(),At.spot,td());b("pointerdown",L=>{n.setPointerCapture(L.pointerId),at.set(L.pointerId,{x:L.clientX,y:L.clientY});const q=L.pointerType==="mouse"&&(L.button===1||L.button===2||L.shiftKey);if(at.size===2||q){Za(),mt=null,Tt(null),q&&(n.style.cursor="grabbing");return}if(at.size>2)return;mt={x:L.clientX,y:L.clientY,az:Q.goal.az,el:Q.goal.el,moved:!1};const te=o?He(L,{zones:!0}):null,de=r?Et(L):[];if(te&&te.kind!=="room"||de.length>1){const Me=mt,Ye={x:L.clientX,y:L.clientY};Me.hold=setTimeout(()=>{mt!==Me||Me.moved||(Me.held=!0,de.length>1?r(de,Ye,"hold"):(sn(te)?.bump?.(),o(te)),tn())},450)}}),b("pointermove",L=>{if(at.has(L.pointerId)&&at.set(L.pointerId,{x:L.clientX,y:L.clientY}),At){at.size>=At.fingers&&zp();return}if(mt){const q=L.clientX-mt.x,te=L.clientY-mt.y;!mt.moved&&Math.hypot(q,te)>5&&(mt.moved=!0,clearTimeout(mt.hold),Tt(null),n.style.cursor="grabbing"),mt.moved&&(Q.goal.az=mt.az-q*.35,Q.goal.el=ia(mt.el+te*.3,UM,NM),pe(),ye(),tn());return}Tt(He(L,{zones:!0}))}),b("pointerup",L=>{if(at.delete(L.pointerId),At){at.size?at.size>=2&&Za():(At=null,n.style.cursor="grab");return}if(!mt)return;const q=mt.moved||mt.held;if(clearTimeout(mt.hold),mt=null,n.style.cursor="grab",q)return;if(r){const de=Et(L);if(de.length>1){r(de,{x:L.clientX,y:L.clientY},"tap"),tn();return}}const te=He(L);if(!te){s(null);return}te.kind==="light"&&_e.get(te.id).bump(),s(te),tn()}),b("pointercancel",L=>{at.delete(L.pointerId),at.size?At&&at.size>=2&&Za():(At=null,n.style.cursor="grab"),mt&&clearTimeout(mt.hold),mt=null}),b("contextmenu",L=>L.preventDefault()),b("pointerleave",()=>{mt||Tt(null)}),b("wheel",L=>{L.preventDefault();const q=L.ctrlKey||L.metaKey,te=L.deltaMode===1||L.deltaX===0&&L.wheelDeltaY!==0&&L.wheelDeltaY%120===0;L.timeStamp-Un>160&&(Ht=te?"zoom":"pan"),Un=L.timeStamp,ii=performance.now()+200;const de=L.deltaMode===1?16:1;if(q||Ht==="zoom"){const Ye=qa(L.clientX,L.clientY);Ka(Q.zoom*Math.exp(L.deltaY*de*(q?.0075:.0015)),Ya(Ye),Ye);return}const Me=be(L.deltaX*de,L.deltaY*de,Q.goal.dist);Q.pan.x+=Me.x,Q.pan.z+=Me.z,pe(),ye(),tn()},{passive:!1}),b("gesturestart",L=>{if(at.size)return;L.preventDefault();const q=qa(L.clientX,L.clientY);fn={zoom:Q.zoom,spot:Ya(q),m:q}}),b("gesturechange",L=>{fn&&(L.preventDefault(),Ka(fn.zoom/L.scale,fn.spot,fn.m))}),b("gestureend",()=>{fn=null}),n.style.cursor="grab";let pi=0,Ja=0,Ns=0,wo=!1,nd=D;function tn(L=2){Ns=Math.max(Ns,L),wo&&!pi&&(Ja=performance.now(),fr=0,pi=requestAnimationFrame(Qa))}let hr=0,fr=0;function Hp(L){if(!(m.maxFps>0))return!1;const q=1e3/m.maxFps;return hr+=fr?L-fr:q,fr=L,hr<q-1.5?!0:(hr=Math.min(hr-q,q),!1)}const ja=.08,Gp=.5,Eo=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),id=()=>m.motionPixelRatio>0?Math.min(Eo(),m.motionPixelRatio):Eo();let pr=ja,Os=0;function sd(L,q=!1,te=!1){return!q&&L===Os?!1:(Os=L,p.setPixelRatio(L),p.setSize(Ke,gt,!1),we?.setPixelRatio(L),we?.setSize(Ke,gt),ut&&(p.getDrawingBufferSize(J),ut.setSize(J.x,J.y,te)),!0)}function Qa(L){if(pi=0,Hp(L)){wo&&(pi=requestAnimationFrame(Qa));return}const q=Math.min(.05,(L-Ja)/1e3);Ja=L;let te=Xe(q);pr=te&&Oe>=Gp||mt?0:pr+q;const de=j.some(Ae=>Ae.movie.playing),Me=pr<ja||de?id():Eo(),Ye=Me>Os&&Os>0&&m.sharpFade>0&&!!ut&&m.glow&&m.glowLite;sd(Me,!1,Ye)&&(te=!0,Ye&&ut.startFade(m.sharpFade)),ut?.fading&&(te=!0),te=pt(q)||te;for(const Ae of _e.values())te=Ae.update(q)||te;for(const Ae of yt.values())te=Ae.update(q)||te;te=Pe.update(q)||te;for(const Ae of G.values()){const We=Ae.material.opacity,nt=Ae.userData.goal;Math.abs(We-nt)>.005?(Ae.material.opacity=We+(nt-We)*(1-Math.exp(-q*8)),te=!0):We!==nt&&(Ae.material.opacity=nt,te=!0)}if(M>0||!te&&(I||Math.abs(Q.az-nd)>1)){if(M>0||I)for(const Ae of Ve)Ae.needsUpdate=!0;p.shadowMap.needsUpdate=!0,M=Math.max(0,M-1),I=!1,nd=Q.az,te=!0}(te||Ns>0)&&(Ue(q),Vp(L),Ns=Math.max(0,Ns-1),ht&&te&&i({...ht,...yn(ht)})),wo&&(te||Ns>0||Os!==Eo()&&!j.some(Ae=>Ae.movie.playing))&&(pi=requestAnimationFrame(Qa))}let od=0,rd=!u;const el=[];function Vp(L){if(rd)return;const q=L-od;if(od=L,q>0&&q<1e3&&el.push(q),el.length<60)return;rd=!0;const te=[...el].sort((de,Me)=>de-Me)[30];te>50&&u(Math.round(1e3/te))}function mr(){const L=n.getBoundingClientRect();!L.width||!L.height||(Ke=L.width,gt=L.height,sd(pr<ja?id():Eo(),!0),y.aspect=Ke/gt,y.setViewOffset(Ke,gt,en/2,-(It-$t)/2,Ke,gt),y.updateProjectionMatrix(),pe(),tn(3))}const gr={lights:_e,acs:yt,zoneMeshes:G,setInsets(L,q,te=0){It=L,$t=q,en=te,mr()},resize:mr,get level(){return F.id},setLevel(L){const q=k.get(L);!q||q===F||(F=q,xn(),Q.focus&&ld(Q.focus)!==F.id&&(Q.focus=null),Xt(Q.az),pe(),ye(),tn(4),a(F.id))},focus(L){const q=L&&ld(L);q&&q!==F.id&&gr.setLevel(q),Q.focus=L,Q.zoom=L?1:Ze.zoom,L?Q.pan.set(0,0,0):Q.pan.copy(Ze.pan),Q.goal.az=it(L?.kind==="ac"?ad(yt.get(L.id).cfg):Ze.az,Q.goal.az),Q.goal.el=L?.kind==="ac"?30:Ze.el,pe(),Ee(),tn()},setTimers(L){let q=!1;for(const[te,de]of _e)q=de.setTimer(L.get(te)||null)||q;q&&tn(2)},setPresence(L,q){Pe.set(L,q),_e.get(L)?.apply({on:!!(q?.present||q?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),tn(3)},setGraphics(L){const q=m.batch;if(Object.assign(m,L),("pixelRatio"in L||"motionPixelRatio"in L)&&mr(),("glow"in L||"glowLite"in L)&&m.glow&&(m.glowLite?ze():ct()),"glowSamples"in L&&ut&&(ut.dispose(),ut=null),m.glowLite&&we&&tt(),"shadowMix"in L&&m.shadowMix!==!1&&(ee.castShadow=m.sunShadows),"lampShadows"in L||"lampShadowCap"in L||"lightBudget"in L||"shadowMix"in L){Ut="",bt();for(const te of Ve)te.needsUpdate=!0}if("sunShadows"in L&&(ee.castShadow=m.sunShadows),"sunDetail"in L&&(ee.shadow.mapSize.setScalar(m.sunDetail),ee.shadow.map?.dispose(),ee.shadow.map=null),"windowLight"in L)for(const{beam:te}of Te)te.visible=m.windowLight;return M=3,p.shadowMap.needsUpdate=!0,tn(4),"antialias"in L&&L.antialias!==p.getContextAttributes()?.antialias||"batch"in L&&!!L.batch!=!!q||"fastShaders"in L&&!!L.fastShaders!==x.oneTapLampShadows||"lightCull"in L&&!!L.lightCull!==x.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(Ke),Math.round(gt)],fault:ve}},measure(L=3){return new Promise(q=>{const te=Q.goal.az;let de=0;const Me=performance.now(),Ye=Ae=>{de++,Q.goal.az=te+(Ae-Me)/1e3*40,pe(),tn(2),Ae-Me<L*1e3?requestAnimationFrame(Ye):(Q.goal.az=te,pe(),tn(3),q(Math.round(de/(Ae-Me)*1e4)/10))};requestAnimationFrame(Ye)})},bench(L=4){return new Promise(q=>{const te=Q.goal.az;Yn=[],ms=[],p.info.autoReset=!1;const de=performance.now(),Me=(Ae,We)=>{const nt=[...Ae].sort((Lt,qt)=>Lt-qt);return nt.length?Math.round(nt[Math.min(nt.length-1,Math.floor(nt.length*We))]*10)/10:null},Ye=Ae=>{if(Q.goal.az=te+(Ae-de)/1e3*40,pe(),tn(2),Ae-de<L*1e3){requestAnimationFrame(Ye);return}const We=Yn,nt=ms,Lt=nt.slice(1).map((qt,Ei)=>qt-nt[Ei]);Yn=null,p.info.autoReset=!0,Q.goal.az=te,pe(),tn(3),q({fps:Math.round(nt.length/((Ae-de)/1e3)*10)/10,frameMed:Me(Lt,.5),frameP90:Me(Lt,.9),frameP99:Me(Lt,.99),maxFps:m.maxFps||0,cpuMed:Me(We,.5),cpuP90:Me(We,.9),calls:Hi.calls,tris:Hi.tris,programs:p.info.programs?.length,lights:je?.filter(qt=>qt.visible&&In(qt)).length??null,fastShaders:{...ou},renderPixelRatio:Os,graphics:gr.graphics})};requestAnimationFrame(Ye)})},setSun(L){De=L&&Number.isFinite(L.azimuth)&&Number.isFinite(L.elevation)?L:null,Je(),M=2,tn(3)},setGroups(L){for(const q of G.values())q.parent?.remove(q),q.material.map?.dispose(),q.material.dispose(),q.geometry.dispose();G.clear();for(const q of e.levels){const{group:te,meshes:de}=dM(e,L,q);U.get(q.id).group.add(te);for(const[Me,Ye]of de)Ye.userData.goal=oe,Ye.material.opacity=oe,G.set(`${q.id}|${Me}`,Ye)}tn(3)},showGroup(L,q){for(const[te,de]of G)te.endsWith(`|${L}`)&&(de.userData.goal=q?1:oe);tn()},highlight(L,q){const te=_e.get(L);return te?(te.cfg.level!==F.id&&gr.setLevel(te.cfg.level),te.highlight(q),tn(),!0):!1},resetView(){Ze.az=D,Ze.el=N,Ze.zoom=1,Ze.pan.set(0,0,0),Q.zoom=1,Q.pan.set(0,0,0),Q.goal.az=it(Q.focus?.kind==="ac"?ad(yt.get(Q.focus.id).cfg):D,Q.goal.az),Q.goal.el=Q.focus?.kind==="ac"?30:N,pe(),Ee(),tn()},intro(){qe({instant:!0});for(const L of _e.values())L.level=0,L.write();for(const L of yt.values())L.power=0;qe({stagger:!0}),pe(),Q.az=Q.goal.az-16,Q.el=Q.goal.el+9,Q.dist=Q.goal.dist*1.28,Q.target.copy(Q.goal.target),tn(4)},setRunning(L){wo=L,L?tn(4):pi&&(cancelAnimationFrame(pi),pi=0)},renderer:p,dispose({keepRenderer:L=!1}={}){st(),g.abort(),wo=!1,pi&&cancelAnimationFrame(pi),pi=0,tt(),Ie?.dispose(),ut?.dispose();for(const de of A)de.dispose();if(!L){p.dispose(),p.forceContextLoss();return}const q=new Set,te=de=>{de&&!q.has(de)&&(q.add(de),de.dispose())};R.traverse(de=>{te(de.geometry);for(const Me of[].concat(de.material||[]))if(!Ry(Me)){for(const Ye of Object.values(Me))Ye?.isTexture&&!Ye.userData.shared&&te(Ye);te(Me)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),R.environment?.isTexture&&te(R.environment),R.background?.isTexture&&te(R.background)},settle(L=6){for(let q=0;q<L;q+=.05){Xe(.05),pt(.05);for(const te of _e.values())te.update(.05);for(const te of yt.values())te.update(.05)}for(const q of Ve)q.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Ue(0)}},ad=L=>D+(BM[L.wall]??0);function ld(L){return L.kind==="room"?e.rooms.find(q=>q.id===L.id)?.level:(L.kind==="ac"?yt:_e).get(L.id)?.cfg.level}return qe({instant:!0}),mr(),Xe(0,!0),gr}const BM={north:-14,west:14,south:0,east:0};function v(n,e,...t){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[r,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of t.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Xn=(n,e,t)=>Math.min(t,Math.max(e,n));function Wo({min:n,max:e,step:t=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=t}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=b=>{f=b,x(),a(f)},x=()=>{d.style.setProperty("--p",String(Xn((f-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const R=h.getBoundingClientRect(),y=R.height,T=Xn((b.clientX-R.left-y/2)/(R.width-y),0,1),P=n+T*(e-n);return Xn(Math.round(P/t)*t,n,e)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),d.classList.add("dragging");const R=p(b);R!==f&&m(R)}),h.addEventListener("pointermove",b=>{if(!d.classList.contains("dragging"))return;const R=p(b);R!==f&&m(R)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),x(),{el:d,set(b){b!==f&&!d.classList.contains("dragging")&&(f=b,x())}}}function zM(n,e,t,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of t){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=Xn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const x=Xn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${x}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function HM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,o=Math.max(t,i,s),r=o-Math.min(t,i,s);let a=0;return r>0&&(o===t?a=(i-s)/r%6:o===i?a=(s-t)/r+2:a=(t-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function ql(n,e,t=1){const i=s=>{const o=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Yl=.12;function GM({value:n,onInput:e}){const t=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=h},r=u=>{const c=u&&HM(u);if(!c){i.classList.add("empty");return}o(c.h/360,Xn((1-c.s)/(1-Yl),0,1),ql(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=Xn((u.clientX-c.left)/c.width,0,1),d=Xn((u.clientY-c.top)/c.height,0,1),f=ql(Math.min(359.9,h*360),1-d*(1-Yl),1);o(h,d,f),e(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=Xn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=Xn((parseFloat(t.style.top)||0)/100+c[1],0,1),f=ql(Math.min(359.9,h*360),1-d*(1-Yl),1);o(h,d,f),e(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const o=wp(s);i.appendChild(o)}),i},WM=(n,e={})=>{const i={...VM,...e};return wp(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tf=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],nf={power:ib,sun:ef,sofa:_b,film:MS,moon:KS,door:vS,ceiling:DS,pendant:FS,spots:Kh,floor:US,table:IS,strip:Qh,chandelier:AS,sconce:OS,track:yb,linear:Zh,cove:jS,mirror:sb,garden:bS,downlight:hS,pictureLight:TS,stepLight:ES,uplight:Tb,lantern:NS,cluster:qM,ring:Pb,flood:ef,utensils:Nb,pencil:eb,wand:kb,car:iS,evCharger:yS,curtain:JS,shutter:eS,cool:vb,heat:SS,dry:xS,fan:Zl,auto:rb,wind:Bb,leaf:zS,down:oS,back:rS,plus:nb,minus:Zh,thermo:Cb,sliders:mb,check:sS,home:RS,settings:db,ac:XM,folder:wS,plug:Jh,dim:Eb,bright:wb,tv:Db,bed:jM,palette:ZS,sparkles:Qh,close:zb,shield:hb,link:HS,copy:mS,chat:qS,book:tS,terminal:Ab,rotate:ab,globe:CS,laptop:kS,clock:fS,box:Kl,download:_S,undo:Ib,activity:$M,key:LS,external:ZM,camera:nS,stop:bb,homeassistant:PS,phone:gb,radar:jh,ok:dS,alert:uS,next:aS,unlink:Ub,spinner:VS,bridge:cb,bulb:Kh,list:GS,trash:Lb,fit:ub,redo:ob,map:$S,opening:gS,furniture:KM,layers:BS,stairs:cS,rotateCw:lb,zoomIn:Hb,zoomOut:Gb,split:Sb,duplicate:pS,window:YM,room:Mb,switch:Rb,outlet:Jh,ceilingFan:Zl,speaker:xb,soundbar:JM,appliance:Kl,washer:tf,dryer:tf,fridge:Kl,maximize:XS,minimize:YS,lock:WS,presence:jh,bike:QM,floorFan:Zl,volume:Ob,muted:Fb,play:tb,pause:QS,skipBack:fb,skipFwd:pb,up:lS};function Re(n,e=18,t=1.8){const i=WM(nf[n]||nf.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const cu="house3d:kiosk",uu="house3d-kiosk",Vb=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,Wb=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Ep(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function sf(n,e){if(!n||n.getElementById(uu))return!!n;const t=document.createElement("style");return t.id=uu,t.textContent=e,n.appendChild(t),!0}function of(n){n?.getElementById(uu)?.remove()}const ju=()=>{try{return localStorage.getItem(cu)==="1"}catch{return!1}};function Tp(){const{main:n,root:e}=Ep(),t=sf(n,Vb),i=sf(e,Wb);return t&&i}function Ap(){const{main:n,root:e}=Ep();of(n),of(e)}function $b(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function Xb(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function qb(){const n=!ju();try{n?localStorage.setItem(cu,"1"):localStorage.removeItem(cu)}catch{}return n?($b(),{on:n,ok:Tp()}):(Ap(),Xb(),{on:n,ok:!0})}function Yb(){if(ju()){let n=0;const e=setInterval(()=>{(Tp()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",Ap)}const cn=(n,...e)=>n.replaceChildren(...e.flat(1/0).filter(t=>t!=null&&t!==!1)),Jl="house3d_auto_",Kb=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],jl=n=>String(Math.abs(n)).padStart(2,"0"),lr=n=>JSON.parse(JSON.stringify(n??null)),Zt=n=>n==null?[]:Array.isArray(n)?n:[n],Ki=n=>String(n||"").replace(/_/g," ").replace(/^./,e=>e.toUpperCase());let Si=null,oa=null;function du(){return Si?Promise.resolve(Si):oa||(oa=(async()=>{const n=un(),e=x=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(b=>{g||(g=!0,p(b))},{type:x}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),t=async x=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:x}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([e("trigger_platforms/subscribe"),e("condition_platforms/subscribe"),t("triggers"),t("conditions"),t("services"),t("title")]),u=x=>l[`component.${x}.title`]||Ki(x),c={...o,...r,...a},h=(x,p,g)=>{const[b,R]=p.split(".");return c[`component.${b}.${x}.${R}.${g}`]},d=Object.entries(i).map(([x,p])=>({key:x,kind:"smart",group:u(x.split(".")[0]),name:h("triggers",x,"name")||Ki(x.split(".")[1]),desc:h("triggers",x,"description")||"",def:p,field:g=>h("triggers",x,`fields.${g}.name`)||Ki(g)})),f=Object.entries(s).map(([x,p])=>({key:x,kind:"smart",group:u(x.split(".")[0]),name:h("conditions",x,"name")||Ki(x.split(".")[1]),desc:h("conditions",x,"description")||"",def:p,field:g=>h("conditions",x,`fields.${g}.name`)||Ki(g)})),m=[];for(const[x,p]of Object.entries(n.services))for(const[g,b]of Object.entries(p)){const R=`${x}.${g}`;m.push({key:R,kind:"service",group:u(x),name:h("services",R,"name")||b.name||Ki(g),desc:h("services",R,"description")||b.description||"",def:b,field:y=>h("services",R,`fields.${y}.name`)||b.fields?.[y]?.name||Ki(y)})}return Si={triggers:d,conditions:f,actions:m,domainName:u},Si})(),oa)}function Qu(){const n=un(),e=t=>{const i=n.entities?.[t],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(t=>({id:t.entity_id,domain:t.entity_id.split(".")[0],name:t.attributes.friendly_name||t.entity_id,area:e(t.entity_id),dc:t.attributes.device_class||"",unit:t.attributes.unit_of_measurement||""})).sort((t,i)=>(t.area+t.name).localeCompare(i.area+i.name))}const La=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function Cp(n){const e=Zt(n).filter(Boolean);return e.length?t=>e.some(i=>(!i.domain||Zt(i.domain).includes(t.domain))&&(!i.device_class||Zt(i.device_class).includes(t.dc))):()=>!0}function dr(n,e,{multi:t=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Qu().filter(i);let r=t?Zt(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{cn(u,...(t?r:r?[r]:[]).map(d=>v("span.au-chip",La(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=t?r.filter(f=>f!==d):null,c(),e(r)}},"×")))),a.hidden=!t&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);cn(l,...f.map(m=>v("button.au-opt",{onmousedown:x=>x.preventDefault(),onclick:()=>{r=t?[...new Set([...r,m.id])]:m.id,a.value="",cn(l),c(),e(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>cn(l),150)),c(),v("div.au-picker",u,a,l)}const Bn=(n,e,t)=>{const i=v("div.disp-seg"),s=()=>cn(i,...n.map(([o,r])=>v(`button.pill${e()===o?".on":""}`,{onclick:()=>{t(o),s()}},r)));return s(),i},ts=(n,e,{min:t,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:t,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>e(a.target.value===""?void 0:Number(a.target.value))}),ws=(n,e,t="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:t,oninput:s=>e(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:t,oninput:s=>e(s.target.value)});function Da(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const e=String(n).trim().startsWith("-"),[t,i,s]=String(n).replace("-","").split(":").map(Number);return(e?-1:1)*((t||0)*3600+(i||0)*60+(s||0))}const Zb=n=>`${n<0?"-":""}${jl(Math.floor(Math.abs(n)/3600))}:${jl(Math.floor(Math.abs(n)%3600/60))}:${jl(Math.abs(n)%60)}`;function Zo(n,e,{signed:t=!1}={}){const i=Da(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>e(Zb((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",t?Bn([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,ts(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),ts(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),ts(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function cr(n,e,t=3){const i=v("textarea.rt-input.au-text.au-json",{rows:t,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){e(void 0),i.classList.remove("bad");return}try{e(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function Ia(n,e,t){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",ts(e(),t,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Bn([[!0,"Yes"],[!1,"No"]],()=>!!e(),t);case"text":case"state":case"theme":case"conversation_agent":return ws(e(),t,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(e()||"").slice(0,8),oninput:r=>t(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:e()||"",oninput:r=>t(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(e()||"").replace(" ","T").slice(0,16),oninput:r=>t(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Zo(e(),t,{signed:o.mode==="offset"});case"select":{const r=Zt(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Ki(a)]);if(o.multiple){const a=()=>Zt(e()),l=v("div.disp-seg"),u=()=>cn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();t(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?Bn(r,e,t):v("select.rt-input",{onchange:a=>t(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:e()===a},l)))}case"automation_behavior":return o.mode==="condition"?Bn([["any","Any one of them"],["all","All of them"]],()=>e()||"any",t):Bn([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>e()||"each",t);case"entity":return dr(e(),t,{multi:!!o.multiple,filter:Cp(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Zt(e()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;t([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",ts(e(),t,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Zt(o.unit_of_measurement),a=e()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return e()||t(a),v("div.au-line",Bn([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,t({...a})}),ts(a.value?.number,l=>{a.value={...a.value,number:l},t({...a})},{width:90}),r.length>1?Bn(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},t({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return cr(e(),t)}}function Jb(n,e,t){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",t(r),a.required?null:v("small"," optional")),Ia(a.selector,()=>e[r],l=>{l===void 0||l===""?delete e[r]:e[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||e[r]!==void 0?(e[r]===void 0&&a.default!==void 0&&(e[r]=lr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>e[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Re("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const Rp=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],Pp=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],Lp=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],jb={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function Qb(n,e){const t=n==="trigger"?Si.triggers:n==="condition"?Si.conditions:Si.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?Rp:n==="condition"?Pp:Lp).map(p=>({...p,group:i,kind:"classic"})),...t],r=jb[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),e(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),x=()=>{const p=u.value.trim().toLowerCase();cn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,x()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,u.value="",x()}},b)));const g=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;cn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",x),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Re("close",15))),u,c,h)),x(),document.body.append(d),u.focus()}function e2(n,e){if(e.kind==="classic")return e.make();const t={};for(const[s,o]of Object.entries(e.def.fields||{}))o.required&&o.default!==void 0&&(t[s]=lr(o.default));if(n==="action"){const s={action:e.key};return e.def.target&&(s.target={entity_id:[]}),Object.keys(t).length&&(s.data=t),s}const i={[n]:e.key};return e.def.target&&(i.target={entity_id:[]}),i.options=t,i}function t2(n,e){if(n==="action"){const o=e.action||e.service;if(o){const l=Si.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in e)||(e.condition?"condition":"");return{title:Lp.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const t=e[n]||e.platform,i=(n==="trigger"?Si.triggers:Si.conditions).find(o=>o.key===t);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&t==="state"&&Zt(e.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?Rp:Pp).find(o=>o.key===t)?.name||Ki(t),sub:"Classic",classic:t}}const ra=new WeakSet,n2=n=>{const e=Zt(n.target?.entity_id??n.entity_id);if(!e.length)return"";const t=un()?.states||{},i=s=>t[s]?.attributes?.friendly_name||s;return e.length===1?i(e[0]):`${i(e[0])} +${e.length-1}`};function xi(n,e){const t=v("div.au-steps"),i=(o,r)=>{const a=t2(n,o),l=o.enabled===!1,u=ra.has(o),c=n2(o),h=()=>{u?ra.delete(o):ra.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},Re(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{e.splice(r-1,0,e.splice(r,1)[0]),s()}},Re("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Re(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{e.splice(r+1,0,lr(o)),s()}},Re("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{e.splice(r,1),s(),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Re("close",13)))),u?null:Dp(n,o,a))};function s(){cn(t,e.map(i),v("button.pill.au-add",{onclick:async()=>{await du(),Qb(n,o=>{e.forEach(a=>ra.add(a));const r=e2(n,o);e.push(r),s(),requestAnimationFrame(()=>t.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Re("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),t}function i2(n,e){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),dr(Zt(n.target.entity_id),t=>{n.target.entity_id=t},{multi:!0,filter:Cp(e?.entity),placeholder:"Add devices… (search by room or name)"}))}const Ua=(n,e)=>{if(e){for(const t of Object.keys(n))delete n[t];Object.assign(n,e)}};function Dp(n,e,t){if(t.it){const i=n==="action"?e.data||={}:e.options||={};return v("div.au-fields",t.it.def.target?i2(e,t.it.def.target):null,Jb(t.it.def.fields,i,t.it.field))}if(n==="trigger")switch(t.classic){case"time":return v("div.au-field",v("label","At"),Ia({time:{}},()=>e.at,i=>{e.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Bn([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>e.hours==="/1"?"hour":e.minutes,i=>{i==="hour"?(e.hours="/1",e.minutes=0):(delete e.hours,e.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),dr(Zt(e.entity_id),i=>{e.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),ws(e.from,i=>{i?e.from=i:delete e.from},"any"),v("span","To"),ws(e.to,i=>{i?e.to=i:delete e.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),Zo(e.for,i=>{Da(i)?e.for=i:delete e.for})));case"numeric_state":return Ip(e);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),ws(Zt(e.command).join(`
`),i=>{e.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Bn([["start","Starts"],["shutdown","Shuts down"]],()=>e.event,i=>{e.event=i});case"template":return v("div.au-field",v("label","Template"),ws(e.value_template,i=>{e.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return cr(e,i=>Ua(e,i),4)}if(n==="condition"||t.block==="condition")return s2(e);switch(t.block){case"delay":return v("div.au-field",v("label","Wait for"),Zo(e.delay,i=>{e.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),xi("trigger",e.wait_for_trigger=Zt(e.wait_for_trigger)),v("div.au-field",v("label","Give up after"),Zo(e.timeout,i=>{Da(i)?e.timeout=i:delete e.timeout})),v("div.au-field",v("label","If it gives up"),Bn([[!0,"Carry on"],[!1,"Stop"]],()=>e.continue_on_timeout!==!1,i=>{e.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),xi("condition",e.if=Zt(e.if)),v("div.au-sub","Then"),xi("action",e.then=Zt(e.then)),v("div.au-sub","Else (optional)"),xi("action",e.else=Zt(e.else)));case"repeat":{const i=e.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>cn(o,s()==="count"?v("div.au-line",v("span","Times"),ts(i.count,a=>{i.count=a||1},{min:1,width:70})):xi("condition",i[s()]=Zt(i[s()])));return r(),v("div.au-fields",Bn([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),xi("action",i.sequence=Zt(i.sequence)))}case"parallel":return xi("action",e.parallel=Zt(e.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),ws(e.stop,i=>{e.stop=i}));default:return cr(e,i=>Ua(e,i),4)}}function Ip(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),dr(Zt(n.entity_id),e=>{n.entity_id=e},{multi:!0,filter:e=>["sensor","number","input_number","climate"].includes(e.domain)})),v("div.au-line",v("span","Above"),ts(n.above,e=>{e===void 0?delete n.above:n.above=e}),v("span","Below"),ts(n.below,e=>{e===void 0?delete n.below:n.below=e})))}function s2(n){const e=n.condition;if(e==="state"&&Zt(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(e==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),dr(Zt(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Bn([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),Zo(n.for,i=>{Da(i)?n.for=i:delete n.for})));if(e==="numeric_state")return Ip(n);if(e==="time"){const i=()=>Zt(n.weekday),s=v("div.disp-seg"),o=()=>cn(s,...Kb.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),Ia({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),Ia({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(e==="and"||e==="or"||e==="not")return xi("condition",n.conditions=Zt(n.conditions));if(e==="template")return v("div.au-field",v("label","Template"),ws(n.value_template,i=>{n.value_template=i},"",!0));if(e==="sun")return v("div.au-line",v("span","After"),Bn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Bn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const t=Si.conditions.find(i=>i.key===e);return t?Dp("condition",n,{it:t}):cr(n,i=>Ua(n,i),4)}function o2(){const n=Qu(),e=n.filter(l=>l.domain==="light"),t=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(un()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=e.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=t&&(e.find(l=>l.area&&l.area===t.area)||e[0]);return[e[0]&&{title:`Tell me when ${La(e[0])} turns on`,cfg:{alias:`${e[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[e[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${La(e[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${t.area||t.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[t.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},e.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}}]}},e.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const Up=()=>Object.keys(un()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function r2(n){const e=un(),t=Up();if(!t)throw new Error("no-ai");const i=Qu().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${La(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:t},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function a2(n,e){const t=un();if(!t?.callApi||!t.user?.is_admin){cn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}du();function i(){cn(e.headSlot);const o=Object.values(t.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(Jl)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(Jl)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},Re("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){e.toast("Write your idea first");return}if(!Up()){cn(c,Re("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,cn(c,Re("spinner",14),v("span","Thinking…"));try{const m=await r2(f);cn(c),e.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){cn(c,Re("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const x=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Re("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",x?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:f.entity_id}),e.toast("Running")}},Re("play",15)),v(`button.round${x?".on":""}`,{title:x?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",x?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Re("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await t.callApi("GET",`config/automation/config/${p}`),p)}catch{e.toast("This one is in YAML: edit it in Home Assistant")}}},Re("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${p}`),e.toast("Deleted"),setTimeout(i,600))}},Re("trash",15)):null)};cn(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},Re("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",o2().map(f=>v("button.au-idea-btn",{onclick:()=>s(lr(f.cfg),null)},Re("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){cn(n,v("div.au-note",Re("spinner",14)," Loading Home Assistant’s triggers and actions…")),await du();const a=o?lr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Zt(a.triggers??a.trigger),delete a.trigger,a.conditions=Zt(a.conditions??a.condition),delete a.condition,a.actions=Zt(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){cn(u,cr(a,R=>Ua(a,R),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),x=v("div.field-label.au-sec",v("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),b=()=>cn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(x)},"Then do"));b(),u.addEventListener("au-changed",b),cn(u,g,f,xi("trigger",a.triggers),m,xi("condition",a.conditions),x,xi("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Bn([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function d(){if(!String(a.alias||"").trim()){e.toast("Give it a name"),l.focus();return}if(!a.triggers.length){e.toast("Add at least one trigger (When)");return}if(!a.actions.length){e.toast("Add at least one action (Then do)");return}const f=await t.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){e.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const x=r||`${Jl}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${x}`,{...a,id:x,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){e.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}cn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Bn([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},Re("check",15),"Save"))),cn(e.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},Re("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Ql=(n,...e)=>n.replaceChildren(...e.flat().filter(t=>t!=null&&t!==!1)),l2=["sun","moon","bed","sofa","film","utensils","door","sparkles"],hu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],c2=[-60,-30,-15,0,15,30,60],u2=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function Np(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":hu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function d2(n,e){const t={};for(const[i,s]of Object.entries(n)){const o=e.lightCfg.get(i),r=o&&Qn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?t[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[r]={state:s.on?"on":"off"}}return t}function h2(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function rf(n,e,{remove:t=!1}={}){const i=un();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(t)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=d2(n.lights,e);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=h2(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${Np(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function af(){return structuredClone(await bf()||await xu())}function f2(n,e,t,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,y])=>v(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),h()}},y))),h=()=>l==="autos"?a2(s,{toast:t.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(R=>!R.dumb&&!(R.plate&&!Qn(R))),m=new Map(n.rooms.map(R=>[R.id,R.name])),x=new Map;for(const R of f)x.has(R.room)||x.set(R.room,[]),x.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;Ql(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},Re("plus",15),"New scene"),R.length?v("div.rt-list",R.map(y=>v("div.rt-row",v("span.rt-ic",Re(y.icon,18)),v("div.rt-txt",v("b",y.name),v("small",y.routine?Np(y.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(y.id),t.toast(`${y.name} on`)}},Re("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(y)},Re("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(y)},Re("trash",15))))):null,v("div.sheet-note",Re("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(R){const y=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},T=y.routine.when;T.days||=hu.map(([I])=>I),T.at||="22:30",T.offset??=0;const P=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:y.name,oninput:I=>{y.name=I.target.value}}),B=v("div.disp-seg"),w=()=>B.replaceChildren(...l2.map(I=>v(`button.pill.rt-icon${y.icon===I?".on":""}`,{onclick:()=>{y.icon=I,w()}},Re(I,16)))),_=v("div.rt-devices"),S=()=>_.replaceChildren(...[...x].map(([I,U])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(I)||I),v("button.pill",{onclick:()=>{for(const G of U)y.lights[G.id]={on:!0,...G.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),v("button.pill",{onclick:()=>{for(const G of U)y.lights[G.id]={on:!1};S()}},"All off"),v("button.pill",{onclick:()=>{for(const G of U)delete y.lights[G.id];S()}},"Not in scene")),U.map(G=>{const z=y.lights[G.id],oe=z?z.on?"on":"off":"skip",ue=Pe=>{Pe==="skip"?delete y.lights[G.id]:Pe==="off"?y.lights[G.id]={on:!1}:y.lights[G.id]={on:!0,...G.capabilities.includes("brightness")?{brightness:z?.brightness??1}:{}},S()},_e=oe==="on"&&G.capabilities.includes("brightness")?Wo({min:5,max:100,step:1,value:Math.round((z.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Pe=>{y.lights[G.id].brightness=Pe/100}}).el:null;return v(`div.rt-dev${oe!=="skip"?".picked":""}`,{"data-id":G.id},v("div.rt-dev-top",v("span.rt-dev-ic",Re(G.type,15)),v("span.rt-dev-name",G.name,Qn(G)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Pe,Ve])=>v(`button.pill${oe===Pe?".on":""}`,{onclick:()=>ue(Pe)},Ve)))),_e)})))),k=v("div.disp-seg"),F=v("div.rt-when"),D=()=>{k.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([U,G])=>v(`button.pill${T.kind===U?".on":""}`,{onclick:()=>{T.kind=U,D()}},G)));const I=v("div.disp-seg",hu.map(([U,G])=>v(`button.pill${T.days.includes(U)?".on":""}`,{onclick:()=>{T.days=T.days.includes(U)?T.days.filter(z=>z!==U):[...T.days,U],T.days.length||(T.days=[U]),D()}},G)));Ql(F,T.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:T.at,oninput:U=>{T.at=U.target.value||"22:30"}}):null,T.kind==="sunset"||T.kind==="sunrise"?v("div.disp-seg",c2.map(U=>v(`button.pill${T.offset===U?".on":""}`,{onclick:()=>{T.offset=U,D()}},U===0?"On time":`${U>0?"+":"−"}${Math.abs(U)} min`))):null,T.kind!=="none"?v("div.field-label",v("span","Days")):null,T.kind!=="none"?I:null)},N=new Set(f.map(I=>I.id)),A=e.on(I=>{if(!_.isConnected){A();return}if(I.type!=="light"||!N.has(I.id))return;const U=f.find(oe=>oe.id===I.id),G=e.state.lights[I.id];y.lights[I.id]=G.on?{on:!0,...U.capabilities.includes("brightness")&&G.brightness!=null?{brightness:G.brightness}:{}}:{on:!1},S();const z=_.querySelector(`[data-id="${CSS.escape(I.id)}"]`);z&&(z.scrollIntoView({block:"nearest",behavior:"smooth"}),z.classList.add("flash"),setTimeout(()=>z.classList.remove("flash"),900))}),O=v("button.pill.primary",{onclick:()=>M()},Re("check",15),"Save");async function M(){if(!y.name.trim()){t.toast("Give the scene a name"),P.focus();return}if(!Object.keys(y.lights).length){t.toast("Pick at least one light (On or Off)");return}O.disabled=!0;try{const I=await af();I.scenes||=[],y.name=y.name.trim(),y.id||=`${u2(y.name)}_${Math.random().toString(36).slice(2,6)}`;const U={id:y.id,name:y.name,icon:y.icon,lights:y.lights,routine:{when:{...T}}};T.kind==="none"&&(U.routine.when={kind:"none"});const G=I.scenes.findIndex(oe=>oe.id===y.id);G>=0?I.scenes[G]={...I.scenes[G],...U}:I.scenes.push(U);const z=await rf(U,e);await dc(I),t.toast(z.skipped?"Saved in House 3D (Home Assistant automations need an admin)":z.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${z.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(I){O.disabled=!1,t.toast(`Could not save: ${I?.message||I}`)}}Ql(s,v("div.field-label",v("span","Name")),P,v("div.field-label",v("span","Icon")),B,v("div.field-label",v("span","Lights")),v("div.rt-tip",Re("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{y.lights={};for(const I of f){const U=e.state.lights[I.id];U?.on&&(y.lights[I.id]={on:!0,...I.capabilities.includes("brightness")&&U.brightness!=null?{brightness:U.brightness}:{}})}S(),t.toast(Object.keys(y.lights).length?`${Object.keys(y.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const I of f)y.lights[I.id]={on:!1};S()}},"Everything off"),v("button.pill",{onclick:()=>{y.lights={},S()}},"Clear")),_,v("div.field-label",v("span","When")),k,F,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),O)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>M()},Re("check",15),"Save")),w(),S(),D(),P.focus()}async function b(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const y=await af();y.scenes=(y.scenes||[]).filter(T=>T.id!==R.id),await rf(R,e,{remove:!0}),await dc(y),t.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(y){t.toast(`Could not delete: ${y?.message||y}`)}}return c(),h(),{nodes:d,update(){}}}const ec={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},p2={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},m2={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},lf=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],g2="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",cf="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",v2="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",tc=new et("#17274f"),bs=new et,nc=n=>`#${n.getHexString()}`;function ic(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function _2(n,e){const t=Xn((n-e.min)/(e.max-e.min),0,1);return bs.set("#1c4fc0").lerp(new et("#8a3d12"),t).clone()}function x2(n,e,t,{onFocus:i,onMenu:s}){const{state:o}=t,r={room:"all",sheet:null,level:e.levels[0].id};let a=null;const l=new Map(e.rooms.map(V=>[V.id,V.name])),u=e.lights.filter(V=>!V.plate&&!V.dumb&&!V.device);let c=new Map,h=new Map;const d=[];function f(V,ae){const ve=V.members.filter(Le=>t.lightCfg.get(Le)?.critical);if(!ve.length){p.toggle(V,ae);return}for(const Le of V.members)ve.includes(Le)||t.setLight(Le,{on:ae});oe(`${V.name}: left ${ve.map(Le=>t.lightCfg.get(Le).name).join(", ")} as it is (critical)`)}let m=0;const x=V=>(V?.link?.id||"").startsWith("media_player.");let p=null,g=new Map;const b=new Map(e.rooms.map(V=>[V.id,V.level])),R=e.levels.length>1,y=v("canvas",{tabindex:-1}),T=v("div.tooltip"),P=v("div.home-sub"),B=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:on},Re("power",21,2.2)),w=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(w)},Re("settings",17)),_=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(_,"scan")},Re("camera",17)),S=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(S,"kiosk")},Re(ju()?"minimize":"maximize",17)),k=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Ie({kind:"routines",tab:"autos"})},Re("wand",17)),F=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(F,"layout")},Re("split",17)),D=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(D,"agent")},Re("sparkles",13,2.2),v("span","AI")),N=v("div.scenes"),A=v("div.groups");A.style.display="none";const O=v("div.rooms"),M=v("span.title"),I=v("div.grid"),U=v("section.panel",N,A,O,v("div.list-head",M,v("button.pill",{onclick:()=>Z(!0)},"All on"),v("button.pill",{onclick:()=>Z(!1)},"All off")),v("div.devices",I));e.hideRoomList&&U.classList.add("no-list");const G=v("section.sheet.hidden");G.inert=!0;const z=v("div.panel-toast");function oe(V,ae=null){z.replaceChildren(...ae?[v("span.toast-ai",Re("sparkles",13,2.2),ae),v("span",V)]:[V]),z.classList.toggle("ai",!!ae),z.classList.add("show"),clearTimeout(z.timer),z.timer=setTimeout(()=>z.classList.remove("show"),3200)}const ue=v("div.confirm.hidden"),_e=v("div.ring.hidden"),Pe=new Map,Ve=v("div.floors",{role:"group","aria-label":"Floors",hidden:!R},e.levels.map(V=>{const ae=v("span.count.zero","0"),ve=v("button.floor",{"aria-label":V.name,onclick:()=>{xn(V.id)}},v("span",V.name),ae);return Pe.set(V.id,{b:ve,count:ae}),ve})),Y=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},Re("fit",15,2)),j=v("div.card-clip",v("div.stage",y,Ve,Y),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Wt()},Re("home",17)),v("div",v("div.home-name",e.name),P)),D,S,F,_,k,w,B),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),T,U,G,z,ue,_e),Se=v("div.card.booting",v("div.notch"),j);n.replaceChildren(Se);const Qe=new Map;for(const V of e.scenes){const ae=v("button.scene",{onclick:()=>{t.applyScene(V.id)}},Re(V.icon,19),V.name);Qe.set(V.id,ae),N.append(ae)}N.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Ie({kind:"routines"})}},Re("plus",19),"New"));const Fe="house3d:room",_t=120*1e3,Vt=()=>{try{return localStorage.getItem(Fe)||null}catch{return null}},xt=V=>{try{V?localStorage.setItem(Fe,V):localStorage.removeItem(Fe)}catch{}};let Rt=Date.now();for(const V of["pointerdown","keydown","wheel"])n.addEventListener(V,()=>{Rt=Date.now()},{capture:!0,passive:!0});function Wt(){r.sheet&&we(),r.room!=="all"&&jt("all"),a?.resetView()}function bt(){const V=Vt();V&&yt.has(V)&&r.room!==V&&jt(V)}setInterval(()=>{!r.sheet&&Vt()&&Date.now()-Rt>_t&&bt()},15e3);const yt=new Map;for(const V of[{id:"all",name:"All"},...e.rooms.filter(ae=>!ae.hidden&&ae.active!==!1)]){const ae=v("span.count.zero","0"),ve=v("button.room",{onclick:()=>{jt(V.id)}},V.name,ae);yt.set(V.id,{b:ve,count:ae}),O.append(ve)}function jt(V){V!=="all"&&!yt.has(V)||(r.room===V&&(V="all"),r.room=V,De(),Tn(),yt.get(V).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(V==="all"?null:{kind:"room",id:V}))}function xn(V){r.room!=="all"&&b.get(r.room)!==V&&(r.room="all",De()),a?.setLevel(V),Xt(V)}function Xt(V){r.level!==V&&(r.level=V,R&&r.room==="all"&&De(),Tn())}function Qt(V){return r.room==="all"||V.room===r.room}function Z(V){if(r.room==="all"){t.setAllLights(V);return}for(const ae of u)ae.room===r.room&&!ae.critical&&t.setLight(ae.id,{on:V})}function on(){if(Object.values(o.lights).some(ae=>ae.on)||Object.values(o.acs).some(ae=>ae.on)){t.setAllLights(!1);for(const ae of Object.keys(o.acs))t.acCfg.get(ae).critical||t.setAC(ae,{on:!1})}else t.setAllLights(!0)}const Pt=new Map;function W(V){const ae=V.capabilities.includes("brightness"),ve=()=>V.capabilities.length>0||x(V)||c.has(V.id),Le=v("div.tile-sub"),Ne=Zn?null:v("button.tile-more",{"aria-label":`${V.name} settings`,onclick:Q=>{Q.stopPropagation(),Ie({kind:"light",id:V.id})}},Re("sliders",15)),Ue=v(`div.tile${ae?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":V.name},v("div.bubble",Re(V.plate||V.device||V.capabilities.length?V.type:"plug",19)),v("div.tile-text",v("div.tile-name",V.name),Le),V.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Re("lock",14,2.2)):null,Ne,v("div.tile-level"));let Ce=null;Ue.addEventListener("pointerdown",Q=>{if(Q.target.closest(".tile-more")||Q.button!==0)return;Ue.setPointerCapture(Q.pointerId);const Ze=o.lights[V.id];Ce={x:Q.clientX,y:Q.clientY,start:Ze.on?Ze.brightness:0,moved:!1,step:null},Ue.classList.add("pressed"),Zn&&ve()&&(Ce.hold=setTimeout(()=>{!Ce||Ce.moved||(Ce=null,Ue.classList.remove("pressed"),Ie({kind:"light",id:V.id}))},420))}),Ue.addEventListener("pointermove",Q=>{if(!Ce)return;const Ze=Q.clientX-Ce.x;if(Math.hypot(Ze,Q.clientY-Ce.y)>8&&clearTimeout(Ce.hold),!Ce.moved&&ae&&Math.abs(Ze)>6&&Math.abs(Ze)>Math.abs(Q.clientY-Ce.y)&&(Ce.moved=!0,Ue.classList.add("dragging")),Ce.moved){const it=Xn(Ce.start+Ze/Ue.clientWidth,0,1),Ke=Math.round(it*20);Ke!==Ce.step&&(Ce.step,Ce.step=Ke),t.setLight(V.id,it<.04?{on:!1}:{on:!0,brightness:it})}});const Oe=Q=>{if(!Ce)return;const Ze=!Ce.moved&&Q.type==="pointerup";clearTimeout(Ce.hold),Ce=null,Ue.classList.remove("pressed","dragging"),Ze&&Te(V.id)};return Ue.addEventListener("pointerup",Oe),Ue.addEventListener("pointercancel",Oe),Ue.addEventListener("keydown",Q=>{(Q.key===" "||Q.key==="Enter")&&(Q.preventDefault(),Te(V.id))}),{el:Ue,cfg:V,kind:"light",update(){const Q=o.lights[V.id];Ue.classList.toggle("on",Q.on),Ue.style.setProperty("--c",nc(va(Q,bs))),Ue.style.setProperty("--level",Q.on?String(Q.brightness):"0");const Ze=h.get(V.id),it=Ze?`${ic(V,Q)} · off in ${dp(Ze.left)}`:ic(V,Q);Le.textContent=r.room==="all"&&!Zn?`${it} · ${l.get(V.room)}`:it,Ue.classList.toggle("timing",!!Ze),Ne&&(Ne.hidden=!ve())}}}function E(V){const ae=v("div.tile-sub"),ve=v("div.value"),Le=v("div.bubble"),Ne=Oe=>Q=>{Q.stopPropagation();const Ze=o.acs[V.id];t.setAC(V.id,{on:!0,target:Ze.target+Oe})},Ue=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":V.name,onclick:()=>Ie({kind:"ac",id:V.id})},Le,v("div.tile-text",v("div.tile-name",V.name),ae),V.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Re("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:Ne(-1)},Re("minus",15,2.2)),ve,v("button",{"aria-label":"Warmer",onclick:Ne(1)},Re("plus",15,2.2))),v("button.mini-power",{"aria-label":`${V.name} power`,onclick:Oe=>{Oe.stopPropagation();const Q=!o.acs[V.id].on;me(V,Q,()=>{t.setAC(V.id,{on:Q})})}},Re("power",16,2.2)));Ue.addEventListener("keydown",Oe=>{Oe.key==="Enter"&&Ie({kind:"ac",id:V.id})});let Ce=null;return{el:Ue,cfg:V,kind:"ac",update(){const Oe=o.acs[V.id];Ue.classList.toggle("on",Oe.on),Ue.classList.toggle("idle",Oe.on&&Oe.idle),Ue.style.setProperty("--c",$n[Oe.mode]),Ce!==Oe.mode&&(Le.replaceChildren(Re(V.type==="thermostat"?"thermo":Oe.mode,19)),Ce=Oe.mode),ve.textContent=`${Oe.target}°`,ae.textContent=`${Oe.on?Oe.idle?"Idle":ec[Oe.mode]:"Off"} · Room ${Oe.roomTemp.toFixed(Zn?0:1)}°`}}}for(const V of e.acs)Pt.set(V.id,E(V));const ee=new Set(e.lights.filter(V=>Qn(V)).map(V=>V.id)),le=new Set(e.lights.filter(V=>V.plate).map(V=>V.id)),fe=V=>V.plate?ee.has(V.id):V.dumb?ee.has(V.poweredBy)&&le.has(V.poweredBy):!0;for(const V of e.lights)fe(V)&&Pt.set(V.id,W(V));function Te(V){const ae=t.lightCfg.get(V);me(ae,!o.lights[V].on,()=>{a?.lights.get(V)?.bump(),t.toggleLight(V)})}const ke=V=>["tv","soundbar"].includes(V?.type)||(V?.link?.id||"").startsWith("media_player."),he=(V,ae)=>V?.confirm===!0||ke(V)&&V?.confirm!==!1||!ae&&V?.confirmOff===!0;function me(V,ae,ve){if(!he(V,ae)){ve();return}const Le=()=>{ue.classList.add("hidden"),ue.replaceChildren()};ue.replaceChildren(v("div.confirm-box",v("div.confirm-title",`Turn ${V.name} ${ae?"on":"off"}?`),v("div.confirm-actions",v("button.pill",{onclick:Le},"Cancel"),v("button.pill.primary",{onclick:()=>{Le(),ve()}},ae?"Turn on":"Turn off")))),ue.classList.remove("hidden"),ue.onclick=Ne=>{Ne.target===ue&&Le()}}function De(){const V=[];let ae=0;const ve=Ne=>{Ne.el.style.setProperty("--i",ae++),V.push(Ne.el)},Le=[...e.levels].sort((Ne,Ue)=>(Ue.id===r.level)-(Ne.id===r.level));for(const Ne of Le){const Ue=V.length;for(const Ce of e.rooms){if(Ce.level!==Ne.id||r.room!=="all"&&Ce.id!==r.room)continue;const Oe=[...Pt.values()].filter(Q=>Q.cfg.room===Ce.id);Oe.length&&(r.room==="all"&&V.push(v("div.group-label",Ce.name)),Oe.filter(Q=>Q.kind==="ac").forEach(ve),Oe.filter(Q=>Q.kind==="light").forEach(ve))}R&&r.room==="all"&&V.length>Ue&&V.splice(Ue,0,v("div.level-label",Ne.name))}V.length?Zn&&e.lights.some(Ne=>Ne.capabilities.length&&Qt(Ne))&&V.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):V.push(v("div.group-label","No devices in this room yet")),I.replaceChildren(...V),I.parentElement.scrollTop=0}let Je=null;function Ie(V){r.sheet=V,V.kind==="group"&&p?.show(g.get(V.id),!0),Je=V.kind==="routines"?f2(e,t,{sheetHead:tt,toast:oe,close:we},{tab:V.tab||"scenes"}):V.kind==="display"?J():V.kind==="ac"?ut(V.id):V.kind==="group"?Ut(V.id):x(t.lightCfg.get(V.id))?Gt(V.id):Hn(V.id),clearInterval(m),Je.live&&(m=setInterval(()=>Je?.update(),1e3)),G.replaceChildren(...Je.nodes),U.classList.add("hidden"),G.classList.remove("hidden"),U.inert=!0,G.inert=!1,Se.classList.add("detail"),Yn(),V.kind!=="display"&&V.kind!=="routines"&&i(V.kind==="ac"?V:{kind:"room",id:t.lightCfg.get(V.kind==="group"?g.get(V.id).members[0]:V.id).room}),Tn()}function we(){return r.sheet?(clearInterval(m),r.sheet.kind==="group"&&p?.show(g.get(r.sheet.id),!1),r.sheet=null,Je=null,G.classList.add("hidden"),U.classList.remove("hidden"),U.inert=!1,G.inert=!0,Se.classList.remove("detail"),i(r.room==="all"?null:{kind:"room",id:r.room}),Tn(),!0):!1}function tt(V,ae,ve){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:we},Re("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",V),ae),ve)}function ct(V){const ae=v("span.num"),ve=v("div.big",ae,v("small",V));let Le=null;return{el:ve,set(Ne,Ue){ve.classList.toggle("off",Ue),Ne!==Le&&(Le!==null&&(ae.classList.remove("tick-up","tick-down"),ae.offsetWidth,ae.classList.add(Ne>Le?"tick-up":"tick-down")),ae.textContent=Ne,Le=Ne)}}}function ut(V){const ae=t.acCfg.get(V),ve=()=>o.acs[V],Le=$=>t.setAC(V,$),Ne=t.acCfg.get(V),Ue=v("div.sheet-sub"),Ce=v("button.round.power",{"aria-label":"Power",onclick:()=>{const $=!ve().on;me(Ne,$,()=>{Le({on:$})})}},Re("power",21,2.2)),Oe=ct("°C"),Q=v("button.toggle-chip",{onclick:()=>{Le({eco:!ve().eco})}},Re("leaf",17),"Eco Mode",v("span.switch")),Ze=Wo({min:ae.min,max:ae.max,value:ve().target,gradient:g2,labels:[`${ae.min}°`,`${ae.max}°`],onInput:$=>Le({on:!0,target:$})}),it=()=>t.acFeatures(V),Ke=($,re,ne,se,pe)=>{const be=v("div.option-value");let ce=v("span");const Ee=v("button.option",{onclick:()=>{Ee.classList.add("open"),zM(j,Ee,se().map(Xe=>({label:ne[Xe],selected:ve()[$]===Xe,icon:ve()[$]===Xe?Re("check",16,2.4):null,action:()=>{Le($==="mode"?{on:!0,mode:Xe}:{[$]:Xe})}})),{onClose:()=>Ee.classList.remove("open")})}},ce,v("span.corner",Re("down",15,2.2)),v("div.option-label",re),be);let ye=null;return{el:Ee,update(){be.textContent=ne[ve()[$]];const Xe=pe||ve().mode;if(ye!==Xe){const pt=Re(Xe,24,1.6);ce.replaceWith(pt),ce=pt,ye=Xe}}}},gt=Ke("mode","Mode",ec,()=>it().modes,null),It=Ke("fan",Zn?"Fan":"Fan speed",p2,()=>it().fans,"fan"),$t=Ke("swing","Airflow",m2,()=>E0,"wind"),en=v("div.option-value"),Bt=v("button.option",{onclick:()=>{Le({sleep:!ve().sleep})}},Re("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),en),C=v("div.options",gt.el,It.el,Bt,$t.el);return{nodes:[tt(ae.name,Ue,Ce),v("div.readout",Oe.el,Q),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{Le({on:!0,target:ve().target-1})}},Re("minus",18,2.2)),Ze.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{Le({on:!0,target:ve().target+1})}},Re("plus",18,2.2))),C],update(){const $=ve(),re=it(),ne=[[gt.el,re.modes.length>0],[It.el,re.fans.length>0],[Bt,re.sleep],[$t.el,re.swing]];for(const[se,pe]of ne)se.hidden=!pe;Q.hidden=!re.eco,C.style.gridTemplateColumns=`repeat(${ne.filter(([,se])=>se).length||1}, 1fr)`,Ce.classList.toggle("on",$.on),Ue.replaceChildren(Re("thermo",14),"Room ",v("b",`${$.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:$.on?$n[$.mode]:"rgba(255,255,255,.25)",boxShadow:$.on&&!$.idle?`0 0 8px ${$n[$.mode]}`:"none"}})),Oe.set($.target,!$.on),Ze.set($.target),Q.classList.toggle("on",$.eco),gt.update(),It.update(),$t.update(),Bt.classList.toggle("active",$.sleep),en.textContent=$.sleep?"On":"Off"}}}function J(){const V=v("div.sheet-sub"),ae=()=>a?a.graphics:ri();let ve=null;const Le=ce=>{lu(ce),Pa(),a?.setGraphics(ce)&&oe("This one takes effect after a refresh (button below)"),be.update()},Ne=(ce,Ee,ye)=>{const Xe=v("div.disp-seg");return{el:Xe,draw:()=>Xe.replaceChildren(...ce.map(([qe,st])=>v(`button.pill${Ee()===qe?".on":""}`,{onclick:()=>{ye(qe)}},st)))}},Ue=(()=>{const ce=v("button.disp-toggle",{onclick:()=>{Le({maxFps:(ae().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ce,draw:()=>ce.classList.toggle("on",(ae().maxFps||0)>0)}})(),Ce=(ce,Ee,ye)=>{const Xe=v("button.disp-toggle",{onclick:()=>{Le({[ce]:!ae()[ce]})}},v("span.disp-knob"),v("span",v("b",Ee),ye?v("small",ye):null));return{el:Xe,draw:()=>Xe.classList.toggle("on",!!ae()[ce])}},Oe=Ne([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],xp,ce=>{PM(ce),be.update()}),Q=Ne([[null,"Whole home"],...[...yt.keys()].filter(ce=>ce!=="all").map(ce=>[ce,l.get(ce)])],Vt,ce=>{xt(ce),ce&&bt(),be.update()}),Ze=Ne([["low","Low power"],["full","Full"],["device","Device default"]],()=>Sp()?Object.entries(au).find(([,ce])=>Object.entries(ce).every(([Ee,ye])=>ri()[Ee]===ye))?.[0]||null:"device",ce=>{const Ee=ce==="device"?DM():lu(au[ce]);Pa(),a?.setGraphics({...Ee})&&oe("This one takes effect after a refresh (button below)"),be.update()}),it=Ne([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ri().pixelRatio,ce=>Le({pixelRatio:ce})),Ke=Ne([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ri().motionPixelRatio>0?ri().motionPixelRatio:null,ce=>Le({motionPixelRatio:ce})),gt=Ne([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ri().sharpFade??0,ce=>Le({sharpFade:ce})),It=Ne([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ri().sunDetail,ce=>Le({sunDetail:ce})),$t=Ne([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ri().lampShadowCap,ce=>Le({lampShadowCap:ce})),en=Ne([[0,"Off"],[4,"4×"]],()=>ri().glowSamples,ce=>Le({glowSamples:ce})),Bt=[Ue,Ce("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Ce("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Ce("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Ce("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Ce("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],C=[Ce("glow","Glow","bloom around lit lamps"),Ce("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Ce("sunShadows","Sun shadows"),Ce("windowLight","Window light","soft daylight beams"),Ce("antialias","Smooth edges","MSAA; after a refresh"),Ce("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],$=v("span.disp-fps","—"),re=v("p.timer-note.disp-note.disp-fault"),ne=v("button.pill",{onclick:async()=>{a&&(ne.disabled=!0,$.textContent="measuring for 4 s…",ve=a.bench?await a.bench(4):{fps:await a.measure(3)},ne.disabled=!1,be.update())}},Re("activity",14),"Benchmark"),se=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Re("rotate",14),"Refresh dashboard (load updates)"),be={nodes:[tt("Display",V,null),v("div.field-label",v("span","Layout")),Oe.el,v("div.field-label",v("span","Room on this device")),Q.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),Ze.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),it.el,v("div.field-label",v("span","Resolution while moving")),Ke.el,v("div.field-label",v("span","Sharpen after moving")),gt.el,v("div.disp-toggles",C.map(ce=>ce.el)),v("div.field-label",v("span","Sun shadow detail")),It.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",Bt.map(ce=>ce.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),$t.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),en.el,v("div.disp-row",ne,$),re,se,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ce=ae();Oe.draw(),Q.draw(),Ze.draw(),it.draw(),Ke.draw(),gt.draw(),It.draw(),$t.draw(),en.draw();for(const Xe of[...C,...Bt])Xe.draw();V.replaceChildren(`${es.gpu||"GPU unknown"} · started ${es.low?"low power":"full"} (${es.source})`),re.hidden=!ce.fault,re.textContent=ce.fault?`Graphics fallback: ${ce.fault}. Refresh to try again.`:"";const Ee=ce.size?`${ce.size[0]}×${ce.size[1]}`:"",ye=ve;$.textContent=ye==null?`drawing ${Ee} at ${ce.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${ye.fps} fps`,ye.frameP90!=null?`p90 ${ye.frameP90} ms`:null,ye.calls!=null?`${ye.calls} draws`:null,ye.cpuMed!=null?`CPU ${ye.cpuMed} ms`:null,ye.renderPixelRatio?`while moving at ${ye.renderPixelRatio}× (${Ee})`:`${Ee} at ${ce.drawnPixelRatio}×`,ye.fastShaders?`fast shaders ${Object.values(ye.fastShaders).filter(Boolean).length}/${Object.keys(ye.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return be}const ze={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},ge=V=>V?.tvColour?{...V.tvColour}:{...ze},Be=V=>V?.tvColour?e.lights.find(ae=>ae.id===V.tvColour.light&&ae.follow):e.lights.find(ae=>ae.follow),$e=()=>e.lights.filter(V=>(V.capabilities||[]).includes("color")&&V.link?.service==="homeassistant"&&String(V.link.id||"").startsWith("light.")),xe=V=>!!ln(`script.lamp_step_${String(V).split(".")[1]}`)||/KAJPLATS/i.test(dd(V));function lt(V){let ae=!1;for(const ve of e.lights){if(ve.type!=="tv")continue;const Le=Be(ve),Ne=ln(ge(ve).target)?.state;if(!(!Le||!Ne)){if(Ne===V.link?.id)return Le.follow;Le.id===V.id&&(ae=!0)}}return ae?null:V.follow||null}function je(V){const ae=ge(V);if(!ln(ae.interval)&&!ln(ae.band))return null;const ve=Be(V),Le=(pe,be)=>ss("input_number","set_value",{value:be},pe).catch(ce=>oe(ce.message||String(ce))),Ne=pe=>e.lights.find(be=>be.link?.id===pe)?.name||ln(pe)?.attributes?.friendly_name||pe,Ue=()=>ln(ae.target)?ln(ae.target).state:null,Ce=v("b"),Oe=ve?v("button.disp-toggle",{onclick:pe=>{pe.currentTarget.classList.toggle("on"),ss("input_boolean","toggle",{},ve.follow).catch(be=>oe(be.message||String(be)))}},v("span.disp-knob"),v("span",Ce,v("small","takes the colour of the top of the screen"))):null,Q=async pe=>{const be=ln(ae.target)?.attributes?.options||[];try{be.includes(pe)||await ss("input_select","set_options",{options:[...be,pe]},ae.target),await ss("input_select","select_option",{option:pe},ae.target)}catch(ce){oe(ce.message||String(ce))}},Ze=v("div.field-label",v("span","Light that follows")),it=v("div.tv-target");let Ke=null;const gt=()=>{const pe=Ue();Ze.style.display=it.style.display=pe==null?"none":"";const be=$e(),ce=JSON.stringify([pe,be.map(ye=>[ye.id,ye.name])]);if(pe==null||ce===Ke)return;Ke=ce;const Ee=be.filter((ye,Xe)=>be.findIndex(pt=>pt.link.id===ye.link.id)===Xe).map(ye=>[ye.link.id,ye.name]);if(Ee.some(([ye])=>ye===pe)||Ee.push([pe,Ne(pe)]),Ee.length<=4)it.replaceChildren(v("div.disp-seg",...Ee.map(([ye,Xe])=>v(`button.pill${ye===pe?".on":""}`,{onclick:()=>{Q(ye)}},Xe))));else{const ye=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>Q(ye.value)},...Ee.map(([Xe,pt])=>v("option",{value:Xe},pt)));ye.value=pe,it.replaceChildren(ye)}},It=(pe,be)=>{const ce=v("div.disp-seg");let Ee=null;return{row:ce,draw:()=>{const Xe=Number(ln(pe)?.state);Xe!==Ee&&(Ee=Xe,ce.replaceChildren(...be.map(([pt,qe])=>v(`button.pill${Xe===pt?".on":""}`,{onclick:()=>{Le(pe,pt)}},qe))))}}},$t=It(ae.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),en=It(ae.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),Bt=It(ae.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),C=v("div.field-label",v("span","Fade")),$=v("p.timer-note","This lamp can’t fade; steps only."),re=v("span"),ne=v("span");return{el:v("div.tv-colour",Oe,Ze,it,v("div.field-label",v("span","Colour sampled every"),re),$t.row,v("div.field-label",v("span","Top band of the picture"),ne),en.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Oe?.classList.toggle("on",ln(ve.follow)?.state==="on");const pe=Ue();Oe&&(Ce.textContent=`${pe?Ne(pe):ve.name} follows the picture`),gt();const be=!!(pe&&ln(ae.fade)),ce=be&&!xe(pe);C.style.display=Bt.row.style.display=ce?"":"none",$.style.display=be&&!ce?"":"none",be&&!ce&&($.textContent=/KAJPLATS/i.test(dd(pe))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ce&&Bt.draw(),$t.draw(),en.draw();const Ee=Number(ln(ae.interval)?.state),ye=Number(ln(ae.band)?.state);re.textContent=Number.isFinite(Ee)?Ee===0?"as fast as it can":`${Ee} s + sampling`:"—",ne.textContent=Number.isFinite(ye)?`top ${ye} %`:"—"}}}function Gt(V){const ae=t.lightCfg.get(V),ve=ae.link.id,Le=()=>ln(ve),Ne=(st,dt)=>_r(ve,st,dt).catch(vt=>oe(`${ae.name}: ${vt.message||vt.code||vt}`)),Ue=v("div.sheet-sub"),Ce=v("button.round.power",{"aria-label":"Power",onclick:()=>Te(V)},Re("power",21,2.2)),Oe=ct("%"),Q=[tt(ae.name,Ue,Ce),v("div.readout",Oe.el)];let Ze=0;const it=Wo({min:0,max:100,value:Math.round((Le()?.attributes?.volume_level??0)*100),gradient:cf,detent:5,onInput:st=>{Ze=Date.now(),Oe.set(st,!1),clearTimeout(it.t),it.t=setTimeout(()=>Ne("volume_set",{volume_level:st/100}),150)}}),Ke=v("button.round",{"aria-label":"Mute",onclick:()=>{Ne("volume_mute",{is_volume_muted:!Le()?.attributes?.is_volume_muted})}},Re("speaker",18)),gt=v("div.slider-row",Ke,it.el,v("button.round",{"aria-label":"Louder",onclick:()=>{Ne("volume_up")}},Re("plus",18))),It=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>Ne("media_previous_track")},Re("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{Ne("media_play_pause")}},Re("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>Ne("media_next_track")},Re("skipFwd",18,2.2))),$t=It.children[1],en=v("select.media-select",{onchange:()=>Ne("select_source",{source:en.value})}),Bt=v("select.media-select",{onchange:()=>Ne("select_sound_mode",{sound_mode:Bt.value})}),C=v("label.media-field",v("span","Input"),en),$=v("label.media-field",v("span","Sound mode"),Bt),re=v("div.sheet-note");let ne=null,se=null,pe=null,be=null,ce=null,Ee=null;if(ae.remote||ae.volumeScript){const st=Tt=>ss("remote","send_command",{command:Tt},ae.remote).catch(at=>oe(`Remote: ${at.message||at.code||at}`)),dt=Tt=>(ae.volumeScript?ss("script",ae.volumeScript.replace(/^script\./,""),{steps:Tt}):_r(ve,Tt>0?"volume_up":"volume_down")).catch(at=>oe(`Volume: ${at.message||at.code||at}`)),vt=(Tt,at,At,fn="")=>{let Ht=0;const Un=()=>{clearInterval(Ht),Ht=0};return v(`button.round${fn}`,{"aria-label":Tt,onpointerdown:ii=>{ii.preventDefault(),At(),Un(),Ht=setInterval(At,260)},onpointerup:Un,onpointerleave:Un,onpointercancel:Un,oncontextmenu:ii=>ii.preventDefault()},at)},ht=(Tt,at,At,fn="")=>v(`button.round${fn}`,{"aria-label":Tt,onclick:()=>{At()}},at);se=ae.volumeScript?e.lights.find(Tt=>Tt.type==="soundbar"&&Tt.room===ae.room&&Tt.link?.service==="homeassistant"&&Tt.link.id.startsWith("media_player."))?.link.id||null:ve;const mt=se;pe=v("div.vol-track",v("i.vol-fill")),be=v("span.vol-pct",""),ce=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{mt&&_r(mt,"volume_mute",{is_volume_muted:!ln(mt)?.attributes?.is_volume_muted}).catch(Tt=>oe(`Mute: ${Tt.message||Tt.code||Tt}`))}},Re("volume",20,2));let He=null;const an=Tt=>{const at=pe.getBoundingClientRect();return Xn(1-(Tt.clientY-at.top)/at.height,0,1)},Et=Tt=>{Ze=Date.now(),pe.style.setProperty("--v",String(Tt)),be.textContent=`${Math.round(Tt*100)}%`};pe.addEventListener("pointerdown",Tt=>{!mt||ln(mt)?.attributes?.volume_level==null||(Tt.preventDefault(),pe.setPointerCapture(Tt.pointerId),He=!0,Et(an(Tt)))}),pe.addEventListener("pointermove",Tt=>{He&&Et(an(Tt))});const sn=Tt=>{if(!He)return;He=null;const at=an(Tt);Et(at),_r(mt,"volume_set",{volume_level:Math.round(at*100)/100}).catch(At=>oe(`Volume: ${At.message||At.code||At}`))};pe.addEventListener("pointerup",sn),pe.addEventListener("pointercancel",()=>{He=null});const yn=ae.remote?v("div.dpad-ring",vt("Up",Re("up",26,2.4),()=>st("DPAD_UP"),".arrow.up"),vt("Left",Re("back",26,2.4),()=>st("DPAD_LEFT"),".arrow.left"),vt("Right",Re("next",26,2.4),()=>st("DPAD_RIGHT"),".arrow.right"),vt("Down",Re("down",26,2.4),()=>st("DPAD_DOWN"),".arrow.down"),ht("OK",v("span","OK"),()=>st("DPAD_CENTER"),".ok")):null;Ee=ae.remote?ht("Play or pause",Re("play",20,2.2),()=>st("MEDIA_PLAY_PAUSE")):null;const ni=ae.remote?v("div.remote-keys",ht("Back",Re("undo",20,2.2),()=>st("BACK")),ht("Home",Re("home",20,2),()=>st("HOME")),Ee):null;ne=v("div.remote-body",v("div.remote-main",yn,ni),v("div.vol-pill",ce,vt("Volume up",Re("plus",20,2.4),()=>dt(1),".vol-key"),pe,vt("Volume down",Re("minus",20,2.4),()=>dt(-1),".vol-key"),be))}const ye=ae.type==="tv"?je(ae):null,Xe=v("div.field-label",v("span","Volume")),pt=v("div.field-label",v("span","Playback"));Q.push(...ne?[v("div.field-label",v("span","Remote")),ne]:[],Xe,gt,pt,It,...ye?[v("div.field-label",v("span","Backlight from the picture")),ye.el]:[],C,$,re);const qe=(st,dt,vt)=>{const ht=JSON.stringify(dt);st.dataset.key!==ht&&(st.dataset.key=ht,st.replaceChildren(...dt.map(mt=>v("option",{value:mt},mt)))),vt!=null&&document.activeElement!==st&&(st.value=vt)};return{nodes:Q,live:!0,update(){const st=Le(),dt=st?.attributes||{},vt=o.lights[V].on;Ce.classList.toggle("on",vt);const ht=[dt.app_name,dt.media_title].filter(Boolean).join(" · ");Ue.replaceChildren(l.get(ae.room)," · ",v("b",st?st.state==="unavailable"?"Offline":st.state[0].toUpperCase()+st.state.slice(1):"Not found"),ht?` · ${ht}`:"");const He=dt.volume_level!=null&&!ae.volumeScript&&!ne;gt.style.display=Xe.style.display=He?"":"none",He&&Date.now()-Ze>2500&&(it.set(Math.round(dt.volume_level*100)),Oe.set(Math.round(dt.volume_level*100),!vt||dt.is_volume_muted)),He||Oe.set(vt?100:0,!vt),Q[1].style.display=ne?"none":"",Ke.classList.toggle("on",!!dt.is_volume_muted);const an=st?.state==="playing";$t.replaceChildren(Re(an?"pause":"play",20,2.2)),Ee?.replaceChildren(Re(an?"pause":"play",20,2.2));const Et=["playing","paused","buffering"].includes(st?.state)||!!dt.media_title;if(pt.style.display=It.style.display=Et?"":"none",pe){const sn=se?ln(se)?.attributes||{}:{},yn=sn.volume_level!=null;pe.classList.toggle("unknown",!yn),yn&&Date.now()-Ze>2500&&(pe.style.setProperty("--v",String(sn.volume_level)),be.textContent=sn.is_volume_muted?"muted":`${Math.round(sn.volume_level*100)}%`),yn||(be.textContent=""),ce.replaceChildren(Re(sn.is_volume_muted?"muted":"volume",20,2)),ce.classList.toggle("on",!!sn.is_volume_muted)}C.style.display=Array.isArray(dt.source_list)&&dt.source_list.length?"":"none",Array.isArray(dt.source_list)&&qe(en,dt.source_list,dt.source),$.style.display=Array.isArray(dt.sound_mode_list)&&dt.sound_mode_list.length?"":"none",Array.isArray(dt.sound_mode_list)&&qe(Bt,dt.sound_mode_list,dt.sound_mode),re.textContent=st?`${ve}${dt.source?` · input ${dt.source}`:""}`:`${ve} is not in Home Assistant right now`,ye?.update()}}}function Ut(V){const ae=g.get(V),ve=ae.members.filter(Ue=>o.lights[Ue]),Le=[...new Set(ve.flatMap(Ue=>t.lightCfg.get(Ue).capabilities))],Ne=()=>o.lights[ve.find(Ue=>o.lights[Ue].on)||ve[0]];return Hn(ve[0],{name:ae.name,caps:Le,s:Ne,set:Ue=>{for(const Ce of ve)t.setLight(Ce,Ue)},toggle:()=>{const Ue=!ve.some(Ce=>o.lights[Ce].on);f(ae,Ue)},sub:()=>{const Ue=ve.filter(Ce=>o.lights[Ce].on).length;return[`Group · ${ve.length} lamps`," · ",v("b",Ue?`${Ue} on`:"Off")]}})}function In(V){const ae=c.get(V);if(!ae)return null;const ve=v("span.timer-text"),Le=v("i"),Ne=(it,Ke,gt,It)=>ss(it,Ke,gt,It).catch($t=>oe($t.message||String($t))),Ue=[v("div.timer-line",Re("clock",15,2.2),ve),v("div.timer-bar",Le)];let Ce=null,Oe=null;const Q=ae.tplink;if(Q?.enabled||Q?.minutes){const it=[];if(Q.enabled&&(Ce=v("button.disp-toggle.timer-auto",{onclick:()=>{Ne("switch","toggle",{},Q.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),it.push(Ce)),Q.minutes){Oe=v("span.timer-mins");const Ke=gt=>()=>{const It=ln(Q.minutes),$t=It?.attributes||{},en=Math.min($t.max??1440,Math.max($t.min??1,(Number(It?.state)||0)+gt));Ne("number","set_value",{value:en},Q.minutes)};it.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Ke(-15)},Re("minus",16,2.4)),Oe,v("button.round",{"aria-label":"15 minutes more",onclick:Ke(15)},Re("plus",16,2.4))))}Ue.push(...it)}if(ae.countdown){const it=()=>ln(ae.countdown),Ke=()=>({s:1,sec:1,min:60,h:3600})[it()?.attributes?.unit_of_measurement]||1,gt=It=>()=>{Ne("number","set_value",{value:Math.round(It/Ke())},ae.countdown)};Ue.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:gt(1800)},"30 min"),v("button.pill",{onclick:gt(3600)},"1 h"),v("button.pill",{onclick:gt(2*3600)},"2 h"),v("button.pill",{onclick:gt(0)},"Cancel")))}for(const it of ae.autos)Ue.push(v("p.timer-note",`“${it.name}” switches it off ${zl(it.delay)} after it comes on.`));const Ze=v("div.timer-box",...Ue);return{el:Ze,update(){const it=h.get(V);if(Ze.classList.toggle("running",!!it),it)ve.replaceChildren("Turns off in ",v("b",qy(it.left)),v("span.timer-how",` · ${it.how}`)),Le.style.width=`${Math.max(0,Math.min(100,it.left/it.total*100))}%`;else{const Ke=Q?.enabled?ln(Q.enabled)?.state==="on":!!Q,gt=Number(ln(Q?.minutes)?.state);ve.replaceChildren(Q&&Ke&&gt>0?`Auto-off ${zl(gt*60)} after it comes on`:ae.autos.length?"Switched off by an automation after a while":Q&&!Ke?"Auto-off is off":"No timer running"),Le.style.width="0%"}if(Ce?.classList.toggle("on",ln(Q.enabled)?.state==="on"),Oe){const Ke=Number(ln(Q.minutes)?.state);Oe.textContent=Number.isFinite(Ke)?`after ${zl(Ke*60)}`:"—"}}}}function Hn(V,ae=null){const ve=ae?{...t.lightCfg.get(V),name:ae.name,capabilities:ae.caps}:t.lightCfg.get(V),Le=ae?ae.s:()=>o.lights[V],Ne=ae?ae.set:$=>t.setLight(V,$),Ue=ve.capabilities,Ce=v("div.sheet-sub"),Oe=v("button.round.power",{"aria-label":"Power",onclick:()=>ae?ae.toggle():Te(V)},Re("power",21,2.2)),Q=ct("%"),Ze=[tt(ve.name,Ce,Oe),v("div.readout",Q.el)],it={};Ue.includes("brightness")&&(it.brightness=Wo({min:5,max:100,value:Math.round(Le().brightness*100),gradient:cf,detent:5,onInput:$=>Ne({on:!0,brightness:$/100})}),Ze.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{Ne({on:!0,brightness:Le().brightness-.1})}},Re("dim",18)),it.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{Ne({on:!0,brightness:Le().brightness+.1})}},Re("bright",18)))));let Ke=null;Ue.includes("temp")&&(Ke=v("span"),it.temp=Wo({min:2200,max:6500,step:100,value:Le().temp,gradient:v2,compact:!0,detent:500,onInput:$=>Ne({on:!0,temp:$})}),Ze.push(v("div.field-label",v("span","Colour temperature"),Ke),v("div.slider-row",it.temp.el)));let gt=null;const It=ae?null:lt(ve);It&&(gt=v("button.disp-toggle.follow",{onclick:()=>{gt.classList.toggle("on"),ss("input_boolean","toggle",{},It).catch($=>oe($.message||String($)))}},v("span.disp-knob"),v("span",v("b",ve.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Ze.push(gt));const $t=ae?null:In(V);$t&&Ze.push($t.el);let en=[],Bt=null,C=null;return Ue.includes("color")?(C=v("span"),Bt=GM({value:Le().color,onInput:$=>Ne({on:!0,color:$})}),en=lf.map($=>v("button.swatch",{"aria-label":`Colour ${$}`,vars:{"--sw":$},onclick:()=>{Ne({on:!0,color:$})}})),Ze.push(v("div.field-label",v("span","Colour"),C),Bt.el,v("div.swatches",en))):Ze.push(v("div.sheet-note",Re(ve.type,20),`${l.get(ve.room)} · drag across a light tile to dim it, or ${Zn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Ze,live:!!gt,update(){const $=Le();Oe.classList.toggle("on",$.on),gt&&gt.classList.toggle("on",ln(It)?.state==="on"),$t?.update(),ae?Ce.replaceChildren(...ae.sub()):Ce.replaceChildren(l.get(ve.room)," · ",v("b",$.on?"On":"Off")),Q.set(Ue.includes("brightness")?Math.round($.brightness*100):$.on?100:0,!$.on),it.brightness?.set(Math.round($.brightness*100)),it.temp?.set($.temp),Ke&&(Ke.textContent=$.color?"—":`${$.temp} K`),en.forEach((re,ne)=>re.classList.toggle("selected",$.color?.toLowerCase()===lf[ne])),Bt?.set($.color),C&&(C.textContent=$.color?$.color.toUpperCase():"White")}}}function Yn(){T.classList.remove("show")}function ms(V){if(!V){Yn();return}let ae,ve,Le,Ne;if(V.kind==="light"){const Ue=t.lightCfg.get(V.id),Ce=o.lights[V.id];ae=Ue.name,ve=ic(Ue,Ce),Le=Ce.on,Ne=nc(va(Ce,bs))}else if(V.kind==="group"){const Ue=g.get(V.id);if(!Ue){Yn();return}const Ce=Ue.members.filter(Oe=>o.lights[Oe]?.on).length;ae=Ue.name,ve=`${Ce}/${Ue.members.length} on · hold for controls`,Le=Ce>0,Ne=Ue.color||"#7fb0ff"}else{const Ue=t.acCfg.get(V.id),Ce=o.acs[V.id];ae=Ue.name,ve=Ce.on?`${Ce.idle?"Idle":ec[Ce.mode]} ${Ce.target}°`:"Off",Le=Ce.on&&!Ce.idle,Ne=$n[Ce.mode]}T.replaceChildren(v("i.dot"),ae,v("span",ve)),T.classList.toggle("on",Le),T.style.setProperty("--dot",Ne),T.style.left=`${Xn(V.x,70,Se.clientWidth-70)}px`,T.style.top=`${Math.max(64,V.y)}px`,T.classList.add("show")}function Hi(){if(r.sheet?.kind==="ac"){const ve=o.acs[r.sheet.id];return ve.on?ve.mode==="cool"||ve.mode==="heat"||ve.mode==="auto"?_2(ve.target,t.acCfg.get(r.sheet.id)):new et($n[ve.mode]).multiplyScalar(.38):tc.clone().multiplyScalar(.8)}const V=new et(0,0,0);let ae=0;for(const ve of e.lights){const Le=o.lights[ve.id];if(!Le.on)continue;const Ne=ve.capabilities.includes("brightness")?Le.brightness:1;va(Le,bs),V.r+=bs.r*Ne,V.g+=bs.g*Ne,V.b+=bs.b*Ne,ae+=Ne}return ae?(V.multiplyScalar(.42/ae),tc.clone().lerp(V,Xn(ae/3.5,.25,.8))):tc.clone()}function Tn(){const V=u.map(Oe=>o.lights[Oe.id]),ae=V.filter(Oe=>Oe.on).length,ve=Object.values(o.acs).filter(Oe=>Oe.on),Le=ae>0||ve.length>0;P.replaceChildren(v("span.hs-count",v("span.live",{style:Le?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",ae?`${ae} of ${V.length}`:"No")),v("span.hs-label",`lights on${ve.length?` · AC ${ve[0].target}°`:""}`)),B.classList.toggle("on",Le);for(const[Oe,Q]of Qe)Q.classList.toggle("active",t.sceneActive(Oe));for(const[Oe,{b:Q,count:Ze}]of yt){Q.classList.toggle("active",r.room===Oe);const it=u.filter(Ke=>(Oe==="all"||Ke.room===Oe)&&o.lights[Ke.id].on).length;Ze.textContent=it,Ze.classList.toggle("zero",it===0||Oe==="all")}for(const[Oe,{b:Q,count:Ze}]of Pe){Q.classList.toggle("active",r.level===Oe),Q.setAttribute("aria-pressed",String(r.level===Oe));const it=u.filter(Ke=>Ke.level===Oe&&o.lights[Ke.id].on).length;Ze.textContent=it,Ze.classList.toggle("zero",it===0)}const Ne=u.filter(Qt),Ue=Ne.filter(Oe=>o.lights[Oe.id].on).length;M.replaceChildren(v("b",r.room==="all"?"Whole home":l.get(r.room)),` · ${Ue} of ${Ne.length} on`);for(const Oe of Pt.values())Oe.update();for(const Oe of d)Oe();Je?.update();const Ce=nc(Hi());Se.style.setProperty("--mood",Ce)}return t.on(()=>Tn()),window.addEventListener("keydown",V=>{V.key==="Escape"&&!we()&&s(null,"escape")}),De(),Tn(),{canvas:y,card:Se,attach(V){a=V,Se.classList.remove("booting"),Xt(V.level),bt()},setTimerSources(V){c=V;for(const ae of V.keys())Pt.get(ae)?.update()},setTimers(V){const ae=new Set([...h.keys(),...V.keys()]);h=V;for(const ve of ae)Pt.get(ve)?.update();r.sheet?.kind==="light"&&(ae.has(r.sheet.id)||c.has(r.sheet.id))&&Je?.update()},levelShown:Xt,viewMoved(V){Y.classList.toggle("show",V)},showTooltip:ms,openSheet:Ie,closeSheet:we,selectRoom:jt,toggleLight:Te,get room(){return r.room},setNotch(V){Se.style.setProperty("--notch-x",`${V}px`)},setAgentLive(V){D.hidden=!V},relayout(){Se.classList.remove("relayout"),Se.offsetWidth,Se.classList.add("relayout"),clearTimeout(Se.relayoutTimer),Se.relayoutTimer=setTimeout(()=>Se.classList.remove("relayout"),600)},setGroups(V,ae){d.length=0,p=ae,g=new Map(V.map(ve=>[ve.id,ve])),A.replaceChildren(...V.map(ve=>{const Le=v("span.group-dot",{style:{background:ve.color}}),Ne=v("span.group-n");let Ue=0,Ce=!1;const Oe=v("button.group",{title:`${ve.name}: ${ve.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Ce){Ce=!1;return}const Q=!ve.members.some(Ze=>o.lights[Ze]?.on);f(ve,Q),ae.show(ve,!0),setTimeout(()=>ae.show(ve,!1),1600)},onpointerdown:()=>{Ce=!1,Ue=setTimeout(()=>{Ce=!0,Ie({kind:"group",id:ve.id})},450)},onpointerup:()=>clearTimeout(Ue),onpointercancel:()=>clearTimeout(Ue),onpointerenter:()=>ae.show(ve,!0),onpointerleave:()=>{clearTimeout(Ue),r.sheet?.id!==ve.id&&ae.show(ve,!1)},oncontextmenu:Q=>Q.preventDefault()},Le,v("span.group-name",ve.name),Ne);return d.push(()=>{const Q=ve.members.filter(Ze=>o.lights[Ze]?.on).length;Oe.classList.toggle("on",Q>0),Ne.textContent=`${Q}/${ve.members.length}`}),Oe})),A.style.display=V.length?"":"none",Tn()},confirmPower:me,setKioskIcon(V){S.replaceChildren(Re(V?"minimize":"maximize",17))},choose(V,ae,ve,{onHover:Le=()=>{}}={}){const Ne=Se.getBoundingClientRect(),Ue=ae.x-Ne.left,Ce=ae.y-Ne.top,Oe=V.length,Q=Oe<=2?62:Oe<=4?74:88,Ze=()=>{_e.classList.add("hidden"),_e.replaceChildren(),Le(null)},it=V.slice(0,8).map((Ke,gt)=>{const It=Ke.kind==="ac"?t.acCfg.get(Ke.id):t.lightCfg.get(Ke.id),$t=-Math.PI/2+gt*2*Math.PI/Math.min(Oe,8),en=Ke.kind==="ac"?o.acs[Ke.id]?.on:o.lights[Ke.id]?.on,Bt=(It?.name||Ke.id).length>16?`${(It?.name||Ke.id).slice(0,15)}…`:It?.name||Ke.id;return v(`button.ring-item${en?".on":""}`,{style:{left:`${Ue+Math.cos($t)*Q}px`,top:`${Ce+Math.sin($t)*Q}px`},onclick:C=>{C.stopPropagation(),Ze(),ve(Ke)},onpointerenter:()=>Le(Ke),onpointerleave:()=>Le(null)},v("span.ring-icon",Re(Ke.kind==="ac"?It?.type==="thermostat"?"thermo":"ac":It?.type||"bulb",17)),v("span.ring-name",Bt))});_e.replaceChildren(v("div.ring-dot",{style:{left:`${Ue}px`,top:`${Ce}px`}}),...it),_e.classList.remove("hidden"),_e.onpointerdown=Ke=>{Ke.target===_e&&Ze()}},toast:oe,anchorMenu:j}}const fu=["sun","sofa","film","moon","door","bed","tv","sparkles"],pu=["north","south","east","west"],y2=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],uf=["id","name","room","type","pos","y","rot","length","capabilities","color"],df=["id","name","room","wall","pos","y","min","max"];class Op extends Error{}const Mt=n=>{throw new Op(n)},Zi=n=>typeof n=="number"&&Number.isFinite(n),Na=n=>Array.isArray(n)&&n.length===2&&n.every(Zi),Li=n=>Math.round(n*100)/100,Jo=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function M2(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(er.some(s=>i[s])){for(const s of er)delete i[s];i.linked=!0}return e}function S2(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Jo(s,er)]));for(const s of n[t]||[]){delete s.linked;for(const o of er)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function _a(n,e){(!n||typeof n!="object")&&Mt(`${e}: a furniture item must be an object`),Ca.includes(n.type)||Mt(`${e}: unknown furniture type "${n.type}". Use one of: ${Ca.join(", ")}`),Na(n.pos)||Mt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Jo(n,y2);t.pos=t.pos.map(Li),t.rot!=null&&(Zi(t.rot)||Mt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Zi(t[i])&&t[i]>.1&&t[i]<12)&&Mt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(Na(t.size)&&t.size.every(i=>i>.1&&i<15))&&Mt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&Mt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&Mt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function jo(n,[e,t],i){const s=_u(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&e>=o.rect[0]-.01&&e<=o.rect[0]+o.rect[2]+.01&&t>=o.rect[1]-.01&&t<=o.rect[1]+o.rect[3]+.01)}const mu=(n,e)=>e?.level??_u(n)[0].id,sc=(n,e,t)=>mu(n,e)===mu(n,t);function Ss(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&Mt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function hf(n,e){return Array.isArray(n)&&n.length===4&&n.every(Zi)&&n[2]>.3&&n[3]>.3||Mt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Li)}function b2(n,e){(!Array.isArray(e)||!e.length)&&Mt('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&Mt(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&Mt(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&Mt(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Zi(c.outdoorTemp)||Mt(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||Mt(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...Jo(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&Mt(`${d}: "id" must be a short word like "office"`),t.rooms.some(m=>m.id===c.id)&&Mt(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!Ho.includes(c.floor)&&Mt(`${d}: "floor" must be one of ${Ho.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:hf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),t.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&Mt(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const x of["rooms","furniture","openings"])for(const p of t[x])p.level??="ground"}let m=t.levels.find(x=>x.id===c.id);f&&m&&Mt(`${d}: a floor "${c.id}" already exists`),!f&&!m&&Mt(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(x=>x.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(m):t.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||Mt(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=t.rooms[Ss(t.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=hf(c.rect,d),[x,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(x||p)){const g=b=>jo({rooms:[f]},b);for(const b of t.furniture)sc(t,b,f)&&g(b.pos)&&(b.pos=[Li(b.pos[0]+x),Li(b.pos[1]+p)]);for(const b of[...t.lights,...t.acs])b.room===f.id&&(b.pos=[Li(b.pos[0]+x),Li(b.pos[1]+p)])}f.rect=m}c.floor!=null&&(Ho.includes(c.floor)||Mt(`${d}: "floor" must be one of ${Ho.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Ss(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(Qn)&&Mt(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const x=t.rooms[f];t.furniture.forEach((p,g)=>{g<i&&sc(t,p,x)&&jo({rooms:[x]},p.pos)&&o.add(g)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(f,1),l.push(`removed room ${x.name}`);break}case"furnish_room":{const f=t.rooms[Ss(t.rooms,c.room,"room")];Array.isArray(c.items)||Mt(`${d}: "items" must be a list of furniture`),t.furniture.forEach((m,x)=>{x<i&&Array.isArray(m.pos)&&sc(t,m,f)&&jo({rooms:[f]},m.pos)?.id===f.id&&o.add(x)}),c.items.forEach((m,x)=>a.push(_a(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${x+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,x)=>a.push(_a(m,`${d}, item ${x+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);t.furniture[f]=_a({...t.furniture[f],...c.set||{}},d),l.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||Mt(`${d}: "type" must be door, window or open`),(!Na(c.from)||!Na(c.to))&&Mt(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&Mt(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Li),to:c.to.map(Li)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(Zi(c.sill)&&(m.sill=c.sill),Zi(c.head)&&(m.head=c.head)),t.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&Mt(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?t.lights:t.acs,x=Jo(c,f?uf:df);(typeof x.id!="string"||!x.id)&&Mt(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===x.id)&&Mt(`${d}: id "${x.id}" is taken`),f&&!pc.includes(x.type)&&Mt(`${d}: "type" must be one of ${pc.join(", ")}`),!f&&!pu.includes(x.wall)&&Mt(`${d}: "wall" must be one of ${pu.join(", ")}`),m.push(x),l.push(`added ${f?"light":"AC"} ${x.name||x.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?t.lights:t.acs,x=Ss(m,c.id,f?"light":"AC"),p=Jo(c.set,(f?uf:df).filter(g=>g!=="id"));(er.some(g=>c.set?.[g])||c.set?.linked!=null)&&Mt(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[x],p),l.push(`changed ${m[x].name||m[x].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?t.lights:t.acs,x=Ss(m,c.id,f?"light":"AC");Qn(m[x])&&Mt(`${d}: "${m[x].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(x,1);for(const g of t.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...t.scenes[Ss(t.scenes,c.id,"scene")],...c.set||{}};f&&t.scenes.some(p=>p.id===c.id)&&Mt(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&Mt(`${d}: "id" is required`),m.icon!=null&&!fu.includes(m.icon)&&Mt(`${d}: "icon" must be one of ${fu.join(", ")}`);const x={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(x.lights))p!=="*"&&!t.lights.some(b=>b.id===p)&&Mt(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&Mt(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(x.acs))p!=="*"&&!t.acs.some(g=>g.id===p)&&Mt(`${d}: unknown AC "${p}"`);f?t.scenes.push(x):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=x,l.push(`${f?"added":"changed"} scene ${x.name}`);break}case"remove_scene":{const f=Ss(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:Mt(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,h)=>!o.has(h)).concat(a),t.openings=t.openings.filter((c,h)=>!r.has(h)),{plan:t,changes:l,warnings:Fp(t)}}function Fp(n){try{yu(structuredClone(n))}catch(t){Mt(t.message)}const e=[];n.furniture.forEach((t,i)=>{Ca.includes(t.type)||Mt(`Furniture #${i} has unknown type "${t.type}"`),jo(n,t.pos,mu(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&jo({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function w2(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&Mt('"plan" must be a floor plan object with a "rooms" list');const t=S2(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,o)=>_a(s,`Furniture #${o}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Qn(s)&&![...t.lights||[],...t.acs||[]].some(o=>o.id===s.id));return i.length&&Mt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Fp(t)}}const E2={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function oc(){return Ca.map(n=>{const[e,t]=Hy({type:n});return{type:n,footprint:[Li(e),Li(t)],about:E2[n]||n}})}const Bo={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},zo={warm:2700,neutral:4e3,cool:6500},aa=(n,e,t)=>Math.min(t,Math.max(e,n)),ff=n=>`${Math.round(n*100)}%`;class gu extends Error{}const kn=n=>{throw new gu(n)};function T2({store:n,config:e,raw:t,render:i,onAction:s}){const{state:o}=n,r=new Map(e.rooms.map(M=>[M.id,M.name]));function a(M){const I=M.capabilities;return I.length?[I.includes("brightness")&&"dims",I.includes("temp")&&"white temperature",I.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(M,I=o.lights[M.id]){if(!I.on)return"off";const U=["on"];return M.capabilities.includes("brightness")&&U.push(ff(I.brightness)),I.color&&M.capabilities.includes("color")?U.push(`colour ${I.color}`):M.capabilities.includes("temp")&&U.push(`${I.temp} K`),U.join(", ")}function u(M,I=o.acs[M.id]){const U=`room ${I.roomTemp.toFixed(1)}°C`;return I.on?`on, ${I.mode}, target ${I.target}°C, fan ${I.fan} (${U})`:`off (${U})`}const c=M=>({id:M.id,name:M.name,room:M.room,type:M.type,abilities:M.capabilities,real:Qn(M),...o.lights[M.id],brightness:Math.round(o.lights[M.id].brightness*100)}),h=M=>({id:M.id,name:M.name,room:M.room,real:Qn(M),min:M.min,max:M.max,modes:n.acFeatures(M.id).modes,fans:n.acFeatures(M.id).fans,on:o.acs[M.id].on,target:o.acs[M.id].target,mode:o.acs[M.id].mode,fan:o.acs[M.id].fan,roomTemp:o.acs[M.id].roomTemp});function d(){const M=e.lights.filter(z=>o.lights[z.id].on).length,I=e.acs.filter(z=>o.acs[z.id].on).length,U=e.scenes.find(z=>z.id===o.scene),G=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${M} on), ${e.acs.length} air conditioners (${I} running).${U?` Active scene: ${U.name}.`:""}`];for(const z of e.rooms){const oe=e.lights.filter(_e=>_e.room===z.id),ue=e.acs.filter(_e=>_e.room===z.id);if(!oe.length&&!ue.length){G.push("",`${z.name} [${z.id}] — no devices`);continue}G.push("",`${z.name} [${z.id}]`);for(const _e of oe)G.push(`  • ${_e.name} [${_e.id}] — light (${_e.type}; ${a(_e)}): ${l(_e)}`);for(const _e of ue)G.push(`  • ${_e.name} [${_e.id}] — air conditioner (${_e.min}–${_e.max}°C): ${u(_e)}`)}return e.scenes.length&&G.push("",`Scenes: ${e.scenes.map(z=>`${z.name} [${z.id}]`).join(", ")}`),G.join(`
`)}function f(){return{home:e.name,scene:o.scene,rooms:e.rooms.map(M=>({id:M.id,name:M.name,lights:e.lights.filter(I=>I.room===M.id).map(c),acs:e.acs.filter(I=>I.room===M.id).map(h)})),scenes:e.scenes.map(M=>({id:M.id,name:M.name}))}}const m=M=>String(M).toLowerCase().replace(/[\s_-]+/g," ").trim();function x(M,I,U){M==null&&kn(`Say which ${U} to change: ids, room ids, names, or "all".`);const G=Array.isArray(M)?M:[M];G.length||kn(`The list of ${U} is empty.`);const z=new Set;for(const oe of G){const ue=m(oe);if(ue==="all"||ue==="*"||ue==="everything"){for(const j of I)z.add(j);continue}const _e=I.find(j=>j.id===oe);if(_e){z.add(_e);continue}const Pe=e.rooms.find(j=>j.id===oe||m(j.name)===ue);if(Pe){const j=I.filter(Se=>Se.room===Pe.id);j.length||kn(`${Pe.name} has no ${U}.`);for(const Se of j)z.add(Se);continue}const Ve=I.filter(j=>m(j.name)===ue||m(`${r.get(j.room)} ${j.name}`)===ue);if(Ve.length===1){z.add(Ve[0]);continue}const Y=I.filter(j=>m(`${r.get(j.room)} ${j.name} ${j.id}`).includes(ue));if((Ve.length>1||Y.length>1)&&kn(`"${oe}" matches several ${U}: ${(Ve.length>1?Ve:Y).map(j=>`${j.name} [${j.id}]`).join(", ")}. Use an id.`),Y.length===1){z.add(Y[0]);continue}kn(`No ${U.replace(/s$/,"")} matches "${oe}". Known: ${I.map(j=>`${j.name} [${j.id}]`).join(", ")}.`)}return[...z]}function p(M){const I=m(M);if(Bo[I])return Bo[I];const U=String(M).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(U)?U.toLowerCase():(kn(`Colour "${M}" is not understood. Use #rrggbb or one of ${Object.keys(Bo).join(", ")}.`),null)}function g(M){const I=x(M.lights??M.targets??M.target,e.lights,"lights"),U=[],G=[];for(const z of I){const oe=z.capabilities,ue={};if(M.on!=null&&(ue.on=!!M.on),M.brightness!=null){const _e=Number(M.brightness);Number.isFinite(_e)||kn('"brightness" is a percentage, 1–100.'),oe.includes("brightness")?(ue.brightness=aa(_e>1||_e===0?_e/100:_e,.05,1),ue.on??=!0):U.push(`${z.name} cannot dim.`)}M.white!=null&&M.color_temperature==null&&(M.color_temperature=zo[m(M.white)]??kn('"white" is warm, neutral or cool.')),M.color_temperature!=null&&(oe.includes("temp")?(ue.temp=aa(Number(M.color_temperature),2200,6500),ue.color=null,ue.on??=!0):U.push(`${z.name} has no adjustable white.`)),M.color!=null&&(oe.includes("color")?(ue.color=p(M.color),ue.on??=!0):U.push(`${z.name} cannot change colour.`)),M.toggle&&(ue.on=!o.lights[z.id].on),Object.keys(ue).length&&(n.setLight(z.id,ue),G.push(z))}return!G.length&&!U.length&&kn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:G,notes:U}}function b(M){const I=x(M.acs??M.targets??M.target,e.acs,"air conditioners"),U=[],G=[];for(const z of I){const oe=n.acFeatures(z.id),ue={};if(M.temperature!=null){const _e=Math.round(Number(M.temperature));Number.isFinite(_e)||kn('"temperature" is in °C.'),(_e<z.min||_e>z.max)&&U.push(`${z.name} goes from ${z.min} to ${z.max}°C; set to ${aa(_e,z.min,z.max)}.`),ue.target=aa(_e,z.min,z.max)}M.mode!=null&&(oe.modes.includes(M.mode)||kn(`${z.name} modes: ${oe.modes.join(", ")}.`),ue.mode=M.mode),M.fan!=null&&(oe.fans.includes(M.fan)||kn(`${z.name} fan speeds: ${oe.fans.join(", ")}.`),ue.fan=M.fan),M.on!=null?ue.on=!!M.on:Object.keys(ue).length&&(ue.on=!0),Object.keys(ue).length&&(n.setAC(z.id,ue),G.push(z))}return G.length||kn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:G,notes:U}}function R(M){const I=m(M.scene??""),U=e.scenes.find(G=>G.id===M.scene||m(G.name)===I);return U||kn(`No scene "${M.scene}". Scenes: ${e.scenes.map(G=>`${G.name} [${G.id}]`).join(", ")||"none"}.`),n.applyScene(U.id),U}function y(M,I,U){return[...M.map(z=>U==="light"?`${r.get(z.room)} · ${z.name}: ${l(z)}`:`${r.get(z.room)} · ${z.name}: ${u(z)}`),...I].join(`
`)}function T(M,I){const U=M.map(oe=>oe.name),G=U.length>3?`${U.length} ${I==="light"?"lights":"ACs"}`:U.join(", ");if(I==="light"){const oe=M.filter(Ve=>o.lights[Ve.id].on).length,ue=oe===M.length?"On":oe===0?"Off":"Set",_e=o.lights[M[0].id],Pe=M.length===1&&_e.on&&M[0].capabilities.includes("brightness")?` · ${ff(_e.brightness)}`:"";return`${ue}: ${G}${Pe}`}const z=o.acs[M[0].id];return z.on?`${G} → ${z.target}° ${z.mode}`:`Off: ${G}`}const P={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},B={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:oc().map(M=>M.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},w=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:P,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(zo)},color:{type:"string",description:`#rrggbb or ${Object.keys(Bo).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(M){const{changed:I,notes:U}=g(M);return{text:y(I,U,"light")||U.join(`
`),summary:I.length?T(I,"light"):U[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...P,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Ef},fan:{type:"string",enum:Tf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(M){const{changed:I,notes:U}=b(M);return{text:y(I,U,"ac"),summary:T(I,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(M){const I=R(M),U=e.lights.filter(G=>o.lights[G.id].on);return{text:`Scene "${I.name}" is on. Lights on now: ${U.map(G=>`${G.name} (${l(G)})`).join(", ")||"none"}.`,summary:`Scene · ${I.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const M=M2(t),I=(M.furniture||[]).map((U,G)=>({index:G,...U}));return{text:`${pf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+oc().map(U=>`  ${U.type} — [${U.footprint.join(", ")}] — ${U.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...M,furniture:I},null,1)}`,data:{plan:{...M,furniture:I},catalogue:oc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Ho,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:B},item:B,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${pc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:pu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:fu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(M){const{plan:I,changes:U,warnings:G}=b2(t,M.operations);return{text:`Saved: ${U.join("; ")}. The 3D model on the user's screen is updating now.`+(G.length?`
Check: ${G.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:M.note||A2(U.join(", ")),savePlan:I}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(M){const I=typeof M.plan=="string"?JSON.parse(M.plan):M.plan;for(const z of I?.furniture||[])delete z.index;const{plan:U,warnings:G}=w2(t,I);return{text:"Saved. The 3D model on the user's screen is updating now."+(G.length?`
Check: ${G.join("; ")}.`:""),summary:M.note||"Replaced the floor plan",savePlan:U}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(M){M.room&&!e.rooms.some(z=>z.id===M.room)&&kn(`No room "${M.room}".`);const I=await i?.(M.room||null);I||kn("The 3D view cannot draw right now.");const[U,G]=I.split(",");return{image:{data:G,mimeType:U.slice(5).split(";")[0]},text:`The 3D model${M.room?` of ${r.get(M.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],_=(M,I)=>M.group==="read"||M.group==="control"&&I?.control!==!1||M.group==="edit"&&I?.edit!==!1;function S(M){return w.filter(I=>_(I,M)).map(({name:I,title:U,description:G,inputSchema:z,annotations:oe})=>({name:I,title:U,description:G,inputSchema:z,annotations:oe}))}async function k(M,I,U,G){const z=w.find(oe=>oe.name===M);if(!z)return F(`Unknown tool "${M}". Tools: ${S(U).map(oe=>oe.name).join(", ")}.`,`Unknown tool ${M}`);if(!_(z,U))return F(`The owner of this home has not allowed ${z.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${z.title}`);try{const oe=await z.run(I||{});z.group==="control"&&s?.({client:G,summary:oe.summary});const ue=[];oe.image&&ue.push({type:"image",...oe.image}),ue.push({type:"text",text:oe.text});const _e={content:ue,isError:!1,summary:oe.summary,quiet:oe.quiet||!1};return oe.data&&(_e.structuredContent=oe.data),oe.savePlan&&(_e.savePlan=oe.savePlan),oe.undo&&(_e.undo=!0),_e}catch(oe){return!(oe instanceof gu)&&!(oe instanceof Op)&&!(oe instanceof SyntaxError)&&console.error(oe),F(oe.message,`${z.title} failed: ${oe.message.length>80?`${oe.message.slice(0,78)}…`:oe.message}`)}}function F(M,I){return{content:[{type:"text",text:`Error: ${M}`}],isError:!0,summary:I}}function D(M,I,U,G){const[z,oe,ue,_e]=M,Pe=(Y,j)=>({text:`${Y}

${N(I)}`,summary:j,ok:!0}),Ve=(Y,j=400)=>({text:`Not done: ${Y}

The guide with every link: ${I}`,status:j,ok:!1,summary:`Link refused: ${Y}`});try{if(z==="state"||!z)return{text:`${d()}

${N(I)}`,summary:"Looked at the home",ok:!0};if(U?.control===!1)return Ve("the owner has not allowed controlling devices through this link.",403);let Y;if(z==="light"){const j={lights:[oe]};if(ue==="on"||ue==="off")j.on=ue==="on";else if(ue==="toggle")j.toggle=!0;else if(ue==="brightness")j.brightness=Number(_e);else if(zo[ue])j.color_temperature=zo[ue];else if(ue==="kelvin")j.color_temperature=Number(_e);else if(ue==="color")j.color=_e;else return Ve(`unknown light action "${ue}".`);return Y=g(j),s?.({client:G,summary:T(Y.changed,"light")}),Pe(`Done.
${y(Y.changed,Y.notes,"light")}`,T(Y.changed,"light"))}if(z==="ac"){const j={acs:[oe]};if(ue==="on"||ue==="off")j.on=ue==="on";else if(ue==="temp")j.temperature=Number(_e);else if(ue==="mode")j.mode=_e;else if(ue==="fan")j.fan=_e;else return Ve(`unknown AC action "${ue}".`);return Y=b(j),s?.({client:G,summary:T(Y.changed,"ac")}),Pe(`Done.
${y(Y.changed,Y.notes,"ac")}`,T(Y.changed,"ac"))}if(z==="scene"){const j=R({scene:oe});return s?.({client:G,summary:`Scene · ${j.name}`}),Pe(`Done. Scene "${j.name}" is on.`,`Scene · ${j.name}`)}if(z==="room"||z==="all"){const j=z==="room"?oe:"all",[Se,Qe]=z==="room"?[ue,_e]:[oe,ue];if(z==="all"&&Se==="off"){n.setAllLights(!1);for(const Fe of e.acs)n.setAC(Fe.id,{on:!1});return s?.({client:G,summary:"Everything off"}),Pe("Done. Every light and air conditioner is off.","Everything off")}if(Se==="lights"&&(Qe==="on"||Qe==="off")){Y=g({lights:[j],on:Qe==="on"});const Fe=`${Qe==="on"?"On":"Off"}: ${j==="all"?"all lights":`${r.get(j)||j} lights`}`;return s?.({client:G,summary:Fe}),Pe(`Done.
${y(Y.changed,Y.notes,"light")}`,Fe)}if(Se==="acs"&&(Qe==="on"||Qe==="off")){Y=b({acs:[j],on:Qe==="on"});const Fe=`${Qe==="on"?"On":"Off"}: ${j==="all"?"all ACs":`${r.get(j)||j} ACs`}`;return s?.({client:G,summary:Fe}),Pe(`Done.
${y(Y.changed,Y.notes,"ac")}`,Fe)}}return Ve(`"${M.join("/")}" is not an action link.`,404)}catch(Y){return Y instanceof gu||console.error(Y),Ve(Y.message)}}const N=M=>`The home now:
${d()}

All actions: ${M}`;function A(M){const I=[M?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",M?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${I.length?` and ${I.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(M?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function O(M,I){const U=I?.control!==!1,G=I?.edit!==!1,z=[];if(z.push(`# House Control — ${e.name}`,""),z.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),z.push("## Rules",""),z.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),z.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),z.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),z.push("- Air conditioners may be infrared: the state below is what was last sent to them."),U||z.push("- The owner made this link read-only for devices: you can look, but not switch anything."),z.push(""),z.push("## How to act",""),z.push("Use the first of these that you can:",""),z.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${M}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(I).map(oe=>oe.name).join(", ")}.`),z.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${M}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${M}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${M}/api/tools\`; OpenAPI: \`${M}/openapi.json\`.`),z.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${M}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),z.push(""),z.push("## The home right now","","```",d(),"```",""),z.push(`Fresh state at any time: ${M}/do/state`,""),U){z.push("## Action links",""),z.push("### Everything"),z.push(`- All lights on: ${M}/do/all/lights/on`),z.push(`- All lights off: ${M}/do/all/lights/off`),e.acs.length&&z.push(`- Every air conditioner off: ${M}/do/all/acs/off`),z.push(`- Everything off (lights and air conditioners): ${M}/do/all/off`);for(const oe of e.scenes)z.push(`- Scene "${oe.name}": ${M}/do/scene/${encodeURIComponent(oe.id)}`);for(const oe of e.rooms){const ue=e.lights.filter(Pe=>Pe.room===oe.id),_e=e.acs.filter(Pe=>Pe.room===oe.id);if(!(!ue.length&&!_e.length)){z.push("",`### ${oe.name}`),ue.length>1&&z.push(`- All ${oe.name} lights: on ${M}/do/room/${oe.id}/lights/on · off ${M}/do/room/${oe.id}/lights/off`);for(const Pe of ue){const Ve=`${M}/do/light/${encodeURIComponent(Pe.id)}`,Y=[`on ${Ve}/on`,`off ${Ve}/off`];if(Pe.capabilities.includes("brightness"))for(const j of[10,30,50,75,100])Y.push(`${j}% ${Ve}/brightness/${j}`);if(Pe.capabilities.includes("temp"))for(const j of Object.keys(zo))Y.push(`${j} white ${Ve}/${j}`);if(Pe.capabilities.includes("color"))for(const j of Object.keys(Bo))Y.push(`${j} ${Ve}/color/${j}`);z.push(`- ${Pe.name} [${l(Pe)}]: ${Y.join(" · ")}`)}for(const Pe of _e){const Ve=`${M}/do/ac/${encodeURIComponent(Pe.id)}`,Y=n.acFeatures(Pe.id),j=[];for(let Se=Math.max(Pe.min,17);Se<=Math.min(Pe.max,28);Se++)j.push(`${Se}° ${Ve}/temp/${Se}`);z.push(`- ${Pe.name} [${u(Pe)}]: on ${Ve}/on · off ${Ve}/off`),z.push(`  - temperature (switches it on): ${j.join(" · ")}`),z.push(`  - mode: ${Y.modes.map(Se=>`${Se} ${Ve}/mode/${Se}`).join(" · ")}`),z.push(`  - fan: ${Y.fans.map(Se=>`${Se} ${Ve}/fan/${Se}`).join(" · ")}`)}}}z.push("")}if(G){z.push("## Changing the home itself (the 3D model)",""),z.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),z.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${M}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),z.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),z.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),z.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const oe=e.rooms[0]?.id||"living";z.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${oe}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),z.push(pf,"")}return z.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),z.join(`
`)}return{async handle(M){const{op:I,permissions:U,base:G,client:z}=M;switch(I){case"tools":return{tools:S(U)};case"call":return k(M.tool,M.arguments,U,z);case"guide":return{text:O(G,U)};case"instructions":return{text:A(U)};case"link":return D(M.path||[],G,U,z);default:return{error:`Unknown request ${I}`}}}}}const A2=n=>n.charAt(0).toUpperCase()+n.slice(1),pf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,C2=720,mf=360,gf=480,R2=600;function P2(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(gf,Math.max(mf,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=C2&&n>e*.8){const s=Math.min(gf,Math.max(mf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=R2&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const L2=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function D2(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const o=e.lights.filter(a=>a.room===s).map(a=>a.id),r=t.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const I2=900;let rc=0,vf=0;function U2(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function _f(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function xf(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const ac=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function N2(){const n=U2();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(_f(n)){xf(n,e),rc=i+I2,ac(t);return}if(i<rc){ac(t);return}e!=="pointermove"&&i-vf>1e3&&(vf=i,xf(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<rc||_f(n))&&ac(t)},{capture:!0,passive:!1})}}Pa();const lc=[62,50],uo=document.getElementById("app");Zn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Zn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function cc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function O2(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function F2(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Qo(n,e){console.error(e),uo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(e?.message||e)))),String(e?.message||e)}async function k2(){let n,e;try{e=await xu(),n=yu(structuredClone(e))}catch(D){Qo("Could not open this home",D);return}const t=C0(n);i0(n);const i=[...n.lights,...n.acs].some(Qn);if(!t.restored&&!i){const D=n.scenes.find(N=>N.id==="cozy")||n.scenes[1]||n.scenes[0];D&&t.applyScene(D.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=x2(uo,n,t,{onFocus:D=>s?.focus(D),onMenu:(D,N)=>{if(N!=="escape"){if(N!=="agent")if(N==="scan")O2("scan",o.room!=="all"?o.room:null);else if(N==="kiosk"){const{on:A,ok:O}=qb();o.setKioskIcon(A),o.toast(O?A?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else N==="layout"?o.openSheet({kind:"display"}):F2()}}});try{let D=function(A){if(A.kind==="ac"||A.kind==="group"){o.openSheet({kind:A.kind,id:A.id});return}const O=t.lightCfg.get(A.id);if(O.dumb||O.plate&&!Qn(O)){N(A);return}o.openSheet({kind:"light",id:A.id})},N=function(A){if(A)if(A.kind==="light"){const O=t.lightCfg.get(A.id);if(!n.explainSwitches&&(O.dumb||O.plate&&!Qn(O))){const M=O.dumb&&O.poweredBy?t.lightCfg.get(O.poweredBy):null,I=M?M.id:A.id;o.confirmPower(t.lightCfg.get(I),!t.state.lights[I]?.on,()=>{t.toggleLight(I);for(const U of n.lights)U.poweredBy===I&&s.highlight(U.id,2)});return}if(O.dumb){const M=O.poweredBy&&t.lightCfg.get(O.poweredBy);M&&s.highlight(M.id),o.toast(M?`${O.name} is powered by ${M.name}${Qn(M)?"":" (a plain switch)"}`:`${O.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(O.plate&&!Qn(O)){s.highlight(O.id,2);const M=n.lights.filter(I=>I.poweredBy===O.id).map(I=>I.name);o.toast(`${O.name} is a plain switch${M.length?` for ${M.join(", ")}`:""}`);for(const I of n.lights)I.poweredBy===O.id&&s.highlight(I.id,2);return}o.confirmPower(O,!t.state.lights[A.id].on,()=>{t.toggleLight(A.id);for(const M of n.lights)M.poweredBy===A.id&&s.highlight(M.id,2)})}else A.kind==="ac"?o.openSheet(A):A.kind==="room"&&o.selectRoom(A.id)};s=bp(o.canvas,n,t,{level:B2(n),onLevel(A){o.levelShown(A);try{localStorage.setItem(kp(n),A)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:A=>{if(es.low||es.source==="pinned"||Sp())return;const O=lu(au.low);s?.setGraphics({...O}),Pa(),o.toast(`Switched to Low power for smooth motion on this device (${A} fps). Display settings change it back.`)},onPick:A=>N(A),onAmbiguous:(A,O,M)=>o.choose(A,O,I=>M==="hold"?D(I):N(I),{onHover:I=>{I?.kind==="light"&&s.highlight(I.id,1.2)}}),onHold:A=>D(A)})}catch(D){Qo("3D view failed to start",D);return}o.attach(s),Yb(),d0(n,(D,N)=>s.setPresence(D,N));let r=new Map;Yy(n,{sources(D){o.setTimerSources(D);const N=new Map;for(const[A,O]of D)N.set(O.entity,[...N.get(O.entity)||[],A]);r=new Map;for(const A of N.values()){const O=A.filter(M=>!n.lights.find(I=>I.id===M)?.plate);for(const M of O.length?O:A)r.set(M,!0)}},tick(D){o.setTimers(D),s.setTimers(new Map([...D].filter(([N])=>r.has(N))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[D,N]=a.split(",").map(Number);s.setSun({azimuth:D,elevation:N})}else u0(D=>s.setSun(D));const l=l0(n).map((D,N)=>({...D,color:Ra[N%Ra.length]}));l.length&&(s.setGroups(l),o.setGroups(l,{toggle:(D,N)=>c0(D.id,N).catch(A=>o.toast(`${D.name}: ${A.message||A}`)),show:(D,N)=>s.showGroup(D.id,N)}));const u=document.documentElement,[c,h,d,f]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let m=window.__HOUSE_BOOT__?.fold||(f?{x:c,y:h,width:d,height:f}:null),x=null,p=innerWidth>=600;function g(){if(!Zn)return;const D=P2(innerWidth,innerHeight,m,xp()),N=innerWidth>=600;if(x&&N&&!p&&s.intro(),p=N,L2(x,D))return;const A=x&&x.kind!==D.kind;x=D,u.classList.toggle("split",D.kind==="split"),u.classList.toggle("table",D.kind==="table");for(const[O,M]of[["--split-start",D.start],["--split-end",D.end]])M==null?u.style.removeProperty(O):u.style.setProperty(O,`${Math.round(M)}px`);A&&(o.relayout(),B())}li.setFold=D=>{m=D||null,g()},window.addEventListener("house3d:layout",g),window.addEventListener("resize",g),g();const b=n.levels.length>1?44:0,R=n.hideRoomList===!0;u.classList.toggle("no-list",R);const y=n.scenesDock;u.dataset.dock=y;let T=0;function P(){let D=0;try{const N=window.frameElement;if(N){const A=window.parent.visualViewport?.height||window.parent.innerHeight;D=Math.max(0,Math.min(innerHeight*.5,Math.round(N.getBoundingClientRect().bottom-A)))}}catch{}D!==T&&(T=D,document.documentElement.style.setProperty("--frame-cut",`${D}px`),B())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(P)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(P)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(P),{capture:!0,passive:!0})}catch{}function B(){const D=Zn?50+cc():lc[0],N=innerWidth<600;R&&N?s.setInsets(cc()+104,b+86+T):R&&y==="top"?s.setInsets(D+84,b):R&&y==="bottomRight"?s.setInsets(D,b+90):R?s.setInsets(D,b,y==="rail"?84:112):Zn?s.setInsets(50+cc(),(x?.kind==="stack"?36:0)+b):s.setInsets(lc[0],lc[1]+b)}B(),P(),setTimeout(P,800),new ResizeObserver(()=>{P(),Zn?B():s.resize()}).observe(o.canvas);const w=()=>{s.setRunning(!0),s.intro()},_=()=>{s.setRunning(!1)};if(li.shown=w,li.hidden=()=>{_(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},li.setNotch=D=>o.setNotch(D),Zn){let D=null;window.addEventListener("pointerdown",N=>{const A=x?.kind==="split"?x.end:0;D=N.clientX>=A&&N.clientX-A<28?{x:N.clientX,y:N.clientY}:null},!0),window.addEventListener("pointerup",N=>{const A=D&&N.clientX-D.x>56&&Math.abs(N.clientY-D.y)<80;D=null,A&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{D=null},!0)}li.applyRemote=D=>t.applyRemote(D),t.onSettled=o0,r0(D=>t.applyRemote(D)),li.adopt=D=>t.adopt(D),li.share=()=>t.share(),li.widget=D=>{t.source="Widget";try{for(const N of[].concat(D))D2(t,n,N)}finally{t.source=null}},li.openDevice=D=>{t.acCfg.has(D)?o.openSheet({kind:"ac",id:D}):t.lightCfg.has(D)?o.openSheet({kind:"light",id:D}):n.rooms.some(N=>N.id===D)&&(o.closeSheet(),o.selectRoom(D))};const S=T2({store:t,config:n,raw:e,render:D=>z2(n,t,D),onAction:({client:D,summary:N})=>{N&&o.toast(N,D||"AI")}});li.agent=async D=>{t.source=D.client||"AI";try{return JSON.stringify(await S.handle(D))}finally{t.source=null}},li.agentLive=D=>o.setAgentLive(!!D),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,li.openAtLogin=D=>{},t.onDeviceError=(D,N)=>{const A=t.lightCfg.get(D)?.name||t.acCfg.get(D)?.name||D;o.toast(`${A}: ${N}`)};const k=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?_():k());for(const D of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(D,k,{passive:!0});const F=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(F)?o.openSheet({kind:"ac",id:F}):t.lightCfg.has(F)&&o.openSheet({kind:"light",id:F}),w(),t.summary(),window.__house={store:t,world:s,panel:o,config:n}}const kp=n=>`house.level:${n.name}`;function B2(n){try{return localStorage.getItem(kp(n))}catch{return null}}async function z2(n,e,t){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=bp(i,n,e,{onHover(){},onPick(){}}),o.setInsets(0,0),t&&o.focus({kind:"room",id:t}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}N2();const la=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";la==="editor"?(document.documentElement.classList.add("mode-editor"),vr(()=>import("./editor-B2seaobC.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(uo)).catch(n=>Qo("Editor failed to start",n))):la==="scan"?(document.documentElement.classList.add("mode-scan"),vr(()=>import("./scan-Cu9IWLxh.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(uo)).catch(n=>Qo("Scan page failed to start",n))):la==="agent"?vr(()=>import("./console-D5kSOcfP.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(uo)).catch(n=>Qo("AI Access failed to start",n)):la==="island"?(document.documentElement.classList.add("mode-island"),vr(()=>import("./island-B1jkLbnN.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(uo)).catch(n=>console.error(n))):k2();export{C0 as A,va as B,et as C,Ca as F,G2 as L,$n as M,es as Q,fd as R,V2 as S,p0 as W,w0 as a,$2 as b,wf as c,xu as d,_u as e,Zn as f,un as g,v as h,Re as i,Qn as j,bp as k,S0 as l,Hy as m,yu as n,g0 as o,Xn as p,li as q,v0 as r,M0 as s,X2 as t,q2 as u,AM as v,CM as w,Ho as x,pc as y,W2 as z};

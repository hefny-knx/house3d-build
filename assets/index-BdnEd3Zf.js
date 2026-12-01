const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-B1DR1Jfj.js","./editor-j_BiE2LQ.css","./scan-SsHVoRxs.js","./scan-DrPONqNR.css","./console-C37F59UT.js","./console-keppEKOa.css","./island-liefo8Y1.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const zf="modulepreload",Hf=function(n,e){return new URL(n,e).href},_h={},jr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");s=o(t.map(l=>{if(l=Hf(l,i),l in _h)return;_h[l]=!0;const d=l.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===l&&(!d||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const _=document.createElement("link");if(_.rel=d?"stylesheet":zf,d||(_.as="script"),_.crossOrigin="",_.href=l,h&&_.setAttribute("nonce",h),document.head.appendChild(_),d)return new Promise((v,p)=>{_.addEventListener("load",v),_.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Dc="homeassistant";function On(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Go=(n,e,t)=>Math.min(t,Math.max(e,n)),Gf=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(Go(i,0,255)).toString(16).padStart(2,"0")).join(""),Vf=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},ua=n=>!n||n.state==="unavailable"||n.state==="unknown";function Ed(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(r=>n.includes(r));s&&(e[t]=s)}return e}const Wf=["auto","low","medium","high","turbo"],$f={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Td(n=[]){const e={};for(const[t,i]of Object.entries($f)){const s=n.find(r=>i.includes(String(r).toLowerCase()));s&&(e[t]=s)}return e}function Xf(n){if(ua(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Go(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=Go(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=Go(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Gf(...e.rgb_color)),t}function qf(n){if(ua(n))return null;const e=n.attributes||{},t=Ed(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,l])=>l===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const r=Td(e.fan_modes),o=Object.entries(r).find(([,l])=>l===e.fan_mode)?.[0];o&&(i.fan=o);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const c=e.preset_modes||[];c.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),c.includes("eco")&&(i.eco=e.preset_mode==="eco");const h={modes:["cool","heat","dry","fan","auto"].filter(l=>t[l]),fans:Wf.filter(l=>r[l]),swing:a.includes("off")&&a.length>1,sleep:c.includes("sleep"),eco:c.includes("eco")};return{ac:i,features:h}}function Yf(n){if(ua(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const vh="script.light_soft_fade",Kf=.6;function Zf([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,r=i-s,[o,a,c]=[n/255,e/255,t/255];let h=0;return r>0&&(h=i===o?(60*(a-c)/r+360)%360:i===a?60*(c-o)/r+120:60*(o-a)/r+240),[Math.round(h*10)/10,Math.round((i>0?r/i:0)*1e3)/10]}function Jf(n,e,t,i){const s=e?.attributes||{},r={};if(t)r.hs=Zf(t);else if(Number.isFinite(n.temp))r.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)r.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))r.hs=s.hs_color;else return null;const o=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return r.brightness=Math.max(1,Math.min(255,Math.round(o*255))),r}function jf(n,e,t,i,s=null){const r=n.split(".")[0],o={entity_id:n},a=(u,f={},_=r)=>[_,u,{...o,...f}];if(r==="switch"||r==="fan"||r==="input_boolean"||r==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(r==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(r==="light"){if(e.on===!1)return[a("turn_off")];const u={};Number.isFinite(e.brightness)&&(u.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(u.color_temp_kelvin=Math.round(e.temp));const f=Vf(e.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&e.on!==!0)return[];const _=Object.keys(u).length&&s?.[vh]?Jf(e,i,f,t):null;return _?[["script","turn_on",{entity_id:vh,variables:{lights:n,to:_,seconds:Kf}}]]:[a("turn_on",u)]}if(r!=="climate")return[];const c=i?.attributes||{},h=Ed(c.hvac_modes),l=Td(c.fan_modes),d=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const u=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",_=e.mode||(u?f:t?.mode)||f,v=h[_]||Object.values(h)[0];v&&d.push(a("set_hvac_mode",{hvac_mode:v}))}Number.isFinite(e.target)&&d.push(a("set_temperature",{temperature:e.target})),e.fan&&l[e.fan]&&d.push(a("set_fan_mode",{fan_mode:l[e.fan]})),e.swing&&d.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof e[u]=="boolean"&&d.push(a("set_preset_mode",{preset_mode:e[u]?u:"none"}));return d}const Lr=new Map;function Qf(n){Lr.clear();const e=t=>t?.service===Dc&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Lr.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Lr.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function ep({id:n,patch:e,state:t}){const i=Lr.get(n),s=On();if(!i?.entity||!s)return;const r=jf(i.entity,e,t,s.states[i.entity],s.states);for(const[o,a,c]of r){const{entity_id:h,...l}=c;await s.callService(o,a,l,{entity_id:h})}}const Ad=new Set,tp=n=>{Ad.add(n)};function np(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const o=On();if(!o)return;const a={lights:{},acs:{},features:{}};let c=!1;for(const[h,l]of Lr){const d=l.entity?o.states[l.entity]:null,u=l.sensor?o.states[l.sensor]:null,f=t.get(h);if(Ad.delete(h)||i||!f||f.s!==d||f.t!==u)if(t.set(h,{s:d,t:u}),l.kind==="light"){const p=Xf(d);p&&(a.lights[h]=p,c=!0)}else{const p=d?qf(d):null,m=p?{...p.ac}:{},y=Yf(u);y!=null&&(m.roomTemp=y),Object.keys(m).length&&(a.acs[h]=m,c=!0),p&&(a.features[h]=p.features)}}i=!1,c&&n(a)};s();const r=setInterval(s,e);return()=>clearInterval(r)}function ip(){const n=On();if(!n)return[];const e=i=>{const s=n.entities?.[i],r=s?.area_id||n.devices?.[s?.device_id]?.area_id;return r?n.areas?.[r]?.name||r:null},t=[];for(const[i,s]of Object.entries(n.states)){const r=n.entities?.[i];if(r?.hidden||r?.entity_category)continue;const o=i.split(".")[0],a=s.attributes||{},c={service:Dc,id:i,name:a.friendly_name||i,room:e(i),online:!ua(s)};if(o==="light"){const h=a.supported_color_modes||[],l=[];h.some(d=>d!=="onoff")&&l.push("brightness"),h.includes("color_temp")&&l.push("temp"),h.some(d=>["hs","xy","rgb","rgbw","rgbww"].includes(d))&&l.push("color"),t.push({...c,kind:"light",capabilities:l,detail:`light · ${h.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(o))t.push({...c,kind:"light",capabilities:[],detail:`${o} · ${a.device_class||"on/off"}`});else if(o==="cover"){const h=a.supported_features&4?["brightness"]:[];t.push({...c,kind:"light",capabilities:h,detail:`cover · ${a.device_class||"cover"}${h.length?" · position":""}`})}else o==="media_player"?t.push({...c,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):o==="climate"?t.push({...c,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):o==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...c,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Rl="house3d-data";async function sp(){const n=On();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Rl}))?.house3d_plan||null}catch{return null}}async function rp(n){const e=On();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:Rl}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:Rl,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function op(n){const e=On();if(!e)return[];const t=new Map;for(const r of n.lights)r.link?.service===Dc&&r.link.id&&t.set(r.link.id,[...t.get(r.link.id)||[],r.id]);const i=(r,o=new Set)=>{if(o.has(r))return[];o.add(r);const a=e.states[r]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(c=>i(c,o)):[r]},s=[];for(const[r,o]of Object.entries(e.states)){if(!Array.isArray(o.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(r.split(".")[0]))continue;const a=[...new Set(i(r).flatMap(c=>t.get(c)||[]))];a.length>=2&&s.push({id:r,name:o.attributes.friendly_name||r,members:a})}return s.sort((r,o)=>r.members.length-o.members.length||r.name.localeCompare(o.name))}async function ap(n,e){const t=On();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function lp(n,{interval:e=5e3}={}){let t=null;const i=()=>{const r=On()?.states?.["sun.sun"];!r||r===t||(t=r,n({azimuth:Number(r.attributes.azimuth),elevation:Number(r.attributes.elevation),state:r.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const on=n=>On()?.states?.[n]||null;function xh(n){const e=On();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function Qr(n,e,t={}){const i=On();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function Yi(n,e,t={},i=null){const s=On();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function cp(n,e,{interval:t=500}={}){const i=n.lights.filter(c=>c.type==="presence"&&(c.presence||c.inBed));if(!i.length)return()=>{};const s=new Map,r=c=>c?.state==="on",o=()=>{const c=On()?.states;if(c)for(const h of i){const l=c[h.distance];let d=l?Number(l.state):NaN;const u=l?.attributes?.unit_of_measurement;u==="cm"?d/=100:u==="mm"?d/=1e3:u==="ft"&&(d*=.3048);const f={present:r(c[h.presence]),moving:r(c[h.moving]),distance:Number.isFinite(d)?Math.round(d*20)/20:null,inBed:r(c[h.inBed])},_=JSON.stringify(f);s.get(h.id)!==_&&(s.set(h.id,_),e(h.id,f))}};o();const a=setInterval(o,t);return()=>clearInterval(a)}const Pl=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],hp=["switch","outlet"],up=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],pb=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],dp=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],fp=["curtain","shutter"],pp=n=>up.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),mp=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Mh=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],gp={switch:1.2,outlet:.3},eo={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},_p={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},vp={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},yh={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function xp([n,e],t=[],i=null){let s=null;for(const r of t){if(!(r.type in eo)||!Array.isArray(r.pos)||i&&r.level&&r.level!==i)continue;const o=(r.width??vp[r.type])+.04,a=_p[r.type]+.04,c=(r.rot||0)*Math.PI/180,h=n-r.pos[0],l=e-r.pos[1],d=h*Math.cos(c)-l*Math.sin(c),u=h*Math.sin(c)+l*Math.cos(c);if(Math.abs(d)>o/2||Math.abs(u)>a/2)continue;const f=typeof eo[r.type]=="function"?eo[r.type](r):eo[r.type];(!s||f>s.top)&&(s={type:r.type,top:f})}return s}function Sh([n,e],t,i=[]){const s=(c,h)=>t.some(l=>c>l.x&&c<l.x+l.w&&h>l.z&&h<l.z+l.d),r=(c,h)=>i.some(l=>(l.type==="open"||l.type==="door")&&c>=Math.min(l.from[0],l.to[0])-.01&&c<=Math.max(l.from[0],l.to[0])+.01&&h>=Math.min(l.from[1],l.to[1])-.01&&h<=Math.max(l.from[1],l.to[1])+.01);let o=null;const a=.05;for(const c of t){const h=[[c.x,c.x+c.w,c.z,"x",[0,-1],0],[c.x,c.x+c.w,c.z+c.d,"x",[0,1],180],[c.z,c.z+c.d,c.x,"z",[-1,0],90],[c.z,c.z+c.d,c.x+c.w,"z",[1,0],-90]];for(const[l,d,u,f,[_,v],p]of h)for(let m=l+.1;m<=d-.1+1e-6;m+=a){const[y,L]=f==="x"?[m,u]:[u,m];if(s(y+_*.06,L+v*.06)||r(y,L))continue;const w=Math.hypot(n-y,e-L);(!o||w<o.d)&&(o={d:w,pos:[Math.round(y*1e3)/1e3,Math.round(L*1e3)/1e3],rot:p})}}return o}const bh=["north","south","east","west"];class Ll extends Error{}const Dl=Pl,kr=["tuya","link","sensor"];function Mp(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Ti=n=>!!Mp(n),mb={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Cr=["oak","walnut","tile","stone","paving","grass"],jo=.3;function Ic(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function Cd(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await sp();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new Ll(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new Ll(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function gb(){return Uc(await Cd())}function fn(n,e){if(!n)throw new Ll(e)}const to=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Uc(n){fn(n&&typeof n=="object","Plan must be a JSON object"),fn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(g,x)=>{fn(typeof g=="string"&&g,`${x} is missing an "id"`),fn(!e.has(g),`Duplicate id "${g}"`),e.add(g)},i=n.wallHeight??2.6,s=new Set;let r=0;const o=Ic(n).map(g=>{fn(!s.has(g.id),`Duplicate floor id "${g.id}"`),s.add(g.id);const x=Number.isFinite(g.wallHeight)&&g.wallHeight>0?g.wallHeight:i,A={id:g.id,name:g.name||g.id,wallHeight:x,elevation:r};return r+=x+jo,A}),a=o[0].id,c=(g,x)=>g.level==null?a:(fn(s.has(g.level),`${x} is on unknown floor "${g.level}"`),g.level),h=[],l=n.rooms.map(g=>{t(g.id,"A room"),fn(Array.isArray(g.rect)&&g.rect.length===4&&g.rect.every(Number.isFinite),`Room "${g.id}" needs "rect": [x, z, width, depth]`);const[x,A,D,k]=g.rect;return fn(D>0&&k>0,`Room "${g.id}" has an empty rect`),{id:g.id,partOf:g.partOf||null,name:g.name||g.id,x,z:A,w:D,d:k,floor:g.floor||"oak",level:c(g,`Room "${g.id}"`),hidden:g.hidden===!0,active:g.active!==!1,showHuman:g.showHuman!==!1,outdoor:g.outdoor===!0}}),d=new Map(l.filter(g=>!g.partOf).map(g=>[g.id,g]));for(const g of l){const x=g.partOf?d.get(g.partOf):g;fn(x,`Room "${g.id}" is part of unknown room "${g.partOf}"`),h.push({id:x.id,part:g.id,name:x.name,x:g.x,z:g.z,w:g.w,d:g.d,floor:g.partOf?x.floor:g.floor,level:x.level,active:x.active,outdoor:x.outdoor})}const u=[...d.values()].map(g=>{const x=h.filter(P=>P.id===g.id),A=Math.min(...x.map(P=>P.x)),D=Math.min(...x.map(P=>P.z)),k=Math.max(...x.map(P=>P.x+P.w)),F=Math.max(...x.map(P=>P.z+P.d));return{id:g.id,name:g.name,x:A,z:D,w:k-A,d:F-D,floor:g.floor,level:g.level,hidden:g.hidden,active:g.active,showHuman:g.showHuman}}),f=new Set(u.map(g=>g.id)),_=new Map(l.map(g=>[g.id,g.partOf||g.id])),v=new Map(u.map(g=>[g.id,g.level])),p=(n.openings||[]).map((g,x)=>(fn(to(g.from)&&to(g.to),`Opening #${x+1} needs "from" and "to" points`),fn(g.from[0]===g.to[0]||g.from[1]===g.to[1],`Opening #${x+1} must be axis-aligned`),{type:g.type||"door",from:g.from,to:g.to,sill:g.sill??.85,head:g.head??2.1,level:c(g,`Opening #${x+1}`)})),m=(n.lights||[]).map(g=>{const x={...g,room:_.get(g.room)??g.room};return t(x.id,"A light"),fn(f.has(x.room),`Light "${x.id}" refers to unknown room "${x.room}"`),fn(Pl.includes(x.type),`Light "${x.id}" has unknown type "${x.type}" (use ${Pl.join(", ")})`),fn(to(x.pos),`Light "${x.id}" needs "pos": [x, z]`),{...x,name:x.name||x.id,rot:x.rot||0,capabilities:x.capabilities||[],level:v.get(x.room),...L(x)}}),y=new Set(m.map(g=>g.id));for(const g of m)fn(!g.poweredBy||y.has(g.poweredBy),`"${g.id}" is powered by unknown "${g.poweredBy}"`),fn(g.poweredBy!==g.id,`"${g.id}" cannot power itself`);function L(g){const x=hp.includes(g.type),A=!!(g.link?.id||g.tuya?.deviceId),D=fp.includes(g.type),k={plate:x,dumb:!x&&!D&&!A&&(!!g.poweredBy||Mh.includes(g.type)),device:Mh.includes(g.type),poweredBy:g.poweredBy||null};if(x){k.capabilities=[];const F=Sh(g.pos,h.filter(P=>P.id===g.room),p);F&&F.d<.6&&(k.pos=F.pos,k.rot=F.rot),k.y=g.y??gp[g.type]}if(dp.includes(g.type)){const F=Sh(g.pos,h.filter(P=>P.id===g.room),p);F&&F.d<.6&&(k.pos=F.pos,k.rot=F.rot)}if((k.dumb||k.device)&&!D&&(k.capabilities=[]),D&&(k.cover=!0),g.type==="tv"&&(k.color=g.color||"#7fb0ff"),g.type==="washer"&&(k.color=g.color||"#9cc8ff"),g.type==="dryer"&&(k.color=g.color||"#ffb27a"),g.type==="bike"&&(k.color=g.color||"#5dff9a"),(g.type==="car"||g.type==="evCharger")&&(k.color=g.color||"#4dff9a"),yh[g.type]&&g.ySnap!==!1){const F=xp(g.pos,n.furniture||[],g.level);F&&(k.surface=F,k.y=Math.round((F.top+yh[g.type](g))*1e3)/1e3)}return k}const w=(n.acs||[]).map(g=>{const x={...g,room:_.get(g.room)??g.room};t(x.id,"An AC"),fn(f.has(x.room),`AC "${x.id}" refers to unknown room "${x.room}"`),fn(to(x.pos),`AC "${x.id}" needs "pos": [x, z]`),fn(bh.includes(x.wall),`AC "${x.id}" needs "wall": one of ${bh.join(", ")}`);const A=["thermostat","cassette","ducted","floor"].includes(x.type)?x.type:"ac",D=n.wallHeight??2.6,k={thermostat:1.5,cassette:D,ducted:D,floor:0,ac:2.2}[A];return{...x,name:x.name||x.id,type:A,y:x.y??k,min:x.min??16,max:x.max??30,level:v.get(x.room)}}),T=(n.scenes||[]).map(g=>(fn(typeof g.id=="string"&&g.id,'A scene is missing an "id"'),{id:g.id,name:g.name||g.id,icon:g.icon||"sun",lights:g.lights||{},acs:g.acs||{},toggle:g.toggle===!0})),C=(n.furniture||[]).map((g,x)=>{const A=c(g,`Furniture #${x+1}`),D=o.find(k=>k.id===A).wallHeight;return g.type==="stairs"&&g.height==null?{...g,level:A,height:D+jo}:{...g,level:A}}),I=g=>({minX:Math.min(...g.map(x=>x.x)),minZ:Math.min(...g.map(x=>x.z)),maxX:Math.max(...g.map(x=>x.x+x.w)),maxZ:Math.max(...g.map(x=>x.z+x.d))}),M=I(u);for(const g of o){const x=u.filter(A=>A.level===g.id);g.bounds=x.length?I(x):M}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,north:Number.isFinite(n.north)?n.north:0,levels:o,rooms:u,roomParts:h,openings:p,furniture:C,lights:m,acs:w,scenes:T,bounds:M}}const _b=!1,wh=new URLSearchParams(location.search),yp=wh.get("platform")||(wh.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),ti=yp==="ios",Rd=()=>!!On();function vb(){}function xb(){}const si=window.house=window.house||{};async function Sp(n,e={}){if(n==="command")return ep(e);if(n==="services.info")return{homeassistant:{connected:Rd(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:ip(),errors:{}};if(n==="savePlan")return await rp(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Eh="house-control:state:v1",Pd=["cool","heat","dry","fan","auto"],Ld=["auto","low","medium","high","turbo"],bp=["swing","l1","l2","l3","l4","l5","off"],Aa=(n,e,t)=>Math.min(t,Math.max(e,n));function wp(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Dd=n=>!n.plate&&!n.dumb&&!n.device,Ca=n=>Dd(n)&&!n.critical;function Ep(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function Tp(n){const e=new Set,t=new Map(n.lights.map(P=>[P.id,P])),i=new Map(n.acs.map(P=>[P.id,P])),s={lights:{},acs:{},scene:null};for(const P of n.lights)s.lights[P.id]=wp(P);for(const P of n.acs)s.acs[P.id]=Ep(P,n.outdoorTemp);const r={};let o=!1;try{const P=JSON.parse(localStorage.getItem(Eh)||"null");if(P&&P.home===n.name){for(const[z,b]of Object.entries(P.lights||{}))s.lights[z]&&Object.assign(s.lights[z],b);for(const[z,b]of Object.entries(P.acs||{}))s.acs[z]&&Object.assign(s.acs[z],b);for(const[z,b]of Object.entries(P.features||{}))s.acs[z]&&(r[z]=b);s.scene=P.scene||null,o=!0}}catch{}for(const P of n.lights)pp(P)&&Object.assign(s.lights[P.id],mp(P));let a=0;function c(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Eh,JSON.stringify({home:n.name,...s,features:r}))}catch{}},200)}const h=n.lights.filter(P=>P.dumb&&P.poweredBy);function l(){for(const P of h)s.lights[P.id].on=!!s.lights[P.poweredBy]?.on}function d(P){l();for(const z of e)z(P);P.type!=="tick"&&(c(),k(),P.adopted||(s.lights,s.acs,s.scene,P.source??F.source,void 0))}const u={light:300,ac:900},f=new Map,_={light:2500,ac:6e3},v=new Map,p=P=>typeof P=="string"&&/^#[0-9a-f]{6}$/i.test(P)?[1,3,5].map(z=>parseInt(P.slice(z,z+2),16)):null,m=(P,z,b)=>{if(P===z)return!0;if(typeof P=="number"&&typeof z=="number")return Math.abs(P-z)<(b==="temp"?60:b==="target"?.5:.015);const U=p(P),N=p(z);return!!(U&&N&&U.every((W,B)=>Math.abs(W-N[B])<=8))};function y(P,z){const b=v.get(P)||{want:{},timer:0};Object.assign(b.want,z),clearTimeout(b.timer),b.timer=0,v.set(P,b)}function L(P,z){const b=v.get(z);b&&(clearTimeout(b.timer),b.timer=setTimeout(()=>{v.get(z)===b&&v.delete(z),F.onSettled?.(z)},_[P]))}function w(P,z){const b=v.get(P);if(!b)return z;const U={};for(const[N,W]of Object.entries(z))N in b.want?m(W,b.want[N],N)&&(delete b.want[N],U[N]=W):U[N]=W;return U}function T(P,z,b){if(!Rd())return Promise.resolve();const U=P==="light"?s.lights[z]:s.acs[z],N=Sp("command",{id:z,patch:b,state:{...U}});return Promise.race([N,new Promise(W=>setTimeout(W,2e4))])}function C(P,z,b,U){const N=f.get(z);if(N){N.pending={...N.pending,...b},N.before={...U,...N.before};return}const W={pending:null,before:null};f.set(z,W),I(P,z,b,U,W)}function I(P,z,b,U,N){const W=performance.now();T(P,z,b).catch(B=>M(P,z,b,U,N,B)).then(()=>setTimeout(()=>{if(!N.pending){f.delete(z),L(P,z);return}const[B,ce]=[N.pending,N.before];N.pending=N.before=null,I(P,z,B,ce,N)},Math.max(0,u[P]-(performance.now()-W))))}function M(P,z,b,U,N,W){const B=P==="light"?s.lights[z]:s.acs[z];let ce=!1;for(const oe of W.detail?.failed||Object.keys(b))if(oe in b){if(N.pending&&oe in N.pending){N.before[oe]=U[oe];continue}B[oe]===b[oe]&&(B[oe]=U[oe],ce=!0)}ce&&d({type:P,id:z,reverted:!0}),F.onDeviceError?.(z,W.message)}function g(P,z){const b=t.get(P).capabilities,U={};return"on"in z&&(U.on=!!z.on),"brightness"in z&&b.includes("brightness")&&(U.brightness=Aa(z.brightness,.05,1)),"temp"in z&&b.includes("temp")&&(U.temp=Aa(z.temp,2200,6500),U.color=null),"color"in z&&b.includes("color")&&(U.color=z.color),U}function x(P,z,{remote:b=!1}={}){const U=s.lights[P];if(!U)return!1;const N=g(P,z),W=Object.fromEntries(Object.entries(N).filter(([ce,oe])=>U[ce]!==oe));if(!b&&t.get(P).tuya?.sceneSwitch&&"on"in N&&(W.on=N.on),!Object.keys(W).length)return!1;const B=Object.fromEntries(Object.keys(W).map(ce=>[ce,U[ce]]));return Object.assign(U,N),b||(y(P,W),C("light",P,W,B)),!0}function A(P,z,{remote:b=!1}={}){const U=s.acs[P],N=i.get(P);if(!U)return!1;const W={...z};"target"in W&&(W.target=Aa(Math.round(W.target),N.min,N.max)),!b&&W.on===!0&&!U.on&&(W.idle=!1);const B=Object.fromEntries(Object.entries(W).filter(([qe,X])=>U[qe]!==X));if(!Object.keys(B).length)return!1;const ce=Object.fromEntries(Object.keys(B).map(qe=>[qe,U[qe]]));Object.assign(U,W);const{roomTemp:oe,idle:De,...Fe}=B;return!b&&Object.keys(Fe).length&&(y(P,Fe),C("ac",P,Fe,ce)),!0}function D(P,z="lights"){const b=P[z]||{},U=Object.keys(z==="lights"?s.lights:s.acs),N=W=>z==="lights"?Ca(t.get(W))?b["*"]?.on:void 0:i.get(W)?.critical?void 0:b["*"]?.on;return U.filter(W=>(b[W]?.on??N(W))===!0)}function k(){const P=Object.entries(s.lights).filter(([b])=>Dd(t.get(b))).map(([,b])=>b),z=Object.entries(s.acs).filter(([,b])=>b.on);return{lightsOn:P.filter(b=>b.on).length,lightsTotal:P.length,acOn:z.length,acTarget:z.length?z[0][1].target:null,acMode:z.length?z[0][1].mode:null}}const F={state:s,config:n,restored:o,lightCfg:t,acCfg:i,summary:k,onDeviceError:null,source:null,acFeatures(P){return r[P]||{modes:Pd,fans:Ld,sleep:!0,eco:!0,swing:!0}},on(P){return e.add(P),()=>e.delete(P)},setLight(P,z){const b=t.get(P);if(b?.dumb){b.poweredBy&&"on"in z&&F.setLight(b.poweredBy,{on:z.on});return}x(P,z)&&(s.scene=null,d({type:"light",id:P}))},toggleLight(P){F.setLight(P,{on:!s.lights[P].on})},setAllLights(P){let z=!1;for(const b of Object.keys(s.lights))Ca(t.get(b))&&(z=x(b,{on:P})||z);z&&(s.scene=null,d({type:"bulk"}))},setAC(P,z){A(P,z)&&d({type:"ac",id:P})},sceneActive(P){const z=n.scenes.find(b=>b.id===P);return z?.toggle?D(z).some(b=>s.lights[b]?.on):s.scene===P},applyScene(P){const z=n.scenes.find(b=>b.id===P);if(z){if(z.toggle&&F.sceneActive(P)){for(const b of D(z))x(b,{on:!1});for(const b of D(z,"acs"))A(b,{on:!1});s.scene===P&&(s.scene=null),d({type:"bulk"});return}for(const b of Object.keys(s.lights)){if(t.get(b).dumb)continue;const U={...Ca(t.get(b))?z.lights["*"]||{}:{},...z.lights[b]||{}};!("color"in U)&&"temp"in U&&(U.color=null),x(b,U)}for(const b of Object.keys(s.acs)){const U={...i.get(b).critical?{}:z.acs["*"]||{},...z.acs[b]||{}};Object.keys(U).length&&A(b,U)}s.scene=P,d({type:"bulk",scene:P})}},share(){s.lights,s.acs,s.scene},adopt(P){let z=!1;for(const[U,N]of Object.entries(P.lights||{}))z=x(U,N,{remote:!0})||z;for(const[U,N]of Object.entries(P.acs||{}))z=A(U,N,{remote:!0})||z;const b=P.scene??null;b!==s.scene&&(s.scene=b,z=!0),z&&d({type:"bulk",remote:!0,adopted:!0,source:P.source||null})},applyRemote(P){let z=!1;for(const[b,U]of Object.entries(P.lights||{}))z=x(b,w(b,U),{remote:!0})||z;for(const[b,U]of Object.entries(P.acs||{}))z=A(b,w(b,U),{remote:!0})||z;for(const[b,U]of Object.entries(P.features||{}))!s.acs[b]||JSON.stringify(r[b])===JSON.stringify(U)||(r[b]=U,z=!0);z&&d({type:"bulk",remote:!0})}};return setInterval(()=>{let P=!1;for(const[z,b]of Object.entries(s.acs)){const U=i.get(z);if(U.tuya?.sensorId||U.sensor?.id||U.link?.id)continue;const N=Math.min(n.outdoorTemp-2,27),W=b.on&&b.mode!=="fan"?b.target:N,B=b.on?.2:.1,ce=Math.abs(W-b.roomTemp)<=B?W:b.roomTemp+Math.sign(W-b.roomTemp)*B;ce!==b.roomTemp&&(b.roomTemp=Math.round(ce*10)/10,P=!0)}if(P){for(const z of e)z({type:"tick"});c()}},3e3),F}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="186",Ap=0,Th=1,Cp=2,Dr=1,Rp=2,Rr=3,vs=0,Zn=1,ai=2,Pi=0,Ir=1,Qo=2,Ah=3,Ch=4,Pp=5,Ks=100,Lp=101,Dp=102,Ip=103,Up=104,Np=200,Fp=201,Op=202,Bp=203,Id=204,Ud=205,kp=206,zp=207,Hp=208,Gp=209,Vp=210,Wp=211,$p=212,Xp=213,qp=214,Il=0,Ul=1,Nl=2,zr=3,Fl=4,Ol=5,Bl=6,kl=7,Nd=0,Yp=1,Kp=2,Li=0,Fc=1,Oc=2,Bc=3,da=4,kc=5,zc=6,Hc=7,Fd=300,xs=301,tr=302,Ra=303,Pa=304,fa=306,ea=1e3,Hi=1001,zl=1002,Rn=1003,Zp=1004,no=1005,_n=1006,La=1007,ps=1008,ni=1009,Od=1010,Bd=1011,Hr=1012,Gc=1013,Di=1014,Ai=1015,Fn=1016,Vc=1017,Wc=1018,Gr=1020,kd=35902,zd=35899,Hd=1021,Gd=1022,gi=1023,Wi=1026,ms=1027,Vd=1028,$c=1029,Ms=1030,Xc=1031,qc=1033,Vo=33776,Wo=33777,$o=33778,Xo=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,$l=36196,Xl=37492,ql=37496,Yl=37488,Kl=37489,ta=37490,Zl=37491,Jl=37808,jl=37809,Ql=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,dc=36494,fc=36495,pc=36283,mc=36284,na=36285,gc=36286,Jp=3200,_c=0,jp=1,ns="",gn="srgb",ia="srgb-linear",sa="linear",Wt="srgb",Da=7680,Qp=519,e0=512,t0=513,n0=514,Yc=515,i0=516,s0=517,Kc=518,r0=519,Wd=35044,Rh=35048,Ph="300 es",Ci=2e3,Vr=2001;function o0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function a0(){const n=ra("canvas");return n.style.display="block",n}const Lh={};function oa(...n){const e="THREE."+n.shift();console.log(e,...n)}function $d(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xt(...n){n=$d(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Bt(...n){n=$d(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qs(...n){const e=n.join(" ");e in Lh||(Lh[e]=!0,xt(...n))}function l0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const c0={[Il]:Ul,[Nl]:Bl,[Fl]:kl,[zr]:Ol,[Ul]:Il,[Bl]:Nl,[kl]:Fl,[Ol]:zr};class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dh=1234567;const Ur=Math.PI/180,nr=180/Math.PI;function Gi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function Zc(n,e){return(n%e+e)%e}function h0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function u0(n,e,t){return n!==e?(t-n)/(e-n):0}function Nr(n,e,t){return(1-t)*n+t*e}function d0(n,e,t,i){return Nr(n,e,1-Math.exp(-t*i))}function f0(n,e=1){return e-Math.abs(Zc(n,e*2)-e)}function p0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function m0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function g0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _0(n,e){return n+Math.random()*(e-n)}function v0(n){return n*(.5-Math.random())}function x0(n){n!==void 0&&(Dh=n);let e=Dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M0(n){return n*Ur}function y0(n){return n*nr}function S0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function b0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function w0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function E0(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+i)/2),l=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*l,c*d,c*u,a*h);break;case"YZY":n.set(c*u,a*l,c*d,a*h);break;case"ZXZ":n.set(c*d,c*u,a*l,a*h);break;case"XZX":n.set(a*l,c*_,c*f,a*h);break;case"YXY":n.set(c*f,a*l,c*_,a*h);break;case"ZYZ":n.set(c*_,c*f,a*l,a*h);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const $i={DEG2RAD:Ur,RAD2DEG:nr,generateUUID:Gi,clamp:wt,euclideanModulo:Zc,mapLinear:h0,inverseLerp:u0,lerp:Nr,damp:d0,pingpong:f0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:_0,randFloatSpread:v0,seededRandom:x0,degToRad:M0,radToDeg:y0,isPowerOfTwo:S0,ceilPowerOfTwo:b0,floorPowerOfTwo:w0,setQuaternionFromProperEuler:E0,normalize:Kt,denormalize:mi};class st{static{st.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class or{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],_=r[o+2],v=r[o+3];if(d!==v||c!==u||h!==f||l!==_){let p=c*u+h*f+l*_+d*v;p<0&&(u=-u,f=-f,_=-_,v=-v,p=-p);let m=1-a;if(p<.9995){const y=Math.acos(p),L=Math.sin(y);m=Math.sin(m*y)/L,a=Math.sin(a*y)/L,c=c*m+u*a,h=h*m+f*a,l=l*m+_*a,d=d*m+v*a}else{c=c*m+u*a,h=h*m+f*a,l=l*m+_*a,d=d*m+v*a;const y=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=y,h*=y,l*=y,d*=y}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],d=r[o],u=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+l*d+c*f-h*u,e[t+1]=c*_+l*u+h*d-a*f,e[t+2]=h*_+l*f+a*u-c*d,e[t+3]=l*_-a*d-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=u*l*d+h*f*_,this._y=h*f*d-u*l*_,this._z=h*l*_+u*f*d,this._w=h*l*d-u*f*_;break;case"YXZ":this._x=u*l*d+h*f*_,this._y=h*f*d-u*l*_,this._z=h*l*_-u*f*d,this._w=h*l*d+u*f*_;break;case"ZXY":this._x=u*l*d-h*f*_,this._y=h*f*d+u*l*_,this._z=h*l*_+u*f*d,this._w=h*l*d-u*f*_;break;case"ZYX":this._x=u*l*d-h*f*_,this._y=h*f*d+u*l*_,this._z=h*l*_-u*f*d,this._w=h*l*d+u*f*_;break;case"YZX":this._x=u*l*d+h*f*_,this._y=h*f*d+u*l*_,this._z=h*l*_-u*f*d,this._w=h*l*d-u*f*_;break;case"XZY":this._x=u*l*d-h*f*_,this._y=h*f*d-u*l*_,this._z=h*l*_+u*f*d,this._w=h*l*d+u*f*_;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],d=t[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const h=Math.acos(a),l=Math.sin(h);c=Math.sin(c*h)/l,t=Math.sin(t*h)/l,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${static{$.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),l=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*h+o*d-a*l,this.y=i+c*l+a*h-r*d,this.z=s+c*d+r*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new $,Ih=new or;class St{static{St.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],d=i[7],u=i[2],f=i[5],_=i[8],v=s[0],p=s[3],m=s[6],y=s[1],L=s[4],w=s[7],T=s[2],C=s[5],I=s[8];return r[0]=o*v+a*y+c*T,r[3]=o*p+a*L+c*C,r[6]=o*m+a*w+c*I,r[1]=h*v+l*y+d*T,r[4]=h*p+l*L+d*C,r[7]=h*m+l*w+d*I,r[2]=u*v+f*y+_*T,r[5]=u*p+f*L+_*C,r[8]=u*m+f*w+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],d=l*o-a*h,u=a*c-l*r,f=h*r-o*c,_=t*d+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=d*v,e[1]=(s*h-l*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(l*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-h*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new St,Uh=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){const n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Wt,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const It=T0();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let As;class A0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=ra("canvas")),As.width=e.width,As.height=e.height;const s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C0=0;class Jc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?A0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let R0=0;const Fa=new $;class Pn extends Ss{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=Hi,s=Hi,r=_n,o=ps,a=gi,c=ni,h=Pn.DEFAULT_ANISOTROPY,l=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Gi(),this.name="",this.source=new Jc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Fd;Pn.DEFAULT_ANISOTROPY=1;class Jt{static{Jt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,h=c[0],l=c[4],d=c[8],u=c[1],f=c[5],_=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(l-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(h+1)/2,w=(f+1)/2,T=(m+1)/2,C=(l+u)/4,I=(d+v)/4,M=(_+p)/4;return L>w&&L>T?L<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(L),s=C/i,r=I/i):w>T?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=I/r,s=M/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-_)*(p-_)+(d-v)*(d-v)+(u-l)*(u-l));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(d-v)/y,this.z=(u-l)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends Ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Pn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends P0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xd extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class en{static{en.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,h,l,d,u,f,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,l,d,u,f,_,v,p)}set(e,t,i,s,r,o,a,c,h,l,d,u,f,_,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=d,m[14]=u,m[3]=f,m[7]=_,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*l,f=o*d,_=a*l,v=a*d;t[0]=c*l,t[4]=-c*d,t[8]=h,t[1]=f+_*h,t[5]=u-v*h,t[9]=-a*c,t[2]=v-u*h,t[6]=_+f*h,t[10]=o*c}else if(e.order==="YXZ"){const u=c*l,f=c*d,_=h*l,v=h*d;t[0]=u+v*a,t[4]=_*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*l,t[9]=-a,t[2]=f*a-_,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*l,f=c*d,_=h*l,v=h*d;t[0]=u-v*a,t[4]=-o*d,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*l,t[9]=v-u*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*l,f=o*d,_=a*l,v=a*d;t[0]=c*l,t[4]=_*h-f,t[8]=u*h+v,t[1]=c*d,t[5]=v*h+u,t[9]=f*h-_,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*h,_=a*c,v=a*h;t[0]=c*l,t[4]=v-u*d,t[8]=_*d+f,t[1]=d,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=f*d+_,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*c,f=o*h,_=a*c,v=a*h;t[0]=c*l,t[4]=-d,t[8]=h*l,t[1]=u*d+v,t[5]=o*l,t[9]=f*d-_,t[2]=_*d-f,t[6]=a*l,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D0,e,I0)}lookAt(e,t,i){const s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ki.crossVectors(i,jn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ki.crossVectors(i,jn)),Ki.normalize(),io.crossVectors(jn,Ki),s[0]=Ki.x,s[4]=io.x,s[8]=jn.x,s[1]=Ki.y,s[5]=io.y,s[9]=jn.y,s[2]=Ki.z,s[6]=io.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],d=i[5],u=i[9],f=i[13],_=i[2],v=i[6],p=i[10],m=i[14],y=i[3],L=i[7],w=i[11],T=i[15],C=s[0],I=s[4],M=s[8],g=s[12],x=s[1],A=s[5],D=s[9],k=s[13],F=s[2],P=s[6],z=s[10],b=s[14],U=s[3],N=s[7],W=s[11],B=s[15];return r[0]=o*C+a*x+c*F+h*U,r[4]=o*I+a*A+c*P+h*N,r[8]=o*M+a*D+c*z+h*W,r[12]=o*g+a*k+c*b+h*B,r[1]=l*C+d*x+u*F+f*U,r[5]=l*I+d*A+u*P+f*N,r[9]=l*M+d*D+u*z+f*W,r[13]=l*g+d*k+u*b+f*B,r[2]=_*C+v*x+p*F+m*U,r[6]=_*I+v*A+p*P+m*N,r[10]=_*M+v*D+p*z+m*W,r[14]=_*g+v*k+p*b+m*B,r[3]=y*C+L*x+w*F+T*U,r[7]=y*I+L*A+w*P+T*N,r[11]=y*M+L*D+w*z+T*W,r[15]=y*g+L*k+w*b+T*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],d=e[6],u=e[10],f=e[14],_=e[3],v=e[7],p=e[11],m=e[15],y=c*f-h*u,L=a*f-h*d,w=a*u-c*d,T=o*f-h*l,C=o*u-c*l,I=o*d-a*l;return t*(v*y-p*L+m*w)-i*(_*y-p*T+m*C)+s*(_*L-v*T+m*I)-r*(_*w-v*C+p*I)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],l=e[10];return t*(o*l-a*h)-i*(r*l-a*c)+s*(r*h-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],d=e[9],u=e[10],f=e[11],_=e[12],v=e[13],p=e[14],m=e[15],y=t*a-i*o,L=t*c-s*o,w=t*h-r*o,T=i*c-s*a,C=i*h-r*a,I=s*h-r*c,M=l*v-d*_,g=l*p-u*_,x=l*m-f*_,A=d*p-u*v,D=d*m-f*v,k=u*m-f*p,F=y*k-L*D+w*A+T*x-C*g+I*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=(a*k-c*D+h*A)*P,e[1]=(s*D-i*k-r*A)*P,e[2]=(v*I-p*C+m*T)*P,e[3]=(u*C-d*I-f*T)*P,e[4]=(c*x-o*k-h*g)*P,e[5]=(t*k-s*x+r*g)*P,e[6]=(p*w-_*I-m*L)*P,e[7]=(l*I-u*w+f*L)*P,e[8]=(o*D-a*x+h*M)*P,e[9]=(i*x-t*D-r*M)*P,e[10]=(_*C-v*w+m*y)*P,e[11]=(d*w-l*C-f*y)*P,e[12]=(a*g-o*A-c*M)*P,e[13]=(t*A-i*g+s*M)*P,e[14]=(v*L-_*T-p*y)*P,e[15]=(l*T-d*L+u*y)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,l=o+o,d=a+a,u=r*h,f=r*l,_=r*d,v=o*l,p=o*d,m=a*d,y=c*h,L=c*l,w=c*d,T=i.x,C=i.y,I=i.z;return s[0]=(1-(v+m))*T,s[1]=(f+w)*T,s[2]=(_-L)*T,s[3]=0,s[4]=(f-w)*C,s[5]=(1-(u+m))*C,s[6]=(p+y)*C,s[7]=0,s[8]=(_+L)*I,s[9]=(p-y)*I,s[10]=(1-(u+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length();const a=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);const h=1/o,l=1/a,d=1/c;return ui.elements[0]*=h,ui.elements[1]*=h,ui.elements[2]*=h,ui.elements[4]*=l,ui.elements[5]*=l,ui.elements[6]*=l,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,t.setFromRotationMatrix(ui),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Ci,c=!1){const h=this.elements,l=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let _,v;if(c)_=r/(o-r),v=o*r/(o-r);else if(a===Ci)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Vr)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ci,c=!1){const h=this.elements,l=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s);let _,v;if(c)_=1/(o-r),v=o/(o-r);else if(a===Ci)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===Vr)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=_,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Cs=new $,ui=new en,D0=new $(0,0,0),I0=new $(1,1,1),Ki=new $,io=new $,jn=new $,Fh=new en,Oh=new or;class ss{constructor(e=0,t=0,i=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";let jc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U0=0;const Bh=new $,Rs=new or,Ui=new en,so=new $,dr=new $,N0=new $,F0=new or,kh=new $(1,0,0),zh=new $(0,1,0),Hh=new $(0,0,1),Gh={type:"added"},O0={type:"removed"},Ps={type:"childadded",child:null},Oa={type:"childremoved",child:null};class xn extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new $,t=new ss,i=new or,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new St}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(dr,so,this.up):Ui.lookAt(so,dr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const h in a){const l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new $(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class kt extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B0={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,_=.005;h.inputState.pinching&&u>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function ka(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=It.workingColorSpace){if(e=Zc(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ka(o,r,e+1/3),this.g=ka(o,r,e),this.b=ka(o,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return It.workingToColorSpace(In.copy(this),e),Math.round(wt(In.r*255,0,255))*65536+Math.round(wt(In.g*255,0,255))*256+Math.round(wt(In.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(In.copy(this),t);const i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,h;const l=(a+o)/2;if(a===o)c=0,h=0;else{const d=o-a;switch(h=l<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=gn){It.workingToColorSpace(In.copy(this),e);const t=In.r,i=In.g,s=In.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(ro);const i=Nr(Zi.h,ro.h,t),s=Nr(Zi.s,ro.s,t),r=Nr(Zi.l,ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Je;Je.NAMES=qd;class k0 extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const di=new $,Ni=new $,za=new $,Fi=new $,Ls=new $,Ds=new $,Vh=new $,Ha=new $,Ga=new $,Va=new $,Wa=new Jt,$a=new Jt,Xa=new Jt;class li{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Ni.subVectors(i,t),za.subVectors(e,t);const o=di.dot(di),a=di.dot(Ni),c=di.dot(za),h=Ni.dot(Ni),l=Ni.dot(za),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(h*c-a*l)*u,_=(o*l-a*c)*u;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Wa.setScalar(0),$a.setScalar(0),Xa.setScalar(0),Wa.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,i),Xa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Xa,r.z),o}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Ni.subVectors(e,t),di.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),di.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return li.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ls.subVectors(s,i),Ds.subVectors(r,i),Ha.subVectors(e,i);const c=Ls.dot(Ha),h=Ds.dot(Ha);if(c<=0&&h<=0)return t.copy(i);Ga.subVectors(e,s);const l=Ls.dot(Ga),d=Ds.dot(Ga);if(l>=0&&d<=l)return t.copy(s);const u=c*d-l*h;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(i).addScaledVector(Ls,o);Va.subVectors(e,r);const f=Ls.dot(Va),_=Ds.dot(Va);if(_>=0&&f<=_)return t.copy(r);const v=f*h-c*_;if(v<=0&&h>=0&&_<=0)return a=h/(h-_),t.copy(i).addScaledVector(Ds,a);const p=l*_-f*d;if(p<=0&&d-l>=0&&f-_>=0)return Vh.subVectors(r,s),a=(d-l)/(d-l+(f-_)),t.copy(s).addScaledVector(Vh,a);const m=1/(p+v+u);return o=v*m,a=u*m,t.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _i{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),ao.subVectors(this.max,fr),Is.subVectors(e.a,fr),Us.subVectors(e.b,fr),Ns.subVectors(e.c,fr),Ji.subVectors(Us,Is),ji.subVectors(Ns,Us),rs.subVectors(Is,Ns);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-rs.z,rs.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,rs.z,0,-rs.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-rs.y,rs.x,0];return!qa(t,Is,Us,Ns,ao)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,Is,Us,Ns,ao))?!1:(lo.crossVectors(Ji,ji),t=[lo.x,lo.y,lo.z],qa(t,Is,Us,Ns,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new $,new $,new $,new $,new $,new $,new $,new $],fi=new $,oo=new _i,Is=new $,Us=new $,Ns=new $,Ji=new $,ji=new $,rs=new $,fr=new $,ao=new $,lo=new $,os=new $;function qa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);const a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=e.dot(os),h=t.dot(os),l=i.dot(os);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}const pn=new $,co=new st;let z0=0;class Kn extends Ss{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Yd extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kd extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ft extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const H0=new _i,pr=new $,Ya=new $;class Xr{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):H0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ya)),this.expandByPoint(pr.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let G0=0;const ri=new en,Ka=new xn,Fs=new $,Qn=new _i,mr=new _i,bn=new $;class un extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o0(e)?Kd:Yd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new St().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Qn.min,mr.min),Qn.expandByPoint(bn),bn.addVectors(Qn.max,mr.max),Qn.expandByPoint(bn)):(Qn.expandByPoint(mr.min),Qn.expandByPoint(mr.max))}Qn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)bn.fromBufferAttribute(a,h),c&&(Fs.fromBufferAttribute(e,h),bn.add(Fs)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[];for(let M=0;M<i.count;M++)a[M]=new $,c[M]=new $;const h=new $,l=new $,d=new $,u=new st,f=new st,_=new st,v=new $,p=new $;function m(M,g,x){h.fromBufferAttribute(i,M),l.fromBufferAttribute(i,g),d.fromBufferAttribute(i,x),u.fromBufferAttribute(r,M),f.fromBufferAttribute(r,g),_.fromBufferAttribute(r,x),l.sub(h),d.sub(h),f.sub(u),_.sub(u);const A=1/(f.x*_.y-_.x*f.y);isFinite(A)&&(v.copy(l).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(A),p.copy(d).multiplyScalar(f.x).addScaledVector(l,-_.x).multiplyScalar(A),a[M].add(v),a[g].add(v),a[x].add(v),c[M].add(p),c[g].add(p),c[x].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let M=0,g=y.length;M<g;++M){const x=y[M],A=x.start,D=x.count;for(let k=A,F=A+D;k<F;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const L=new $,w=new $,T=new $,C=new $;function I(M){T.fromBufferAttribute(s,M),C.copy(T);const g=a[M];L.copy(g),L.sub(T.multiplyScalar(T.dot(g))).normalize(),w.crossVectors(C,g);const A=w.dot(c[M])<0?-1:1;o.setXYZW(M,L.x,L.y,L.z,A)}for(let M=0,g=y.length;M<g;++M){const x=y[M],A=x.start,D=x.count;for(let k=A,F=A+D;k<F;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new $,r=new $,o=new $,a=new $,c=new $,h=new $,l=new $,d=new $;if(e)for(let u=0,f=e.count;u<f;u+=3){const _=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),a.add(l),c.add(l),h.add(l),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,c){const h=a.array,l=a.itemSize,d=a.normalized,u=new h.constructor(c.length*l);let f=0,_=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*l;for(let m=0;m<l;m++)u[_++]=h[f++]}return new Kn(u,l,d)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],h=e(c,i);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const c=[],h=r[a];for(let l=0,d=h.length;l<d;l++){const u=h[l],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const h in s){const l=s[h];this.setAttribute(h,l.clone(t))}const r=e.morphAttributes;for(const h in r){const l=[],d=r[h];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,l=o.length;h<l;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const kn=new $;class Ri{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ri(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Za=new $,V0=new $,W0=new St;class ts{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Za.subVectors(i,t).cross(V0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||W0.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $0=0;class ar extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Ir,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ud,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ts().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wr extends ar{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const gr=new $,Bs=new $,ks=new $,zs=new st,_r=new st,Jd=new en,ho=new $,vr=new $,uo=new $,Wh=new st,Ja=new st,$h=new st;class aa extends xn{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new un;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zd(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Ri(i,3,0,!1)),Os.setAttribute("uv",new Ri(i,2,3,!1))}this.geometry=Os,this.material=e,this.center=new st(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;fo(ho.set(-.5,-.5,0),ks,o,Bs,s,r),fo(vr.set(.5,-.5,0),ks,o,Bs,s,r),fo(uo.set(.5,.5,0),ks,o,Bs,s,r),Wh.set(0,0),Ja.set(1,0),$h.set(1,1);let a=e.ray.intersectTriangle(ho,vr,uo,!1,gr);if(a===null&&(fo(vr.set(-.5,.5,0),ks,o,Bs,s,r),Ja.set(0,1),a=e.ray.intersectTriangle(ho,uo,vr,!1,gr),a===null))return;const c=e.ray.origin.distanceTo(gr);c<e.near||c>e.far||t.push({distance:c,point:gr.clone(),uv:li.getInterpolation(gr,ho,vr,uo,Wh,Ja,$h,new st),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function fo(n,e,t,i,s,r){zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*zs.x-s*zs.y,_r.y=s*zs.x+r*zs.y):_r.copy(zs),n.copy(e),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(Jd)}const Bi=new $,ja=new $,po=new $,mo=new $;class jd{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ja.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(ja);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=mo.dot(this.direction),c=-mo.dot(po),h=mo.lengthSq(),l=Math.abs(1-o*o);let d,u,f,_;if(l>0)if(d=o*c-a,u=o*a-c,_=r*l,d>=0)if(u>=-_)if(u<=_){const v=1/l;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u<=-_?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ja).addScaledVector(po,u),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),l>=0?(r=(e.min.y-u.y)*l,o=(e.max.y-u.y)*l):(r=(e.max.y-u.y)*l,o=(e.min.y-u.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,c=a.x,h=a.y,l=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,_=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=i.x-o.x,y=i.y-o.y,L=i.z-o.z,w=Math.abs(c),T=Math.abs(h),C=Math.abs(l);let I,M,g,x,A,D,k,F,P,z,b,U;if(w>=T&&w>=C?(g=c,D=d,P=_,U=m,c>=0?(I=h,M=l,x=u,A=f,k=v,F=p,z=y,b=L):(I=l,M=h,x=f,A=u,k=p,F=v,z=L,b=y)):T>=C?(g=h,D=u,P=v,U=y,h>=0?(I=l,M=c,x=f,A=d,k=p,F=_,z=L,b=m):(I=c,M=l,x=d,A=f,k=_,F=p,z=m,b=L)):(g=l,D=f,P=p,U=L,l>=0?(I=c,M=h,x=d,A=u,k=_,F=v,z=m,b=y):(I=h,M=c,x=u,A=d,k=v,F=_,z=y,b=m)),g===0)return null;const N=I/g,W=M/g,B=1/g,ce=x-N*D,oe=A-W*D,De=k-N*P,Fe=F-W*P,qe=z-N*U,X=b-W*U,Z=qe*Fe-X*De,Ae=ce*X-oe*qe,Ze=De*oe-Fe*ce;if(s){if(Z<0||Ae<0||Ze<0)return null}else if((Z<0||Ae<0||Ze<0)&&(Z>0||Ae>0||Ze>0))return null;const Ue=Z+Ae+Ze;if(Ue===0)return null;const gt=B*(Z*D+Ae*P+Ze*U);return(Ue>0?gt<0:gt>0)?null:this.at(gt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ci extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xh=new en,as=new jd,go=new Xr,qh=new $,_o=new $,vo=new $,xo=new $,Qa=new $,Mo=new $,Yh=new $,yo=new $;class ut extends xn{constructor(e=new un,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const l=a[c],d=r[c];l!==0&&(Qa.fromBufferAttribute(d,e),o?Mo.addScaledVector(Qa,l):Mo.addScaledVector(Qa.sub(t),l))}t.add(Mo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(go.containsPoint(as.origin)===!1&&(as.intersectSphere(go,qh)===null||as.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),as.copy(e.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=u.length;_<v;_++){const p=u[_],m=o[p.materialIndex],y=Math.max(p.start,f.start),L=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=y,T=L;w<T;w+=3){const C=a.getX(w),I=a.getX(w+1),M=a.getX(w+2);s=So(this,m,e,i,h,l,d,C,I,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=_,m=v;p<m;p+=3){const y=a.getX(p),L=a.getX(p+1),w=a.getX(p+2);s=So(this,o,e,i,h,l,d,y,L,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=u.length;_<v;_++){const p=u[_],m=o[p.materialIndex],y=Math.max(p.start,f.start),L=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let w=y,T=L;w<T;w+=3){const C=w,I=w+1,M=w+2;s=So(this,m,e,i,h,l,d,C,I,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=_,m=v;p<m;p+=3){const y=p,L=p+1,w=p+2;s=So(this,o,e,i,h,l,d,y,L,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function X0(n,e,t,i,s,r,o,a){let c;if(e.side===Zn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vs,a),c===null)return null;yo.copy(a),yo.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(yo);return h<t.near||h>t.far?null:{distance:h,point:yo.clone(),object:n}}function So(n,e,t,i,s,r,o,a,c,h){n.getVertexPosition(a,_o),n.getVertexPosition(c,vo),n.getVertexPosition(h,xo);const l=X0(n,e,t,i,_o,vo,xo,Yh);if(l){const d=new $;li.getBarycoord(Yh,_o,vo,xo,d),s&&(l.uv=li.getInterpolatedAttribute(s,a,c,h,d,new st)),r&&(l.uv1=li.getInterpolatedAttribute(r,a,c,h,d,new st)),o&&(l.normal=li.getInterpolatedAttribute(o,a,c,h,d,new $),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const u={a,b:c,c:h,normal:new $,materialIndex:0};li.getNormal(_o,vo,xo,u.normal),l.face=u,l.barycoord=d}return l}class q0 extends Pn{constructor(e=null,t=1,i=1,s,r,o,a,c,h=Rn,l=Rn,d,u){super(null,o,a,c,h,l,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ls=new Xr,Y0=new st(.5,.5),bo=new $;class Qc{constructor(e=new ts,t=new ts,i=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],l=r[4],d=r[5],u=r[6],f=r[7],_=r[8],v=r[9],p=r[10],m=r[11],y=r[12],L=r[13],w=r[14],T=r[15];if(s[0].setComponents(h-o,f-l,m-_,T-y).normalize(),s[1].setComponents(h+o,f+l,m+_,T+y).normalize(),s[2].setComponents(h+a,f+d,m+v,T+L).normalize(),s[3].setComponents(h-a,f-d,m-v,T-L).normalize(),i)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(h-c,f-u,m-p,T-w).normalize();else if(s[4].setComponents(h-c,f-u,m-p,T-w).normalize(),t===Ci)s[5].setComponents(h+c,f+u,m+p,T+w).normalize();else if(t===Vr)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=Y0.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class K0 extends Pn{constructor(e,t,i,s,r=_n,o=_n,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const l=this;function d(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class Qd extends Pn{constructor(e=[],t=xs,i,s,r,o,a,c,h,l){super(e,t,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bs extends Pn{constructor(e,t,i,s,r,o,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $r extends Pn{constructor(e,t,i=Di,s,r,o,a=Rn,c=Rn,h,l=Wi,d=1){if(l!==Wi&&l!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Z0 extends $r{constructor(e,t=Di,i=xs,s,r,o=Rn,a=Rn,c,h=Wi){const l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,i,s,r,o,a,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ef extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wn extends un{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],h=[],l=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(d,2));function _(v,p,m,y,L,w,T,C,I,M,g){const x=w/I,A=T/M,D=w/2,k=T/2,F=C/2,P=I+1,z=M+1;let b=0,U=0;const N=new $;for(let W=0;W<z;W++){const B=W*A-k;for(let ce=0;ce<P;ce++){const oe=ce*x-D;N[v]=oe*y,N[p]=B*L,N[m]=F,h.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[m]=C>0?1:-1,l.push(N.x,N.y,N.z),d.push(ce/I),d.push(1-W/M),b+=1}}for(let W=0;W<M;W++)for(let B=0;B<I;B++){const ce=u+B+P*W,oe=u+B+P*(W+1),De=u+(B+1)+P*(W+1),Fe=u+(B+1)+P*W;c.push(ce,oe,Fe),c.push(oe,De,Fe),U+=6}a.addGroup(f,U,g),f+=U,u+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class eh extends un{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],h=[],l=t/2,d=Math.PI/2*e,u=t,f=2*d+u,_=i*2+r,v=s+1,p=new $,m=new $;for(let y=0;y<=_;y++){let L=0,w=0,T=0,C=0;if(y<=i){const g=y/i,x=g*Math.PI/2;w=-l-e*Math.cos(x),T=e*Math.sin(x),C=-e*Math.cos(x),L=g*d}else if(y<=i+r){const g=(y-i)/r;w=-l+g*t,T=e,C=0,L=d+g*u}else{const g=(y-i-r)/i,x=g*Math.PI/2;w=l+e*Math.sin(x),T=e*Math.cos(x),C=e*Math.sin(x),L=d+u+g*d}const I=Math.max(0,Math.min(1,L/f));let M=0;y===0?M=.5/s:y===_&&(M=-.5/s);for(let g=0;g<=s;g++){const x=g/s,A=x*Math.PI*2,D=Math.sin(A),k=Math.cos(A);m.x=-T*k,m.y=w,m.z=T*D,a.push(m.x,m.y,m.z),p.set(-T*k,C,T*D),p.normalize(),c.push(p.x,p.y,p.z),h.push(x+M,I)}if(y>0){const g=(y-1)*v;for(let x=0;x<s;x++){const A=g+x,D=g+x+1,k=y*v+x,F=y*v+x+1;o.push(A,D,k),o.push(D,F,k)}}}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class th extends un{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],h=new $,l=new st;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),l.x=(o[u]/e+1)/2,l.y=(o[u+1]/e+1)/2,c.push(l.x,l.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xn extends un{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const l=[],d=[],u=[],f=[];let _=0;const v=[],p=i/2;let m=0;y(),o===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(l),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function y(){const w=new $,T=new $;let C=0;const I=(t-e)/i;for(let M=0;M<=r;M++){const g=[],x=M/r,A=x*(t-e)+e;for(let D=0;D<=s;D++){const k=D/s,F=k*c+a,P=Math.sin(F),z=Math.cos(F);T.x=A*P,T.y=-x*i+p,T.z=A*z,d.push(T.x,T.y,T.z),w.set(P,I,z).normalize(),u.push(w.x,w.y,w.z),f.push(k,1-x),g.push(_++)}v.push(g)}for(let M=0;M<s;M++)for(let g=0;g<r;g++){const x=v[g][M],A=v[g+1][M],D=v[g+1][M+1],k=v[g][M+1];(e>0||g!==0)&&(l.push(x,A,k),C+=3),(t>0||g!==r-1)&&(l.push(A,D,k),C+=3)}h.addGroup(m,C,0),m+=C}function L(w){const T=_,C=new st,I=new $;let M=0;const g=w===!0?e:t,x=w===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*x,0),u.push(0,x,0),f.push(.5,.5),_++;const A=_;for(let D=0;D<=s;D++){const F=D/s*c+a,P=Math.cos(F),z=Math.sin(F);I.x=g*z,I.y=p*x,I.z=g*P,d.push(I.x,I.y,I.z),u.push(0,x,0),C.x=P*.5+.5,C.y=z*.5*x+.5,f.push(C.x,C.y),_++}for(let D=0;D<s;D++){const k=T+D,F=A+D;w===!0?l.push(F,F+1,k):l.push(F+1,F,k),M+=3}h.addGroup(m,M,w===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pa extends un{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),h(i),l(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const L=new $,w=new $,T=new $;for(let C=0;C<t.length;C+=3)f(t[C+0],L),f(t[C+1],w),f(t[C+2],T),c(L,w,T,y)}function c(y,L,w,T){const C=T+1,I=[];for(let M=0;M<=C;M++){I[M]=[];const g=y.clone().lerp(w,M/C),x=L.clone().lerp(w,M/C),A=C-M;for(let D=0;D<=A;D++)D===0&&M===C?I[M][D]=g:I[M][D]=g.clone().lerp(x,D/A)}for(let M=0;M<C;M++)for(let g=0;g<2*(C-M)-1;g++){const x=Math.floor(g/2);g%2===0?(u(I[M][x+1]),u(I[M+1][x]),u(I[M][x])):(u(I[M][x+1]),u(I[M+1][x+1]),u(I[M+1][x]))}}function h(y){const L=new $;for(let w=0;w<r.length;w+=3)L.x=r[w+0],L.y=r[w+1],L.z=r[w+2],L.normalize().multiplyScalar(y),r[w+0]=L.x,r[w+1]=L.y,r[w+2]=L.z}function l(){const y=new $;for(let L=0;L<r.length;L+=3){y.x=r[L+0],y.y=r[L+1],y.z=r[L+2];const w=p(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(w,1-T)}_(),d()}function d(){for(let y=0;y<o.length;y+=6){const L=o[y+0],w=o[y+2],T=o[y+4],C=Math.max(L,w,T),I=Math.min(L,w,T);C>.9&&I<.1&&(L<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,L){const w=y*3;L.x=e[w+0],L.y=e[w+1],L.z=e[w+2]}function _(){const y=new $,L=new $,w=new $,T=new $,C=new st,I=new st,M=new st;for(let g=0,x=0;g<r.length;g+=9,x+=6){y.set(r[g+0],r[g+1],r[g+2]),L.set(r[g+3],r[g+4],r[g+5]),w.set(r[g+6],r[g+7],r[g+8]),C.set(o[x+0],o[x+1]),I.set(o[x+2],o[x+3]),M.set(o[x+4],o[x+5]),T.copy(y).add(L).add(w).divideScalar(3);const A=p(T);v(C,x+0,y,A),v(I,x+2,L,A),v(M,x+4,w,A)}}function v(y,L,w,T){T<0&&y.x===1&&(o[L]=y.x-1),w.x===0&&w.z===0&&(o[L]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.vertices,e.indices,e.radius,e.detail)}}class nh extends pa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nh(e.radius,e.detail)}}class ih extends pa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ih(e.radius,e.detail)}}class Ii extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,d=e/a,u=t/c,f=[],_=[],v=[],p=[];for(let m=0;m<l;m++){const y=m*u-o;for(let L=0;L<h;L++){const w=L*d-r;_.push(w,-y,0),v.push(0,0,1),p.push(L/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const L=y+h*m,w=y+h*(m+1),T=y+1+h*(m+1),C=y+1+h*m;f.push(L,w,C),f.push(w,T,C)}this.setIndex(f),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class sh extends un{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],h=[],l=[];let d=e;const u=(t-e)/s,f=new $,_=new st;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){const m=r+p/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),h.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,l.push(_.x,_.y)}d+=u}for(let v=0;v<s;v++){const p=v*(i+1);for(let m=0;m<i;m++){const y=m+p,L=y,w=y+i+1,T=y+i+2,C=y+1;a.push(L,w,C),a.push(w,T,C)}}this.setIndex(a),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class is extends un{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let h=0;const l=[],d=new $,u=new $,f=[],_=[],v=[],p=[];for(let m=0;m<=i;m++){const y=[],L=m/i,w=o+L*a,T=e*Math.cos(w),C=Math.sqrt(e*e-T*T);let I=0;m===0&&o===0?I=.5/t:m===i&&c===Math.PI&&(I=-.5/t);for(let M=0;M<=t;M++){const g=M/t,x=s+g*r;d.x=-C*Math.cos(x),d.y=T,d.z=C*Math.sin(x),_.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(g+I,1-L),y.push(h++)}l.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const L=l[m][y+1],w=l[m][y],T=l[m+1][y],C=l[m+1][y+1];(m!==0||o>0)&&f.push(L,w,C),(m!==i-1||c<Math.PI)&&f.push(w,T,C)}this.setIndex(f),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends un{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const c=[],h=[],l=[],d=[],u=new $,f=new $,_=new $;for(let v=0;v<=i;v++){const p=o+v/i*a;for(let m=0;m<=s;m++){const y=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),h.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),_.subVectors(f,u).normalize(),l.push(_.x,_.y,_.z),d.push(m/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,L=(s+1)*(v-1)+p,w=(s+1)*v+p;c.push(m,y,w),c.push(y,L,w)}this.setIndex(c),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class J0 extends un{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new $,r=new $;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,l=c.length;h<l;++h){const d=c[h],u=d.start,f=d.count;for(let _=u,v=u+f;_<v;_+=3)for(let p=0;p<3;p++){const m=a.getX(_+p),y=a.getX(_+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,y),Kh(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){const l=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,l),r.fromBufferAttribute(o,d),Kh(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ft(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Kh(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Zh(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Zh(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const i=ir(n[t]);for(const s in i)e[s]=i[s]}return e}function Zh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function j0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const ys={clone:ir,merge:Hn};var Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new St().fromArray(s.value);break;case"m4":this.uniforms[i].value=new en().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nf extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vi extends ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tm extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nm extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ma extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class im extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const el=new en,Jh=new $,jh=new $;class rh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qc,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wo=new $,Eo=new or,xi=new $;let sf=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Eo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(wo,Eo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Qi=new $,Qh=new st,eu=new st;class qn extends sf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,eu),t.subVectors(eu,Qh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sm extends rh{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rf extends ma{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class rm extends rh{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class ga extends ma{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class _a extends sf{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class om extends rh{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tu extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new om}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class am extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Hs=-90,Gs=1;class lm extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(Hs,Gs,e,t);s.layers=this.layers,this.add(s);const r=new qn(Hs,Gs,e,t);r.layers=this.layers,this.add(r);const o=new qn(Hs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new qn(Hs,Gs,e,t);a.layers=this.layers,this.add(a);const c=new qn(Hs,Gs,e,t);c.layers=this.layers,this.add(c);const h=new qn(Hs,Gs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const h of t)this.remove(h);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,h,l]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(d,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class cm extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class hm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=um.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function um(){this._document.hidden===!1&&this.reset()}class vc extends Zd{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const nu=new en;class dm{constructor(e,t,i=0,s=1/0){this.ray=new jd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nu),this}intersectObject(e,t=!0,i=[]){return xc(e,this,i,t),i.sort(iu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,i,t);return i.sort(iu),i}}function iu(n,e){return n.distance-e.distance}function xc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)xc(r[o],e,t,!0)}}class of{static{of.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}}const su=new $,To=new $,Vs=new $,Ws=new $,tl=new $,fm=new $,pm=new $;class mm{constructor(e=new $,t=new $){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){su.subVectors(e,this.start),To.subVectors(this.end,this.start);const i=To.dot(To);if(i===0)return 0;let r=To.dot(su)/i;return t&&(r=wt(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=fm,i=pm){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,h=this.end,l=e.end;Vs.subVectors(h,a),Ws.subVectors(l,c),tl.subVectors(a,c);const d=Vs.dot(Vs),u=Ws.dot(Ws),f=Ws.dot(tl);if(d<=s&&u<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(d<=s)r=0,o=f/u,o=wt(o,0,1);else{const _=Vs.dot(tl);if(u<=s)o=0,r=wt(-_/d,0,1);else{const v=Vs.dot(Ws),p=d*u-v*v;p!==0?r=wt((v*f-_*u)/p,0,1):r=0,o=(v*r+f)/u,o<0?(o=0,r=wt(-_/d,0,1)):o>1&&(o=1,r=wt((v-_)/d,0,1))}}return t.copy(a).addScaledVector(Vs,r),i.copy(c).addScaledVector(Ws,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function ru(n,e,t,i){const s=gm(i);switch(t){case Hd:return n*e;case Vd:return n*e/s.components*s.byteLength;case $c:return n*e/s.components*s.byteLength;case Ms:return n*e*2/s.components*s.byteLength;case Xc:return n*e*2/s.components*s.byteLength;case Gd:return n*e*3/s.components*s.byteLength;case gi:return n*e*4/s.components*s.byteLength;case qc:return n*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $o:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Wl:return Math.max(n,16)*Math.max(e,8)/4;case Hl:case Vl:return Math.max(n,8)*Math.max(e,8)/2;case $l:case Xl:case Yl:case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ql:case ta:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uc:case dc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case na:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(n){switch(n){case ni:case Od:return{byteLength:1,components:1};case Hr:case Bd:case Fn:return{byteLength:2,components:1};case Vc:case Wc:return{byteLength:2,components:4};case Di:case Gc:case Ai:return{byteLength:4,components:1};case kd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function af(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _m(n){const e=new WeakMap;function t(a,c){const h=a.array,l=a.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,l),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,h){const l=c.array,d=c.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,l);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){const _=d[u],v=d[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){const v=d[f];n.bufferSubData(h,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,k_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,$_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,K_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:vm,alphahash_pars_fragment:xm,alphamap_fragment:Mm,alphamap_pars_fragment:ym,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:wm,aomap_pars_fragment:Em,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Rm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:km,color_vertex:zm,common:Hm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:$m,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Km,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:hg,envmap_vertex:eg,fog_vertex:tg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:_g,lights_fragment_maps:vg,lights_fragment_end:xg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:wg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:Bg,normal_pars_vertex:kg,normal_vertex:zg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:$g,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Kg,dithering_fragment:Zg,dithering_pars_fragment:Jg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:t_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:o_,skinnormal_vertex:a_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:d_,transmission_pars_fragment:f_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:__,background_vert:v_,background_frag:x_,backgroundCube_vert:M_,backgroundCube_frag:y_,cube_vert:S_,cube_frag:b_,depth_vert:w_,depth_frag:E_,distance_vert:T_,distance_frag:A_,equirect_vert:C_,equirect_frag:R_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:I_,meshlambert_vert:U_,meshlambert_frag:N_,meshmatcap_vert:F_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:k_,meshphong_vert:z_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:V_,meshtoon_vert:W_,meshtoon_frag:$_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:K_,sprite_vert:Z_,sprite_frag:J_},He={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new $},probesMax:{value:new $},probesResolution:{value:new $}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Yn={basic:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Hn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Hn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Je(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Hn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Hn([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Hn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Hn([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Hn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Hn([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Hn([He.common,He.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Hn([He.lights,He.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Yn.physical={uniforms:Hn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Ao={r:0,b:0,g:0},j_=new en,lf=new St;lf.set(-1,0,0,0,1,0,0,0,1);function Q_(n,e,t,i,s,r){const o=new Je(0);let a=s===!0?0:1,c,h,l=null,d=0,u=null;function f(y){let L=y.isScene===!0?y.background:null;if(L&&L.isTexture){const w=y.backgroundBlurriness>0;L=e.get(L,w)}return L}function _(y){let L=!1;const w=f(y);w===null?p(o,a):w&&w.isColor&&(p(w,1),L=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,L){const w=f(L);w&&(w.isCubeTexture||w.mapping===fa)?(h===void 0&&(h=new ut(new Wn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ir(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=w,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(L.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(lf),h.material.toneMapped=It.getTransfer(w.colorSpace)!==Wt,(l!==w||d!==w.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,l=w,d=w.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ut(new Ii(2,2),new vn({name:"BackgroundMaterial",uniforms:ir(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=It.getTransfer(w.colorSpace)!==Wt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(l!==w||d!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=w,d=w.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,L){y.getRGB(Ao,tf(n)),t.buffers.color.setClear(Ao.r,Ao.g,Ao.b,L,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,L=1){o.set(y),a=L,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:_,addToRenderList:v,dispose:m}}function ev(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(A,D,k,F,P){let z=!1;const b=d(A,F,k,D);r!==b&&(r=b,h(r.object)),z=f(A,F,k,P),z&&_(A,F,k,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,w(A,D,k,F),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function h(A){return n.bindVertexArray(A)}function l(A){return n.deleteVertexArray(A)}function d(A,D,k,F){const P=F.wireframe===!0;let z=i[D.id];z===void 0&&(z={},i[D.id]=z);const b=A.isInstancedMesh===!0?A.id:0;let U=z[b];U===void 0&&(U={},z[b]=U);let N=U[k.id];N===void 0&&(N={},U[k.id]=N);let W=N[P];return W===void 0&&(W=u(c()),N[P]=W),W}function u(A){const D=[],k=[],F=[];for(let P=0;P<t;P++)D[P]=0,k[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:F,object:A,attributes:{},index:null}}function f(A,D,k,F){const P=r.attributes,z=D.attributes;let b=0;const U=k.getAttributes();for(const N in U)if(U[N].location>=0){const B=P[N];let ce=z[N];if(ce===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),B===void 0||B.attribute!==ce||ce&&B.data!==ce.data)return!0;b++}return r.attributesNum!==b||r.index!==F}function _(A,D,k,F){const P={},z=D.attributes;let b=0;const U=k.getAttributes();for(const N in U)if(U[N].location>=0){let B=z[N];B===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(B=A.instanceColor));const ce={};ce.attribute=B,B&&B.data&&(ce.data=B.data),P[N]=ce,b++}r.attributes=P,r.attributesNum=b,r.index=F}function v(){const A=r.newAttributes;for(let D=0,k=A.length;D<k;D++)A[D]=0}function p(A){m(A,0)}function m(A,D){const k=r.newAttributes,F=r.enabledAttributes,P=r.attributeDivisors;k[A]=1,F[A]===0&&(n.enableVertexAttribArray(A),F[A]=1),P[A]!==D&&(n.vertexAttribDivisor(A,D),P[A]=D)}function y(){const A=r.newAttributes,D=r.enabledAttributes;for(let k=0,F=D.length;k<F;k++)D[k]!==A[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function L(A,D,k,F,P,z,b){b===!0?n.vertexAttribIPointer(A,D,k,P,z):n.vertexAttribPointer(A,D,k,F,P,z)}function w(A,D,k,F){v();const P=F.attributes,z=k.getAttributes(),b=D.defaultAttributeValues;for(const U in z){const N=z[U];if(N.location>=0){let W=P[U];if(W===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){const B=W.normalized,ce=W.itemSize,oe=e.get(W);if(oe===void 0)continue;const De=oe.buffer,Fe=oe.type,qe=oe.bytesPerElement,X=Fe===n.INT||Fe===n.UNSIGNED_INT||W.gpuType===Gc;if(W.isInterleavedBufferAttribute){const Z=W.data,Ae=Z.stride,Ze=W.offset;if(Z.isInstancedInterleavedBuffer){for(let Ue=0;Ue<N.locationSize;Ue++)m(N.location+Ue,Z.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)p(N.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,De);for(let Ue=0;Ue<N.locationSize;Ue++)L(N.location+Ue,ce/N.locationSize,Fe,B,Ae*qe,(Ze+ce/N.locationSize*Ue)*qe,X)}else{if(W.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)m(N.location+Z,W.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z);n.bindBuffer(n.ARRAY_BUFFER,De);for(let Z=0;Z<N.locationSize;Z++)L(N.location+Z,ce/N.locationSize,Fe,B,ce*qe,ce/N.locationSize*Z*qe,X)}}else if(b!==void 0){const B=b[U];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(N.location,B);break;case 3:n.vertexAttrib3fv(N.location,B);break;case 4:n.vertexAttrib4fv(N.location,B);break;default:n.vertexAttrib1fv(N.location,B)}}}}y()}function T(){g();for(const A in i){const D=i[A];for(const k in D){const F=D[k];for(const P in F){const z=F[P];for(const b in z)l(z[b].object),delete z[b];delete F[P]}}delete i[A]}}function C(A){if(i[A.id]===void 0)return;const D=i[A.id];for(const k in D){const F=D[k];for(const P in F){const z=F[P];for(const b in z)l(z[b].object),delete z[b];delete F[P]}}delete i[A.id]}function I(A){for(const D in i){const k=i[D];for(const F in k){const P=k[F];if(P[A.id]===void 0)continue;const z=P[A.id];for(const b in z)l(z[b].object),delete z[b];delete P[A.id]}}}function M(A){for(const D in i){const k=i[D],F=A.isInstancedMesh===!0?A.id:0,P=k[F];if(P!==void 0){for(const z in P){const b=P[z];for(const U in b)l(b[U].object),delete b[U];delete P[z]}delete k[F],Object.keys(k).length===0&&delete i[D]}}}function g(){x(),o=!0,r!==s&&(r=s,h(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:g,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function tv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,l){l!==0&&(n.drawArraysInstanced(i,c,h,l),t.update(h,i,l))}function a(c,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,l);let u=0;for(let f=0;f<l;f++)u+=h[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==gi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const M=I===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ni&&I!==Ai&&!M&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const l=c(h);l!==h&&(xt("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),L=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:L,maxFragmentUniforms:w,maxSamples:T,samples:C}}function iv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new ts,a=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=l(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||_===null||_.length===0||r&&!p)r?l(null):h();else{const y=r?0:i,L=y*4;let w=m.clippingState||null;c.value=w,w=l(_,u,L,f);for(let T=0;T!==L;++T)w[T]=t[T];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(d,u,f,_){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,_!==!0||p===null){const m=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let L=0,w=f;L!==v;++L,w+=4)o.copy(d[L]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const Js=4,sv=6,rv=20,ov=256,xr=new _a,ou=new Je;let nl=null,il=0,sl=0,rl=!1;const av=new $,cs=new $;class au{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=av}=r;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Fn,format:gi,colorSpace:ia,depthBuffer:!1},s=lu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lv(r)),this._blurMaterial=hv(r,e,t),this._ggxMaterial=cv(r,e,t)}return s}_compileMaterial(e){const t=new ut(new un,e);this._renderer.compile(t,xr)}_sceneToCubeUV(e,t,i,s,r){const c=new qn(90,1,t,i),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(ou),d.toneMapping=Li,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new Wn,new ci({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,p=v.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(ou),m=!0);for(let L=0;L<6;L++){const w=L%3;w===0?(c.up.set(0,h[L],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[L],r.y,r.z)):w===1?(c.up.set(0,0,h[L]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[L],r.z)):(c.up.set(0,h[L],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[L]));const T=this._cubeSize;$s(s,w*T,L>2?T:0,T,T),d.setRenderTarget(s),m&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===xs||e.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;$s(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,xr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const c=o.uniforms,h=i/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),d=Math.sqrt(h*h-l*l),u=h*1.25,f=d*u,{_lodMax:_}=this,v=this._sizeLods[i],p=3*v*(i>_-Js?i-_+Js:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=_-t,$s(r,p,m,3*v,2*v),s.setRenderTarget(r),s.render(a,xr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-i,$s(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(a,xr)}_blur(e,t,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){const o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;const h=a.uniforms;h.envMap.value=e.texture,h.sigma.value=r,h.mipInt.value=this._lodMax-i;const l=this._sizeLods[s],d=3*l*(s>this._lodMax-Js?s-this._lodMax+Js:0),u=4*(this._cubeSize-l);$s(t,d,u,3*l,2*l),o.setRenderTarget(t),o.render(c,xr)}}function lv(n){const e=[],t=[];let i=n;const s=n-Js+1+sv;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);const a=1/(o-2),c=-a,h=1+a,l=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,u=6,f=3,_=new Float32Array(f*u*d),v=new Float32Array(f*u*d);for(let m=0;m<d;m++){const y=m%3*2/3-1,L=m>2?0:-1,w=[y,L,0,y+2/3,L,0,y+2/3,L+1,0,y,L,0,y+2/3,L+1,0,y,L+1,0];_.set(w,f*u*m);for(let T=0;T<u;T++){const C=l[T*2]*2-1,I=l[T*2+1]*2-1;m===0?cs.set(1,I,C):m===1?cs.set(-C,1,-I):m===2?cs.set(-C,I,1):m===3?cs.set(-1,I,-C):m===4?cs.set(-C,-1,I):cs.set(C,I,-1),cs.toArray(v,(m*u+T)*f)}}const p=new un;p.setAttribute("position",new Kn(_,f)),p.setAttribute("outputDirection",new Kn(v,f)),t.push(new ut(p,null)),i>Js&&i--}return{lodMeshes:t,sizeLods:e}}function lu(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $s(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cv(n,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ov,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:va(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function hv(n,e,t){return new vn({name:"SphericalGaussianBlur",defines:{SAMPLES:rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:va(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function cu(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:va(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function hu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function va(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class cf extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Pi});r.uniforms.tEquirect.value=t;const o=new ut(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=_n),new lm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function uv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ra||f===Pa)if(e.has(u)){const _=e.get(u).texture;return a(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const v=new cf(_.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",h),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const f=u.mapping,_=f===Ra||f===Pa,v=f===xs||f===tr;if(_||v){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new au(n)),p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return _&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new au(n)),p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",l),p.texture):null}}}return u}function a(u,f){return f===Ra?u.mapping=xs:f===Pa&&(u.mapping=tr),u}function c(u){let f=0;const _=6;for(let v=0;v<_;v++)u[v]!==void 0&&f++;return f===_}function h(u){const f=u.target;f.removeEventListener("dispose",h);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function l(u){const f=u.target;f.removeEventListener("dispose",l);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function dv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qs("WebGLRenderer: "+i+" extension not supported."),s}}}function fv(n,e,t,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],n.ARRAY_BUFFER)}function h(d){const u=[],f=d.index,_=d.attributes.position;let v=0;if(_===void 0)return;if(f!==null){const y=f.array;v=f.version;for(let L=0,w=y.length;L<w;L+=3){const T=y[L+0],C=y[L+1],I=y[L+2];u.push(T,C,C,I,I,T)}}else{const y=_.array;v=_.version;for(let L=0,w=y.length/3-1;L<w;L+=3){const T=L+0,C=L+1,I=L+2;u.push(T,C,C,I,I,T)}}const p=new(_.count>=65535?Kd:Yd)(u,1);p.version=v;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function l(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function pv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function h(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function l(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function mv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gv(n,e,t){const i=new WeakMap,s=new Jt;function r(o,a,c){const h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let g=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let L=0;f===!0&&(L=1),_===!0&&(L=2),v===!0&&(L=3);let w=a.attributes.position.count*L,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const C=new Float32Array(w*T*4*d),I=new Xd(C,w,T,d);I.type=Ai,I.needsUpdate=!0;const M=L*4;for(let x=0;x<d;x++){const A=p[x],D=m[x],k=y[x],F=w*T*4*x;for(let P=0;P<A.count;P++){const z=P*M;f===!0&&(s.fromBufferAttribute(A,P),C[F+z+0]=s.x,C[F+z+1]=s.y,C[F+z+2]=s.z,C[F+z+3]=0),_===!0&&(s.fromBufferAttribute(D,P),C[F+z+4]=s.x,C[F+z+5]=s.y,C[F+z+6]=s.z,C[F+z+7]=0),v===!0&&(s.fromBufferAttribute(k,P),C[F+z+8]=s.x,C[F+z+9]=s.y,C[F+z+10]=s.z,C[F+z+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:I,size:new st(w,T)},i.set(a,u),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _v(n,e,t,i,s){let r=new WeakMap;function o(h){const l=s.render.frame,d=h.geometry,u=e.get(h,d);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){const f=h.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function c(h){const l=h.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const vv={[Fc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function xv(n,e,t,i,s,r){const o=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const h=new un;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const l=new nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(h,l),u=new _a(-1,1,1,-1,0,1);let f=null,_=null,v=!1,p,m=null,y=[],L=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),c!==null&&c.setSize(w,T);for(let C=0;C<y.length;C++){const I=y[C];I.setSize&&I.setSize(w,T)}},this.setEffects=function(w){y=w,L=y.length>0&&y[0].isRenderPass===!0;const T=o.width,C=o.height;y.length>0&&a===null&&(a=new Ln(T,C,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(T,C,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<y.length;I++){const M=y[I];M.setSize&&M.setSize(T,C)}},this.begin=function(w,T){if(v||w.toneMapping===Li&&y.length===0)return!1;if(m=T,T!==null){const C=T.width,I=T.height;(o.width!==C||o.height!==I)&&this.setSize(C,I)}return L===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Li,!0},this.hasRenderPass=function(){return L},this.end=function(w,T){w.toneMapping=p,v=!0;let C=o,I=a;for(let M=0;M<y.length;M++){const g=y[M];g.enabled!==!1&&(g.render(w,I,C,T),g.needsSwap!==!1&&(C=I,I=I===a?c:a))}if(f!==w.outputColorSpace||_!==w.toneMapping){f=w.outputColorSpace,_=w.toneMapping,l.defines={},It.getTransfer(f)===Wt&&(l.defines.SRGB_TRANSFER="");const M=vv[_];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(m),w.render(d,u),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),l.dispose()}}const hf=new Pn,Mc=new $r(1,1),uf=new Xd,df=new L0,ff=new Qd,uu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function lr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xa(n,e){let t=du[e];t===void 0&&(t=new Int32Array(e),du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function wv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(Mn(t,i))return;mu.set(i),n.uniformMatrix2fv(this.addr,!1,mu),yn(t,i)}}function Ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(Mn(t,i))return;pu.set(i),n.uniformMatrix3fv(this.addr,!1,pu),yn(t,i)}}function Tv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(Mn(t,i))return;fu.set(i),n.uniformMatrix4fv(this.addr,!1,fu),yn(t,i)}}function Av(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function Pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function Lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function Nv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mc.compareFunction=t.isReversedDepthBuffer()?Kc:Yc,r=Mc):r=hf,t.setTexture2D(e||r,s)}function Fv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||df,s)}function Ov(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ff,s)}function Bv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||uf,s)}function kv(n){switch(n){case 5126:return Mv;case 35664:return yv;case 35665:return Sv;case 35666:return bv;case 35674:return wv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Iv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function zv(n,e){n.uniform1fv(this.addr,e)}function Hv(n,e){const t=lr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gv(n,e){const t=lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){const t=lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Wv(n,e){const t=lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $v(n,e){const t=lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xv(n,e){const t=lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qv(n,e){n.uniform1iv(this.addr,e)}function Yv(n,e){n.uniform2iv(this.addr,e)}function Kv(n,e){n.uniform3iv(this.addr,e)}function Zv(n,e){n.uniform4iv(this.addr,e)}function Jv(n,e){n.uniform1uiv(this.addr,e)}function jv(n,e){n.uniform2uiv(this.addr,e)}function Qv(n,e){n.uniform3uiv(this.addr,e)}function e1(n,e){n.uniform4uiv(this.addr,e)}function t1(n,e,t){const i=this.cache,s=e.length,r=xa(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Mc:o=hf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function n1(n,e,t){const i=this.cache,s=e.length,r=xa(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||df,r[o])}function i1(n,e,t){const i=this.cache,s=e.length,r=xa(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ff,r[o])}function s1(n,e,t){const i=this.cache,s=e.length,r=xa(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||uf,r[o])}function r1(n){switch(n){case 5126:return zv;case 35664:return Hv;case 35665:return Gv;case 35666:return Vv;case 35674:return Wv;case 35675:return $v;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return jv;case 36295:return Qv;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}class o1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}}class a1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}}class l1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function gu(n,e){n.seq.push(e),n.map[e.id]=e}function c1(n,e,t){const i=n.name,s=i.length;for(ol.lastIndex=0;;){const r=ol.exec(i),o=ol.lastIndex;let a=r[1];const c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){gu(t,h===void 0?new o1(a,n,e):new a1(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new l1(a),gu(t,d)),t=d}}}class qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);c1(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function _u(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const h1=37297;let u1=0;function d1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const vu=new St;function f1(n){It._getMatrix(vu,It.workingColorSpace,n);const e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+d1(n.getShaderSource(e),a)}else return r}function p1(n,e){const t=f1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const m1={[Fc]:"Linear",[Oc]:"Reinhard",[Bc]:"Cineon",[da]:"ACESFilmic",[zc]:"AgX",[Hc]:"Neutral",[kc]:"Custom"};function g1(n,e){const t=m1[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Co=new $;function _1(){It.getLuminanceCoefficients(Co);const n=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function x1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function M1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Pr(n){return n!==""}function Mu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(y1,b1)}const S1=new Map;function b1(n,e){let t=Tt[e];if(t===void 0){const i=S1.get(e);if(i!==void 0)t=Tt[i],xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return yc(t)}const w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(n){return n.replace(w1,E1)}function E1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const T1={[Dr]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function A1(n){return T1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const C1={[xs]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE_UV"};function R1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":C1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const P1={[tr]:"ENVMAP_MODE_REFRACTION"};function L1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":P1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const D1={[Nd]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function I1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":D1[n.combine]||"ENVMAP_BLENDING_NONE"}function U1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function N1(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=A1(t),h=R1(t),l=L1(t),d=I1(t),u=U1(t),f=v1(t),_=x1(r),v=s.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Pr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(p=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Li?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),_1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),o=yc(o),o=Mu(o,t),o=yu(o,t),a=yc(a),a=Mu(a,t),a=yu(a,t),o=Su(o),a=Su(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const L=y+p+o,w=y+m+a,T=_u(s,s.VERTEX_SHADER,L),C=_u(s,s.FRAGMENT_SHADER,w);s.attachShader(v,T),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(A){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(C)||"",P=D.trim(),z=k.trim(),b=F.trim();let U=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,C);else{const W=xu(s,T,"vertex"),B=xu(s,C,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+W+`
`+B)}else P!==""?xt("WebGLProgram: Program Info Log:",P):(z===""||b==="")&&(N=!1);N&&(A.diagnostics={runnable:U,programLog:P,vertexShader:{log:z,prefix:p},fragmentShader:{log:b,prefix:m}})}s.deleteShader(T),s.deleteShader(C),M=new qo(s,v),g=M1(s,v)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let g;this.getAttributes=function(){return g===void 0&&I(this),g};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,h1)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=C,this}let F1=0;class O1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new B1(e),t.set(e,i)),i}}class B1{constructor(e){this.id=F1++,this.code=e,this.usedTimes=0}}function k1(n){return n===Ms||n===ta||n===na}function z1(n,e,t,i,s,r){const o=new jc,a=new O1,c=new Set,h=[],l=new Map,d=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function v(M,g,x,A,D,k){const F=A.fog,P=D.geometry,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,b=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=e.get(M.envMap||z,b),N=U&&U.mapping===fa?U.image.height:null,W=f[M.type];M.precision!==null&&(u=i.getMaxPrecision(M.precision),u!==M.precision&&xt("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const B=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ce=B!==void 0?B.length:0;let oe=0;P.morphAttributes.position!==void 0&&(oe=1),P.morphAttributes.normal!==void 0&&(oe=2),P.morphAttributes.color!==void 0&&(oe=3);let De,Fe,qe,X;if(W){const Gt=Yn[W];De=Gt.vertexShader,Fe=Gt.fragmentShader}else{De=M.vertexShader,Fe=M.fragmentShader;const Gt=a.getVertexShaderStage(M),Pt=a.getFragmentShaderStage(M);a.update(M,Gt,Pt),qe=Gt.id,X=Pt.id}const Z=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ze=D.isInstancedMesh===!0,Ue=D.isBatchedMesh===!0,gt=!!M.map,Vt=!!M.matcap,dt=!!U,ht=!!M.aoMap,Dt=!!M.lightMap,bt=!!M.bumpMap&&M.wireframe===!1,$t=!!M.normalMap,tn=!!M.displacementMap,Xt=!!M.emissiveMap,zt=!!M.metalnessMap,jt=!!M.roughnessMap,J=M.anisotropy>0,dn=M.clearcoat>0,mt=M.dispersion>0,H=M.retroreflectivity>0,S=M.iridescence>0,te=M.sheen>0,le=M.transmission>0,ue=J&&!!M.anisotropyMap,Re=dn&&!!M.clearcoatMap,Pe=dn&&!!M.clearcoatNormalMap,fe=dn&&!!M.clearcoatRoughnessMap,pe=S&&!!M.iridescenceMap,Se=S&&!!M.iridescenceThicknessMap,Qe=te&&!!M.sheenColorMap,Oe=te&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,je=!!M.specularColorMap,ct=!!M.specularIntensityMap,Mt=le&&!!M.transmissionMap,j=le&&!!M.thicknessMap,Be=!!M.gradientMap,me=!!M.alphaMap,ke=M.alphaTest>0,Ge=!!M.alphaHash,xe=!!M.extensions;let at=Li;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(at=n.toneMapping);const Ye={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:Fe,defines:M.defines,customVertexShaderID:qe,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Ue,batchingColor:Ue&&D._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&D.instanceColor!==null,instancingMorph:Ze&&D.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:gt,matcap:Vt,envMap:dt,envMapMode:dt&&U.mapping,envMapCubeUVHeight:N,aoMap:ht,lightMap:Dt,bumpMap:bt,normalMap:$t,displacementMap:tn,emissiveMap:Xt,normalMapObjectSpace:$t&&M.normalMapType===jp,normalMapTangentSpace:$t&&M.normalMapType===_c,packedNormalMap:$t&&M.normalMapType===_c&&k1(M.normalMap.format),metalnessMap:zt,roughnessMap:jt,anisotropy:J,anisotropyMap:ue,clearcoat:dn,clearcoatMap:Re,clearcoatNormalMap:Pe,clearcoatRoughnessMap:fe,dispersion:mt,retroreflection:H,iridescence:S,iridescenceMap:pe,iridescenceThicknessMap:Se,sheen:te,sheenColorMap:Qe,sheenRoughnessMap:Oe,specularMap:Ee,specularColorMap:je,specularIntensityMap:ct,transmission:le,transmissionMap:Mt,thicknessMap:j,gradientMap:Be,opaque:M.transparent===!1&&M.blending===Ir&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:ke,alphaHash:Ge,combine:M.combine,mapUv:gt&&_(M.map.channel),aoMapUv:ht&&_(M.aoMap.channel),lightMapUv:Dt&&_(M.lightMap.channel),bumpMapUv:bt&&_(M.bumpMap.channel),normalMapUv:$t&&_(M.normalMap.channel),displacementMapUv:tn&&_(M.displacementMap.channel),emissiveMapUv:Xt&&_(M.emissiveMap.channel),metalnessMapUv:zt&&_(M.metalnessMap.channel),roughnessMapUv:jt&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:Re&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(M.sheenRoughnessMap.channel),specularMapUv:Ee&&_(M.specularMap.channel),specularColorMapUv:je&&_(M.specularColorMap.channel),specularIntensityMapUv:ct&&_(M.specularIntensityMap.channel),transmissionMapUv:Mt&&_(M.transmissionMap.channel),thicknessMapUv:j&&_(M.thicknessMap.channel),alphaMapUv:me&&_(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&($t||J),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(gt||me),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&$t===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:oe,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:gt&&M.map.isVideoTexture===!0&&It.getTransfer(M.map.colorSpace)===Wt,decodeVideoTextureEmissive:Xt&&M.emissiveMap.isVideoTexture===!0&&It.getTransfer(M.emissiveMap.colorSpace)===Wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ai,flipSided:M.side===Zn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function p(M){const g=[];if(M.shaderID?g.push(M.shaderID):(g.push(M.customVertexShaderID),g.push(M.customFragmentShaderID)),M.defines!==void 0)for(const x in M.defines)g.push(x),g.push(M.defines[x]);return M.isRawShaderMaterial===!1&&(m(g,M),y(g,M),g.push(n.outputColorSpace)),g.push(M.customProgramCacheKey),g.join()}function m(M,g){M.push(g.precision),M.push(g.outputColorSpace),M.push(g.envMapMode),M.push(g.envMapCubeUVHeight),M.push(g.mapUv),M.push(g.alphaMapUv),M.push(g.lightMapUv),M.push(g.aoMapUv),M.push(g.bumpMapUv),M.push(g.normalMapUv),M.push(g.displacementMapUv),M.push(g.emissiveMapUv),M.push(g.metalnessMapUv),M.push(g.roughnessMapUv),M.push(g.anisotropyMapUv),M.push(g.clearcoatMapUv),M.push(g.clearcoatNormalMapUv),M.push(g.clearcoatRoughnessMapUv),M.push(g.iridescenceMapUv),M.push(g.iridescenceThicknessMapUv),M.push(g.sheenColorMapUv),M.push(g.sheenRoughnessMapUv),M.push(g.specularMapUv),M.push(g.specularColorMapUv),M.push(g.specularIntensityMapUv),M.push(g.transmissionMapUv),M.push(g.thicknessMapUv),M.push(g.combine),M.push(g.fogExp2),M.push(g.sizeAttenuation),M.push(g.morphTargetsCount),M.push(g.morphAttributeCount),M.push(g.numSunLights),M.push(g.numDirLights),M.push(g.numPointLights),M.push(g.numSpotLights),M.push(g.numSpotLightMaps),M.push(g.numHemiLights),M.push(g.numRectAreaLights),M.push(g.numSunLightShadows),M.push(g.numDirLightShadows),M.push(g.numPointLightShadows),M.push(g.numSpotLightShadows),M.push(g.numSpotLightShadowsWithMaps),M.push(g.numLightProbes),M.push(g.shadowMapType),M.push(g.toneMapping),M.push(g.numClippingPlanes),M.push(g.numClipIntersection),M.push(g.depthPacking)}function y(M,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function L(M){const g=f[M.type];let x;if(g){const A=Yn[g];x=ys.clone(A.uniforms)}else x=M.uniforms;return x}function w(M,g){let x=l.get(g);return x!==void 0?++x.usedTimes:(x=new N1(n,g,M,s),h.push(x),l.set(g,x)),x}function T(M){if(--M.usedTimes===0){const g=h.indexOf(M);h[g]=h[h.length-1],h.pop(),l.delete(M.cacheKey),M.destroy()}}function C(M){a.remove(M)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:L,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function H1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function G1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Eu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,_,v,p,m){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:_,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=_,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function c(u,f,_,v,p,m,y){y.reversedDepth===!0&&(p=-p);const L=a(u,f,_,v,p,m);_.transmission>0?i.push(L):_.transparent===!0?s.push(L):t.push(L)}function h(u,f,_,v,p,m){const y=a(u,f,_,v,p,m);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function l(u,f){t.length>1&&t.sort(u||G1),i.length>1&&i.sort(f||wu),s.length>1&&s.sort(f||wu)}function d(){for(let u=e,f=n.length;u<f;u++){const _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:d,sort:l}}function V1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Eu,n.set(i,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function W1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Je};break;case"SpotLight":t={position:new $,direction:new $,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function $1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let X1=0;function q1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y1(n){const e=new W1,t=$1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new $);const s=new $,r=new en,o=new en;function a(h){let l=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,_=0,v=0,p=0,m=0,y=0,L=0,w=0,T=0,C=0,I=0,M=0,g=0,x=0;h.sort(q1);for(let D=0,k=h.length;D<k;D++){const F=h[D],P=F.color,z=F.intensity,b=F.distance;let U=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ms?U=F.shadow.map.texture:U=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)l+=P.r*z,d+=P.g*z,u+=P.b*z;else if(F.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(F.sh.coefficients[N],z);x++}else if(F.isSunLight){const N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const W=F.shadow,B=t.get(F);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=B,i.sunShadowMap[_]=U;const ce=W.getViewportCount();for(let oe=0;oe<ce;oe++)i.sunShadowMatrix[v+oe]=W.getMatrix(oe),i.sunShadowCascade[v+oe]=W._cascadeData[oe];v+=ce,_++}i.sun[f]=N,f++}else if(F.isDirectionalLight){const N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const W=F.shadow,B=t.get(F);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=F.shadow.matrix,T++}i.directional[p]=N,p++}else if(F.isSpotLight){const N=e.get(F);N.position.setFromMatrixPosition(F.matrixWorld),N.color.copy(P).multiplyScalar(z),N.distance=b,N.coneCos=Math.cos(F.angle),N.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),N.decay=F.decay,i.spot[y]=N;const W=F.shadow;if(F.map&&(i.spotLightMap[M]=F.map,M++,W.updateMatrices(F),F.castShadow&&g++),i.spotLightMatrix[y]=W.matrix,F.castShadow){const B=t.get(F);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.spotShadow[y]=B,i.spotShadowMap[y]=U,I++}y++}else if(F.isRectAreaLight){const N=e.get(F);N.color.copy(P).multiplyScalar(z),N.halfWidth.set(F.width*.5,0,0),N.halfHeight.set(0,F.height*.5,0),i.rectArea[L]=N,L++}else if(F.isPointLight){const N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),N.distance=F.distance,N.decay=F.decay,F.castShadow){const W=F.shadow,B=t.get(F);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=F.shadow.matrix,C++}i.point[m]=N,m++}else if(F.isHemisphereLight){const N=e.get(F);N.skyColor.copy(F.color).multiplyScalar(z),N.groundColor.copy(F.groundColor).multiplyScalar(z),i.hemi[w]=N,w++}}L>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;const A=i.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==L||A.hemiLength!==w||A.numSunShadows!==_||A.numDirectionalShadows!==T||A.numPointShadows!==C||A.numSpotShadows!==I||A.numSpotMaps!==M||A.numLightProbes!==x)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=L,i.point.length=m,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+M-g,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=g,i.numLightProbes=x,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=y,A.rectAreaLength=L,A.hemiLength=w,A.numSunShadows=_,A.numDirectionalShadows=T,A.numPointShadows=C,A.numSpotShadows=I,A.numSpotMaps=M,A.numLightProbes=x,i.version=X1++)}function c(h,l){let d=0,u=0,f=0,_=0,v=0,p=0;const m=l.matrixWorldInverse;for(let y=0,L=h.length;y<L;y++){const w=h[y];if(w.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),d++}else if(w.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(w.isSpotLight){const T=i.spot[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(w.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function Tu(n){const e=new Y1(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function c(u){s.push(u)}function h(){e.setup(t)}function l(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function K1(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Tu(n),e.set(s,[a])):r>=o.length?(a=new Tu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`,j1=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Q1=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Au=new en,Mr=new $,al=new $;function ex(n,e,t){let i=new Qc;const s=new st,r=new st,o=new Jt,a=new tm,c=new nm,h={},l=t.maxTextureSize,d={[vs]:Zn,[Zn]:vs,[ai]:ai},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Z1,fragmentShader:J1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new un;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ut(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(C,I,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===Rp&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const g=n.getRenderTarget(),x=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=m!==this.type;k&&I.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=C.length;F<P;F++){const z=C[F],b=z.shadow;if(b===void 0){xt("WebGLShadowMap:",z,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);const U=b.getFrameExtents();s.multiply(U),r.copy(b.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/U.x),s.x=r.x*U.x,b.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/U.y),s.y=r.y*U.y,b.mapSize.y=r.y));const N=n.state.buffers.depth.getReversed();if(b.camera._reversedDepth=N,b.map===null||k===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===Rr){if(z.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Ln(s.x,s.y,{format:Ms,type:Fn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),b.map.texture.name=z.name+".shadowMap",b.map.depthTexture=new $r(s.x,s.y,Ai),b.map.depthTexture.name=z.name+".shadowMapDepth",b.map.depthTexture.format=Wi,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Rn,b.map.depthTexture.magFilter=Rn}else z.isPointLight?(b.map=new cf(s.x),b.map.depthTexture=new Z0(s.x,Di)):(b.map=new Ln(s.x,s.y),b.map.depthTexture=new $r(s.x,s.y,Di)),b.map.depthTexture.name=z.name+".shadowMap",b.map.depthTexture.format=Wi,this.type===Dr?(b.map.depthTexture.compareFunction=N?Kc:Yc,b.map.depthTexture.minFilter=_n,b.map.depthTexture.magFilter=_n):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Rn,b.map.depthTexture.magFilter=Rn);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);const W=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();z.isPointLight!==!0&&b.updateMatrices(z,M);for(let B=0;B<W;B++){const ce=b.getCamera(B);if(z.isPointLight){const oe=b.camera,De=b.matrix,Fe=z.distance||oe.far;Fe!==oe.far&&(oe.far=Fe,oe.updateProjectionMatrix()),Mr.setFromMatrixPosition(z.matrixWorld),oe.position.copy(Mr),al.copy(oe.position),al.add(j1[B]),oe.up.copy(Q1[B]),oe.lookAt(al),oe.updateMatrixWorld(),De.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Au.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Au,oe.coordinateSystem,oe.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)n.setRenderTarget(b.map,B),n.clear();else{B===0&&(n.setRenderTarget(b.map),n.clear());const oe=b.getViewport(B);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),D.viewport(o)}i=b.getFrustum(B),w(I,M,ce,z,this.type)}b.isPointLightShadow!==!0&&this.type===Rr&&y(b,M),b.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(g,x,A)};function y(C,I){const M=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Ln(s.x,s.y,{format:Ms,type:Fn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,M,u,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,M,f,v,null)}function L(C,I,M,g){let x=null;const A=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)x=A;else if(x=M.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const D=x.uuid,k=I.uuid;let F=h[D];F===void 0&&(F={},h[D]=F);let P=F[k];P===void 0&&(P=x.clone(),F[k]=P,I.addEventListener("dispose",T)),x=P}if(x.visible=I.visible,x.wireframe=I.wireframe,g===Rr?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:d[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,M.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=n.properties.get(x);D.light=M}return x}function w(C,I,M,g,x){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Rr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);const k=e.update(C),F=C.material;if(Array.isArray(F)){const P=k.groups;for(let z=0,b=P.length;z<b;z++){const U=P[z],N=F[U.materialIndex];if(N&&N.visible){const W=L(C,N,g,x);C.onBeforeShadow(n,C,I,M,k,W,U),n.renderBufferDirect(M,null,k,W,C,U),C.onAfterShadow(n,C,I,M,k,W,U)}}}else if(F.visible){const P=L(C,F,g,x);C.onBeforeShadow(n,C,I,M,k,P,null),n.renderBufferDirect(M,null,k,P,C,null),C.onAfterShadow(n,C,I,M,k,P,null)}}const D=C.children;for(let k=0,F=D.length;k<F;k++)w(D[k],I,M,g,x)}function T(C){C.target.removeEventListener("dispose",T);for(const M in h){const g=h[M],x=C.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}function tx(n,e){function t(){let j=!1;const Be=new Jt;let me=null;const ke=new Jt(0,0,0,0);return{setMask:function(Ge){me!==Ge&&!j&&(n.colorMask(Ge,Ge,Ge,Ge),me=Ge)},setLocked:function(Ge){j=Ge},setClear:function(Ge,xe,at,Ye,Gt){Gt===!0&&(Ge*=Ye,xe*=Ye,at*=Ye),Be.set(Ge,xe,at,Ye),ke.equals(Be)===!1&&(n.clearColor(Ge,xe,at,Ye),ke.copy(Be))},reset:function(){j=!1,me=null,ke.set(-1,0,0,0)}}}function i(){let j=!1,Be=!1,me=null,ke=null,Ge=null;return{setReversed:function(xe){if(Be!==xe){const at=e.get("EXT_clip_control");xe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),Be=xe;const Ye=Ge;Ge=null,this.setClear(Ye)}},getReversed:function(){return Be},setTest:function(xe){xe?Z(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(xe){me!==xe&&!j&&(n.depthMask(xe),me=xe)},setFunc:function(xe){if(Be&&(xe=c0[xe]),ke!==xe){switch(xe){case Il:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=xe}},setLocked:function(xe){j=xe},setClear:function(xe){Ge!==xe&&(Ge=xe,Be&&(xe=1-xe),n.clearDepth(xe))},reset:function(){j=!1,me=null,ke=null,Ge=null,Be=!1}}}function s(){let j=!1,Be=null,me=null,ke=null,Ge=null,xe=null,at=null,Ye=null,Gt=null;return{setTest:function(Pt){j||(Pt?Z(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Pt){Be!==Pt&&!j&&(n.stencilMask(Pt),Be=Pt)},setFunc:function(Pt,cn,Bn){(me!==Pt||ke!==cn||Ge!==Bn)&&(n.stencilFunc(Pt,cn,Bn),me=Pt,ke=cn,Ge=Bn)},setOp:function(Pt,cn,Bn){(xe!==Pt||at!==cn||Ye!==Bn)&&(n.stencilOp(Pt,cn,Bn),xe=Pt,at=cn,Ye=Bn)},setLocked:function(Pt){j=Pt},setClear:function(Pt){Gt!==Pt&&(n.clearStencil(Pt),Gt=Pt)},reset:function(){j=!1,Be=null,me=null,ke=null,Ge=null,xe=null,at=null,Ye=null,Gt=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,h=new WeakMap;let l={},d={},u={},f=new WeakMap,_=[],v=null,p=!1,m=null,y=null,L=null,w=null,T=null,C=null,I=null,M=new Je(0,0,0),g=0,x=!1,A=null,D=null,k=null,F=null,P=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,U=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),b=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),b=U>=2);let W=null,B={};const ce=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),De=new Jt().fromArray(ce),Fe=new Jt().fromArray(oe);function qe(j,Be,me,ke){const Ge=new Uint8Array(4),xe=n.createTexture();n.bindTexture(j,xe),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<me;at++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(Be+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return xe}const X={};X[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(zr),bt(!1),$t(Th),Z(n.CULL_FACE),ht(Pi);function Z(j){l[j]!==!0&&(n.enable(j),l[j]=!0)}function Ae(j){l[j]!==!1&&(n.disable(j),l[j]=!1)}function Ze(j,Be){return u[j]!==Be?(n.bindFramebuffer(j,Be),u[j]=Be,j===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Be),j===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ue(j,Be){let me=_,ke=!1;if(j){me=f.get(Be),me===void 0&&(me=[],f.set(Be,me));const Ge=j.textures;if(me.length!==Ge.length||me[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,at=Ge.length;xe<at;xe++)me[xe]=n.COLOR_ATTACHMENT0+xe;me.length=Ge.length,ke=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,ke=!0);ke&&n.drawBuffers(me)}function gt(j){return v!==j?(n.useProgram(j),v=j,!0):!1}const Vt={[Ks]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};Vt[Ip]=n.MIN,Vt[Up]=n.MAX;const dt={[Np]:n.ZERO,[Fp]:n.ONE,[Op]:n.SRC_COLOR,[Id]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[Ud]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[Xp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(j,Be,me,ke,Ge,xe,at,Ye,Gt,Pt){if(j===Pi){p===!0&&(Ae(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),j!==Pp){if(j!==m||Pt!==x){if((y!==Ks||T!==Ks)&&(n.blendEquation(n.FUNC_ADD),y=Ks,T=Ks),Pt)switch(j){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qo:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",j);break}else switch(j){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ah:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",j);break}L=null,w=null,C=null,I=null,M.set(0,0,0),g=0,m=j,x=Pt}return}Ge=Ge||Be,xe=xe||me,at=at||ke,(Be!==y||Ge!==T)&&(n.blendEquationSeparate(Vt[Be],Vt[Ge]),y=Be,T=Ge),(me!==L||ke!==w||xe!==C||at!==I)&&(n.blendFuncSeparate(dt[me],dt[ke],dt[xe],dt[at]),L=me,w=ke,C=xe,I=at),(Ye.equals(M)===!1||Gt!==g)&&(n.blendColor(Ye.r,Ye.g,Ye.b,Gt),M.copy(Ye),g=Gt),m=j,x=!1}function Dt(j,Be){j.side===ai?Ae(n.CULL_FACE):Z(n.CULL_FACE);let me=j.side===Zn;Be&&(me=!me),bt(me),j.blending===Ir&&j.transparent===!1?ht(Pi):ht(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const ke=j.stencilWrite;a.setTest(ke),ke&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Xt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(j){A!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),A=j)}function $t(j){j!==Ap?(Z(n.CULL_FACE),j!==D&&(j===Th?n.cullFace(n.BACK):j===Cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),D=j}function tn(j){j!==k&&(b&&n.lineWidth(j),k=j)}function Xt(j,Be,me){j?(Z(n.POLYGON_OFFSET_FILL),(F!==Be||P!==me)&&(F=Be,P=me,o.getReversed()&&(Be=-Be),n.polygonOffset(Be,me))):Ae(n.POLYGON_OFFSET_FILL)}function zt(j){j?Z(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function jt(j){j===void 0&&(j=n.TEXTURE0+z-1),W!==j&&(n.activeTexture(j),W=j)}function J(j,Be,me){me===void 0&&(W===null?me=n.TEXTURE0+z-1:me=W);let ke=B[me];ke===void 0&&(ke={type:void 0,texture:void 0},B[me]=ke),(ke.type!==j||ke.texture!==Be)&&(W!==me&&(n.activeTexture(me),W=me),n.bindTexture(j,Be||X[j]),ke.type=j,ke.texture=Be)}function dn(){const j=B[W];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function S(){try{n.texSubImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function te(){try{n.texSubImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Re(){try{n.texStorage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Pe(){try{n.texStorage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function fe(){try{n.texImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function pe(){try{n.texImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Se(j){return d[j]!==void 0?d[j]:n.getParameter(j)}function Qe(j,Be){d[j]!==Be&&(n.pixelStorei(j,Be),d[j]=Be)}function Oe(j){De.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),De.copy(j))}function Ee(j){Fe.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Fe.copy(j))}function je(j,Be){let me=h.get(Be);me===void 0&&(me=new WeakMap,h.set(Be,me));let ke=me.get(j);ke===void 0&&(ke=n.getUniformBlockIndex(Be,j.name),me.set(j,ke))}function ct(j,Be){const ke=h.get(Be).get(j);c.get(Be)!==ke&&(n.uniformBlockBinding(Be,ke,j.__bindingPointIndex),c.set(Be,ke))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},d={},W=null,B={},u={},f=new WeakMap,_=[],v=null,p=!1,m=null,y=null,L=null,w=null,T=null,C=null,I=null,M=new Je(0,0,0),g=0,x=!1,A=null,D=null,k=null,F=null,P=null,De.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:Ae,bindFramebuffer:Ze,drawBuffers:Ue,useProgram:gt,setBlending:ht,setMaterial:Dt,setFlipSided:bt,setCullFace:$t,setLineWidth:tn,setPolygonOffset:Xt,setScissorTest:zt,activeTexture:jt,bindTexture:J,unbindTexture:dn,compressedTexImage2D:mt,compressedTexImage3D:H,texImage2D:fe,texImage3D:pe,pixelStorei:Qe,getParameter:Se,updateUBOMapping:je,uniformBlockBinding:ct,texStorage2D:Re,texStorage3D:Pe,texSubImage2D:S,texSubImage3D:te,compressedTexSubImage2D:le,compressedTexSubImage3D:ue,scissor:Oe,viewport:Ee,reset:Mt}}function nx(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,l=new WeakMap,d=new Set;let u;const f=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,S){return _?new OffscreenCanvas(H,S):ra("canvas")}function p(H,S,te){let le=1;const ue=mt(H);if((ue.width>te||ue.height>te)&&(le=te/Math.max(ue.width,ue.height)),le<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){const Re=Math.floor(le*ue.width),Pe=Math.floor(le*ue.height);u===void 0&&(u=v(Re,Pe));const fe=S?v(Re,Pe):u;return fe.width=Re,fe.height=Pe,fe.getContext("2d").drawImage(H,0,0,Re,Pe),xt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Re+"x"+Pe+")."),fe}else return"data"in H&&xt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),H;return H}function m(H){return H.generateMipmaps}function y(H){n.generateMipmap(H)}function L(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(H,S,te,le,ue,Re=!1){if(H!==null){if(n[H]!==void 0)return n[H];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Pe;le&&(Pe=e.get("EXT_texture_norm16"),Pe||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=S;if(S===n.RED&&(te===n.FLOAT&&(fe=n.R32F),te===n.HALF_FLOAT&&(fe=n.R16F),te===n.UNSIGNED_BYTE&&(fe=n.R8),te===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.R16_EXT),te===n.SHORT&&Pe&&(fe=Pe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.R8UI),te===n.UNSIGNED_SHORT&&(fe=n.R16UI),te===n.UNSIGNED_INT&&(fe=n.R32UI),te===n.BYTE&&(fe=n.R8I),te===n.SHORT&&(fe=n.R16I),te===n.INT&&(fe=n.R32I)),S===n.RG&&(te===n.FLOAT&&(fe=n.RG32F),te===n.HALF_FLOAT&&(fe=n.RG16F),te===n.UNSIGNED_BYTE&&(fe=n.RG8),te===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.RG16_EXT),te===n.SHORT&&Pe&&(fe=Pe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.RG8UI),te===n.UNSIGNED_SHORT&&(fe=n.RG16UI),te===n.UNSIGNED_INT&&(fe=n.RG32UI),te===n.BYTE&&(fe=n.RG8I),te===n.SHORT&&(fe=n.RG16I),te===n.INT&&(fe=n.RG32I)),S===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),te===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),te===n.UNSIGNED_INT&&(fe=n.RGB32UI),te===n.BYTE&&(fe=n.RGB8I),te===n.SHORT&&(fe=n.RGB16I),te===n.INT&&(fe=n.RGB32I)),S===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),te===n.UNSIGNED_INT&&(fe=n.RGBA32UI),te===n.BYTE&&(fe=n.RGBA8I),te===n.SHORT&&(fe=n.RGBA16I),te===n.INT&&(fe=n.RGBA32I)),S===n.RGB&&(te===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGB16_EXT),te===n.SHORT&&Pe&&(fe=Pe.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),S===n.RGBA){const pe=Re?sa:It.getTransfer(ue);te===n.FLOAT&&(fe=n.RGBA32F),te===n.HALF_FLOAT&&(fe=n.RGBA16F),te===n.UNSIGNED_BYTE&&(fe=pe===Wt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGBA16_EXT),te===n.SHORT&&Pe&&(fe=Pe.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function T(H,S){let te;return H?S===null||S===Di||S===Gr?te=n.DEPTH24_STENCIL8:S===Ai?te=n.DEPTH32F_STENCIL8:S===Hr&&(te=n.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===Gr?te=n.DEPTH_COMPONENT24:S===Ai?te=n.DEPTH_COMPONENT32F:S===Hr&&(te=n.DEPTH_COMPONENT16),te}function C(H,S){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==Rn&&H.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?S.mipmaps.length:1}function I(H){const S=H.target;S.removeEventListener("dispose",I),g(S),S.isVideoTexture&&l.delete(S),S.isHTMLTexture&&d.delete(S)}function M(H){const S=H.target;S.removeEventListener("dispose",M),A(S)}function g(H){const S=i.get(H);if(S.__webglInit===void 0)return;const te=H.source,le=f.get(te);if(le){const ue=le[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&x(H),Object.keys(le).length===0&&f.delete(te)}i.remove(H)}function x(H){const S=i.get(H);n.deleteTexture(S.__webglTexture);const te=H.source,le=f.get(te);delete le[S.__cacheKey],o.memory.textures--}function A(H){const S=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let ue=0;ue<S.__webglFramebuffer[le].length;ue++)n.deleteFramebuffer(S.__webglFramebuffer[le][ue]);else n.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)n.deleteFramebuffer(S.__webglFramebuffer[le]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const te=H.textures;for(let le=0,ue=te.length;le<ue;le++){const Re=i.get(te[le]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(te[le])}i.remove(H)}let D=0;function k(){D=0}function F(){return D}function P(H){D=H}function z(){const H=D;return H>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,H}function b(H){const S=[];return S.push(H.wrapS),S.push(H.wrapT),S.push(H.wrapR||0),S.push(H.magFilter),S.push(H.minFilter),S.push(H.anisotropy),S.push(H.internalFormat),S.push(H.format),S.push(H.type),S.push(H.generateMipmaps),S.push(H.premultiplyAlpha),S.push(H.flipY),S.push(H.unpackAlignment),S.push(H.colorSpace),S.join()}function U(H,S){const te=i.get(H);if(H.isVideoTexture&&J(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&te.__version!==H.version){const le=H.image;if(le===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(te,H,S);return}}else H.isExternalTexture&&(te.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+S)}function N(H,S){const te=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&te.__version!==H.version){Ae(te,H,S);return}else H.isExternalTexture&&(te.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+S)}function W(H,S){const te=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&te.__version!==H.version){Ae(te,H,S);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+S)}function B(H,S){const te=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&te.__version!==H.version){Ze(te,H,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+S)}const ce={[ea]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},oe={[Rn]:n.NEAREST,[Zp]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},De={[e0]:n.NEVER,[r0]:n.ALWAYS,[t0]:n.LESS,[Yc]:n.LEQUAL,[n0]:n.EQUAL,[Kc]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function Fe(H,S){if(S.type===Ai&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===La||S.magFilter===no||S.magFilter===ps||S.minFilter===_n||S.minFilter===La||S.minFilter===no||S.minFilter===ps)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,ce[S.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,ce[S.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,ce[S.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,oe[S.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,oe[S.minFilter]),S.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rn||S.minFilter!==no&&S.minFilter!==ps||S.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qe(H,S){let te=!1;H.__webglInit===void 0&&(H.__webglInit=!0,S.addEventListener("dispose",I));const le=S.source;let ue=f.get(le);ue===void 0&&(ue={},f.set(le,ue));const Re=b(S);if(Re!==H.__cacheKey){ue[Re]===void 0&&(ue[Re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ue[Re].usedTimes++;const Pe=ue[H.__cacheKey];Pe!==void 0&&(ue[H.__cacheKey].usedTimes--,Pe.usedTimes===0&&x(S)),H.__cacheKey=Re,H.__webglTexture=ue[Re].texture}return te}function X(H,S,te){return Math.floor(Math.floor(H/te)/S)}function Z(H,S,te,le){const Re=H.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,te,le,S.data);else{Re.sort((Qe,Oe)=>Qe.start-Oe.start);let Pe=0;for(let Qe=1;Qe<Re.length;Qe++){const Oe=Re[Pe],Ee=Re[Qe],je=Oe.start+Oe.count,ct=X(Ee.start,S.width,4),Mt=X(Oe.start,S.width,4);Ee.start<=je+1&&ct===Mt&&X(Ee.start+Ee.count-1,S.width,4)===ct?Oe.count=Math.max(Oe.count,Ee.start+Ee.count-Oe.start):(++Pe,Re[Pe]=Ee)}Re.length=Pe+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Qe=0,Oe=Re.length;Qe<Oe;Qe++){const Ee=Re[Qe],je=Math.floor(Ee.start/4),ct=Math.ceil(Ee.count/4),Mt=je%S.width,j=Math.floor(je/S.width),Be=ct,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,Mt,j,Be,me,te,le,S.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function Ae(H,S,te){let le=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(le=n.TEXTURE_3D);const ue=qe(H,S),Re=S.source;t.bindTexture(le,H.__webglTexture,n.TEXTURE0+te);const Pe=i.get(Re);if(Re.version!==Pe.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const me=It.getPrimaries(It.workingColorSpace),ke=S.colorSpace===ns?null:It.getPrimaries(S.colorSpace),Ge=S.colorSpace===ns||me===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let pe=p(S.image,!1,s.maxTextureSize);pe=dn(S,pe);const Se=r.convert(S.format,S.colorSpace),Qe=r.convert(S.type);let Oe=w(S.internalFormat,Se,Qe,S.normalized,S.colorSpace,S.isVideoTexture);Fe(le,S);let Ee;const je=S.mipmaps,ct=S.isVideoTexture!==!0,Mt=Pe.__version===void 0||ue===!0,j=Re.dataReady,Be=C(S,pe);if(S.isDepthTexture)Oe=T(S.format===ms,S.type),Mt&&(ct?t.texStorage2D(n.TEXTURE_2D,1,Oe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Se,Qe,null));else if(S.isDataTexture)if(je.length>0){ct&&Mt&&t.texStorage2D(n.TEXTURE_2D,Be,Oe,je[0].width,je[0].height);for(let me=0,ke=je.length;me<ke;me++)Ee=je[me],ct?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Se,Qe,Ee.data):t.texImage2D(n.TEXTURE_2D,me,Oe,Ee.width,Ee.height,0,Se,Qe,Ee.data);S.generateMipmaps=!1}else ct?(Mt&&t.texStorage2D(n.TEXTURE_2D,Be,Oe,pe.width,pe.height),j&&Z(S,pe,Se,Qe)):t.texImage2D(n.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Se,Qe,pe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ct&&Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Oe,je[0].width,je[0].height,pe.depth);for(let me=0,ke=je.length;me<ke;me++)if(Ee=je[me],S.format!==gi)if(Se!==null)if(ct){if(j)if(S.layerUpdates.size>0){const Ge=ru(Ee.width,Ee.height,S.format,S.type);for(const xe of S.layerUpdates){const at=Ee.data.subarray(xe*Ge/Ee.data.BYTES_PER_ELEMENT,(xe+1)*Ge/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,xe,Ee.width,Ee.height,1,Se,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Ee.width,Ee.height,pe.depth,Se,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Oe,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Ee.width,Ee.height,pe.depth,Se,Qe,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Oe,Ee.width,Ee.height,pe.depth,0,Se,Qe,Ee.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ct&&Mt&&t.texStorage2D(n.TEXTURE_2D,Be,Oe,je[0].width,je[0].height);for(let me=0,ke=je.length;me<ke;me++)Ee=je[me],S.format!==gi?Se!==null?ct?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Oe,Ee.width,Ee.height,0,Ee.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Se,Qe,Ee.data):t.texImage2D(n.TEXTURE_2D,me,Oe,Ee.width,Ee.height,0,Se,Qe,Ee.data)}else if(S.isDataArrayTexture)if(ct){if(Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Oe,pe.width,pe.height,pe.depth),j)if(S.layerUpdates.size>0){const me=ru(pe.width,pe.height,S.format,S.type);for(const ke of S.layerUpdates){const Ge=pe.data.subarray(ke*me/pe.data.BYTES_PER_ELEMENT,(ke+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,pe.width,pe.height,1,Se,Qe,Ge)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Se,Qe,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,pe.width,pe.height,pe.depth,0,Se,Qe,pe.data);else if(S.isData3DTexture)ct?(Mt&&t.texStorage3D(n.TEXTURE_3D,Be,Oe,pe.width,pe.height,pe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Se,Qe,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,pe.width,pe.height,pe.depth,0,Se,Qe,pe.data);else if(S.isFramebufferTexture){if(Mt)if(ct)t.texStorage2D(n.TEXTURE_2D,Be,Oe,pe.width,pe.height);else{let me=pe.width,ke=pe.height;for(let Ge=0;Ge<Be;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Oe,me,ke,0,Se,Qe,null),me>>=1,ke>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),pe.parentNode!==me){me.appendChild(pe),d.add(S),me.onpaint=ke=>{const Ge=ke.changedElements;for(const xe of d)Ge.includes(xe.image)&&(xe.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{const Ge=n.RGBA,xe=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,xe,at,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(je.length>0){if(ct&&Mt){const me=mt(je[0]);t.texStorage2D(n.TEXTURE_2D,Be,Oe,me.width,me.height)}for(let me=0,ke=je.length;me<ke;me++)Ee=je[me],ct?j&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Se,Qe,Ee):t.texImage2D(n.TEXTURE_2D,me,Oe,Se,Qe,Ee);S.generateMipmaps=!1}else if(ct){if(Mt){const me=mt(pe);t.texStorage2D(n.TEXTURE_2D,Be,Oe,me.width,me.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Qe,pe)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Se,Qe,pe);m(S)&&y(le),Pe.__version=Re.version,S.onUpdate&&S.onUpdate(S)}H.__version=S.version}function Ze(H,S,te){if(S.image.length!==6)return;const le=qe(H,S),ue=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+te);const Re=i.get(ue);if(ue.version!==Re.__version||le===!0){t.activeTexture(n.TEXTURE0+te);const Pe=It.getPrimaries(It.workingColorSpace),fe=S.colorSpace===ns?null:It.getPrimaries(S.colorSpace),pe=S.colorSpace===ns||Pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Se=S.isCompressedTexture||S.image[0].isCompressedTexture,Qe=S.image[0]&&S.image[0].isDataTexture,Oe=[];for(let xe=0;xe<6;xe++)!Se&&!Qe?Oe[xe]=p(S.image[xe],!0,s.maxCubemapSize):Oe[xe]=Qe?S.image[xe].image:S.image[xe],Oe[xe]=dn(S,Oe[xe]);const Ee=Oe[0],je=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),Mt=w(S.internalFormat,je,ct,S.normalized,S.colorSpace),j=S.isVideoTexture!==!0,Be=Re.__version===void 0||le===!0,me=ue.dataReady;let ke=C(S,Ee);Fe(n.TEXTURE_CUBE_MAP,S);let Ge;if(Se){j&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Mt,Ee.width,Ee.height);for(let xe=0;xe<6;xe++){Ge=Oe[xe].mipmaps;for(let at=0;at<Ge.length;at++){const Ye=Ge[at];S.format!==gi?je!==null?j?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,0,0,Ye.width,Ye.height,je,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,Mt,Ye.width,Ye.height,0,Ye.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,0,0,Ye.width,Ye.height,je,ct,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at,Mt,Ye.width,Ye.height,0,je,ct,Ye.data)}}}else{if(Ge=S.mipmaps,j&&Be){Ge.length>0&&ke++;const xe=mt(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Mt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Qe){j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Oe[xe].width,Oe[xe].height,je,ct,Oe[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Mt,Oe[xe].width,Oe[xe].height,0,je,ct,Oe[xe].data);for(let at=0;at<Ge.length;at++){const Gt=Ge[at].image[xe].image;j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,0,0,Gt.width,Gt.height,je,ct,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,Mt,Gt.width,Gt.height,0,je,ct,Gt.data)}}else{j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,je,ct,Oe[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Mt,je,ct,Oe[xe]);for(let at=0;at<Ge.length;at++){const Ye=Ge[at];j?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,0,0,je,ct,Ye.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,at+1,Mt,je,ct,Ye.image[xe])}}}m(S)&&y(n.TEXTURE_CUBE_MAP),Re.__version=ue.version,S.onUpdate&&S.onUpdate(S)}H.__version=S.version}function Ue(H,S,te,le,ue,Re){const Pe=r.convert(te.format,te.colorSpace),fe=r.convert(te.type),pe=w(te.internalFormat,Pe,fe,te.normalized,te.colorSpace),Se=i.get(S),Qe=i.get(te);if(Qe.__renderTarget=S,!Se.__hasExternalTextures){const Oe=Math.max(1,S.width>>Re),Ee=Math.max(1,S.height>>Re);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Re,pe,Oe,Ee,S.depth,0,Pe,fe,null):t.texImage2D(ue,Re,pe,Oe,Ee,0,Pe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),jt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ue,Qe.__webglTexture,0,zt(S)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ue,Qe.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(H,S,te){if(n.bindRenderbuffer(n.RENDERBUFFER,H),S.depthBuffer){const le=S.depthTexture,ue=le&&le.isDepthTexture?le.type:null,Re=T(S.stencilBuffer,ue),Pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;jt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(S),Re,S.width,S.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(S),Re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Re,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,H)}else{const le=S.textures;for(let ue=0;ue<le.length;ue++){const Re=le[ue],Pe=r.convert(Re.format,Re.colorSpace),fe=r.convert(Re.type),pe=w(Re.internalFormat,Pe,fe,Re.normalized,Re.colorSpace);jt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(S),pe,S.width,S.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(S),pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(H,S,te){const le=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(S.depthTexture);if(ue.__renderTarget=S,(!ue.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),le){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,S.depthTexture.addEventListener("dispose",I)),ue.__webglTexture===void 0){ue.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,S.depthTexture);const Se=r.convert(S.depthTexture.format),Qe=r.convert(S.depthTexture.type);let Oe;S.depthTexture.format===Wi?Oe=n.DEPTH_COMPONENT24:S.depthTexture.format===ms&&(Oe=n.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Oe,S.width,S.height,0,Se,Qe,null)}}else U(S.depthTexture,0);const Re=ue.__webglTexture,Pe=zt(S),fe=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,pe=S.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Wi)jt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,Re,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,Re,0);else if(S.depthTexture.format===ms)jt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,Re,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(H){const S=i.get(H),te=H.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==H.depthTexture){const le=H.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),le){const ue=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,le.removeEventListener("dispose",ue)};le.addEventListener("dispose",ue),S.__depthDisposeCallback=ue}S.__boundDepthTexture=le}if(H.depthTexture&&!S.__autoAllocateDepthBuffer)if(te)for(let le=0;le<6;le++)Vt(S.__webglFramebuffer[le],H,le);else{const le=H.texture.mipmaps;le&&le.length>0?Vt(S.__webglFramebuffer[0],H,0):Vt(S.__webglFramebuffer,H,0)}else if(te){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]===void 0)S.__webglDepthbuffer[le]=n.createRenderbuffer(),gt(S.__webglDepthbuffer[le],H,!1);else{const ue=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=S.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Re)}}else{const le=H.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),gt(S.__webglDepthbuffer,H,!1);else{const ue=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Re)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(H,S,te){const le=i.get(H);S!==void 0&&Ue(le.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&dt(H)}function Dt(H){const S=H.texture,te=i.get(H),le=i.get(S);H.addEventListener("dispose",M);const ue=H.textures,Re=H.isWebGLCubeRenderTarget===!0,Pe=ue.length>1;if(Pe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=S.version,o.memory.textures++),Re){te.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){te.__webglFramebuffer[fe]=[];for(let pe=0;pe<S.mipmaps.length;pe++)te.__webglFramebuffer[fe][pe]=n.createFramebuffer()}else te.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){te.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)te.__webglFramebuffer[fe]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let fe=0,pe=ue.length;fe<pe;fe++){const Se=i.get(ue[fe]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&jt(H)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){const pe=ue[fe];te.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[fe]);const Se=r.convert(pe.format,pe.colorSpace),Qe=r.convert(pe.type),Oe=w(pe.internalFormat,Se,Qe,pe.normalized,pe.colorSpace,H.isXRRenderTarget===!0),Ee=zt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Oe,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,te.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(te.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)Ue(te.__webglFramebuffer[fe][pe],H,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else Ue(te.__webglFramebuffer[fe],H,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,pe=ue.length;fe<pe;fe++){const Se=ue[fe],Qe=i.get(Se);let Oe=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Oe=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Qe.__webglTexture),Fe(Oe,Se),Ue(te.__webglFramebuffer,H,Se,n.COLOR_ATTACHMENT0+fe,Oe,0),m(Se)&&y(Oe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(fe=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,le.__webglTexture),Fe(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)Ue(te.__webglFramebuffer[pe],H,S,n.COLOR_ATTACHMENT0,fe,pe);else Ue(te.__webglFramebuffer,H,S,n.COLOR_ATTACHMENT0,fe,0);m(S)&&y(fe),t.unbindTexture()}H.depthBuffer&&dt(H)}function bt(H){const S=H.textures;for(let te=0,le=S.length;te<le;te++){const ue=S[te];if(m(ue)){const Re=L(H),Pe=i.get(ue).__webglTexture;t.bindTexture(Re,Pe),y(Re),t.unbindTexture()}}}const $t=[],tn=[];function Xt(H){if(H.samples>0){if(jt(H)===!1){const S=H.textures,te=H.width,le=H.height;let ue=n.COLOR_BUFFER_BIT;const Re=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(H),fe=S.length>1;if(fe)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const pe=H.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);const Qe=i.get(S[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,te,le,0,0,te,le,ue,n.NEAREST),c===!0&&($t.length=0,tn.length=0,$t.push(n.COLOR_ATTACHMENT0+Se),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&($t.push(Re),tn.push(Re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);const Qe=i.get(S[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){const S=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function zt(H){return Math.min(s.maxSamples,H.samples)}function jt(H){const S=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function J(H){const S=o.render.frame;l.get(H)!==S&&(l.set(H,S),H.update())}function dn(H,S){const te=H.colorSpace,le=H.format,ue=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||te!==ia&&te!==ns&&(It.getTransfer(te)===Wt?(le!==gi||ue!==ni)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",te)),S}function mt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(h.width=H.naturalWidth||H.width,h.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(h.width=H.displayWidth,h.height=H.displayHeight):(h.width=H.width,h.height=H.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.getTextureUnits=F,this.setTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=ht,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=jt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ix(n,e){function t(i,s=ns){let r;const o=It.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===Gd)return n.RGB;if(i===gi)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Vd)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===Xc)return n.RG_INTEGER;if(i===qc)return n.RGBA_INTEGER;if(i===Vo||i===Wo||i===$o||i===Xo)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hl||i===Gl||i===Vl||i===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Xl||i===ql||i===Yl||i===Kl||i===ta||i===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Xl)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ql)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yl)return r.COMPRESSED_R11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return r.COMPRESSED_RG11_EAC;if(i===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jl||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===dc||i===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===na||i===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ef(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ax extends Ss{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,d=null,u=null,f=null,_=null;const v=typeof XRWebGLBinding<"u",p=new ox,m={},y=t.getContextAttributes();let L=null,w=null;const T=[],C=[],I=new st;let M=null,g=null;const x=new qn;x.viewport=new Jt;const A=new qn;A.viewport=new Jt;const D=[x,A],k=new cm;let F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=T[X];return Z===void 0&&(Z=new Ba,T[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=T[X];return Z===void 0&&(Z=new Ba,T[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=T[X];return Z===void 0&&(Z=new Ba,T[X]=Z),Z.getHandSpace()};function z(X){const Z=C.indexOf(X.inputSource);if(Z===-1)return;const Ae=T[Z];Ae!==void 0&&(Ae.update(X.inputSource,X.frame,h||o),Ae.dispatchEvent({type:X.type,data:X.inputSource}))}function b(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",U);for(let X=0;X<T.length;X++){const Z=C[X];Z!==null&&(C[X]=null,T[X].disconnect(Z))}F=null,P=null,p.reset();for(const X in m)delete m[X];if(e.setRenderTarget(L),f=null,u=null,d=null,s=null,w=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(I.width,I.height,!1),g!==null){const X=g.camera;X.fov=g.fov,X.zoom=g.zoom,X.updateProjectionMatrix(),g=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",b),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ze=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?ms:Wi,Ze=y.stencil?Gr:Di);const gt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(gt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Ln(u.textureWidth,u.textureHeight,{format:gi,type:ni,depthTexture:new $r(u.textureWidth,u.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ln(f.framebufferWidth,f.framebufferHeight,{format:gi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(X){for(let Z=0;Z<X.removed.length;Z++){const Ae=X.removed[Z],Ze=C.indexOf(Ae);Ze>=0&&(C[Ze]=null,T[Ze].disconnect(Ae))}for(let Z=0;Z<X.added.length;Z++){const Ae=X.added[Z];let Ze=C.indexOf(Ae);if(Ze===-1){for(let gt=0;gt<T.length;gt++)if(gt>=C.length){C.push(Ae),Ze=gt;break}else if(C[gt]===null){C[gt]=Ae,Ze=gt;break}if(Ze===-1)break}const Ue=T[Ze];Ue&&Ue.connect(Ae)}}const N=new $,W=new $;function B(X,Z,Ae){N.setFromMatrixPosition(Z.matrixWorld),W.setFromMatrixPosition(Ae.matrixWorld);const Ze=N.distanceTo(W),Ue=Z.projectionMatrix.elements,gt=Ae.projectionMatrix.elements,Vt=Ue[14]/(Ue[10]-1),dt=Ue[14]/(Ue[10]+1),ht=(Ue[9]+1)/Ue[5],Dt=(Ue[9]-1)/Ue[5],bt=(Ue[8]-1)/Ue[0],$t=(gt[8]+1)/gt[0],tn=Vt*bt,Xt=Vt*$t,zt=Ze/(-bt+$t),jt=zt*-bt;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(jt),X.translateZ(zt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ue[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const J=Vt+zt,dn=dt+zt,mt=tn-jt,H=Xt+(Ze-jt),S=ht*dt/dn*J,te=Dt*dt/dn*J;X.projectionMatrix.makePerspective(mt,H,S,te,J,dn),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ce(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,Ae=X.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),k.near=A.near=x.near=Z,k.far=A.far=x.far=Ae,(F!==k.near||P!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,P=k.far),k.layers.mask=X.layers.mask|6,x.layers.mask=k.layers.mask&-5,A.layers.mask=k.layers.mask&-3;const Ze=X.parent,Ue=k.cameras;ce(k,Ze);for(let gt=0;gt<Ue.length;gt++)ce(Ue[gt],Ze);Ue.length===2?B(k,x,A):k.projectionMatrix.copy(x.projectionMatrix),g===null&&X.isPerspectiveCamera&&(g={camera:X,fov:X.fov,zoom:X.zoom}),oe(X,k,Ze)};function oe(X,Z,Ae){Ae===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(Ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(X){return m[X]};let De=null;function Fe(X,Z){if(l=Z.getViewerPose(h||o),_=Z,l!==null){const Ae=l.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ze=!1;Ae.length!==k.cameras.length&&(k.cameras.length=0,Ze=!0);for(let dt=0;dt<Ae.length;dt++){const ht=Ae[dt];let Dt=null;if(f!==null)Dt=f.getViewport(ht);else{const $t=d.getViewSubImage(u,ht);Dt=$t.viewport,dt===0&&(e.setRenderTargetTextures(w,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(w))}let bt=D[dt];bt===void 0&&(bt=new qn,bt.layers.enable(dt),bt.viewport=new Jt,D[dt]=bt),bt.matrix.fromArray(ht.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(ht.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),dt===0&&(k.matrix.copy(bt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ze===!0&&k.cameras.push(bt)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const dt=d.getDepthInformation(Ae[0]);dt&&dt.isValid&&dt.texture&&p.init(dt,s.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let dt=0;dt<Ae.length;dt++){const ht=Ae[dt].camera;if(ht){let Dt=m[ht];Dt||(Dt=new ef,m[ht]=Dt);const bt=d.getCameraImage(ht);Dt.sourceTexture=bt}}}}for(let Ae=0;Ae<T.length;Ae++){const Ze=C[Ae],Ue=T[Ae];Ze!==null&&Ue!==void 0&&Ue.update(Ze,Z,h||o)}De&&De(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),_=null}const qe=new af;qe.setAnimationLoop(Fe),this.setAnimationLoop=function(X){De=X},this.dispose=function(){}}}const lx=new en,pf=new St;pf.set(-1,0,0,0,1,0,0,0,1);function cx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,tf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,L,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),l(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,L):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),L=y.envMap,w=y.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(w)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,L){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=L*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hx(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){const C=T.program;i.uniformBlockBinding(w,C)}function h(w,T){let C=s[w.id];C===void 0&&(p(w),C=l(w),s[w.id]=C,w.addEventListener("dispose",y));const I=T.program;i.updateUBOMapping(w,I);const M=e.render.frame;r[w.id]!==M&&(u(w),r[w.id]=M)}function l(w){const T=d();w.__bindingPointIndex=T;const C=n.createBuffer(),I=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,I,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,C),C}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const T=s[w.id],C=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,g=C.length;M<g;M++){const x=C[M];if(Array.isArray(x))for(let A=0,D=x.length;A<D;A++)f(x[A],M,A,I);else f(x,M,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,T,C,I){if(v(w,T,C,I)===!0){const M=w.__offset,g=w.value;if(Array.isArray(g)){let x=0;for(let A=0;A<g.length;A++){const D=g[A],k=m(D);_(D,w.__data,x),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(x+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(g,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,w.__data)}}function _(w,T,C){typeof w=="number"||typeof w=="boolean"?T[0]=w:w.isMatrix3?(T[0]=w.elements[0],T[1]=w.elements[1],T[2]=w.elements[2],T[3]=0,T[4]=w.elements[3],T[5]=w.elements[4],T[6]=w.elements[5],T[7]=0,T[8]=w.elements[6],T[9]=w.elements[7],T[10]=w.elements[8],T[11]=0):ArrayBuffer.isView(w)?T.set(new w.constructor(w.buffer,w.byteOffset,T.length)):w.toArray(T,C)}function v(w,T,C,I){const M=w.value,g=T+"_"+C;if(I[g]===void 0)return typeof M=="number"||typeof M=="boolean"?I[g]=M:ArrayBuffer.isView(M)?I[g]=M.slice():I[g]=M.clone(),!0;{const x=I[g];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return I[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(x.equals(M)===!1)return x.copy(M),!0}}return!1}function p(w){const T=w.uniforms;let C=0;const I=16;for(let g=0,x=T.length;g<x;g++){const A=Array.isArray(T[g])?T[g]:[T[g]];for(let D=0,k=A.length;D<k;D++){const F=A[D],P=Array.isArray(F.value)?F.value:[F.value];for(let z=0,b=P.length;z<b;z++){const U=P[z],N=m(U),W=C%I,B=W%N.boundary,ce=W+B;C+=B,ce!==0&&I-ce<N.storage&&(C+=I-ce),F.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=C,C+=N.storage}}}const M=C%I;return M>0&&(C+=I-M),w.__size=C,w.__cache={},this}function m(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",w),T}function y(w){const T=w.target;T.removeEventListener("dispose",y);const C=o.indexOf(T.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function L(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:h,dispose:L}}const ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function dx(){return Mi===null&&(Mi=new q0(ux,16,16,Ms,Fn),Mi.name="DFG_LUT",Mi.minFilter=_n,Mi.magFilter=_n,Mi.wrapS=Hi,Mi.wrapT=Hi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class fx{constructor(e={}){const{canvas:t=a0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const v=f,p=new Set([qc,Xc,$c]),m=new Set([ni,Di,Hr,Gr,Vc,Wc]),y=new Uint32Array(4),L=new Int32Array(4),w=new $;let T=null,C=null;const I=[],M=[];let g=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1,D=null,k=null,F=null,P=null;this._outputColorSpace=gn;let z=0,b=0,U=null,N=-1,W=null;const B=new Jt,ce=new Jt;let oe=null;const De=new Je(0);let Fe=0,qe=t.width,X=t.height,Z=1,Ae=null,Ze=null;const Ue=new Jt(0,0,qe,X),gt=new Jt(0,0,qe,X);let Vt=!1;const dt=new Qc;let ht=!1,Dt=!1;const bt=new en,$t=new $,tn=new Jt,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function jt(){return U===null?Z:1}let J=i;function dn(E,q){return t.getContext(E,q)}let mt,H,S,te,le,ue,Re,Pe,fe,pe,Se,Qe,Oe,Ee,je,ct,Mt,j,Be,me,ke,Ge,xe;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nc}`),t.addEventListener("webglcontextlost",Gt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",cn,!1),J===null){const q="webgl2";if(J=dn(q,E),J===null)throw dn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(E){throw t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Bt("WebGLRenderer: "+E.message),E}function at(){mt=new dv(J),mt.init(),ke=new ix(J,mt),H=new nv(J,mt,e,ke),S=new tx(J,mt),H.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),k=J.createFramebuffer(),F=J.createFramebuffer(),P=J.createFramebuffer(),te=new mv(J),le=new H1,ue=new nx(J,mt,S,le,H,ke,te),Re=new uv(x),Pe=new _m(J),Ge=new ev(J,Pe),fe=new fv(J,Pe,te,Ge),pe=new _v(J,fe,Pe,Ge,te),j=new gv(J,H,ue),je=new iv(le),Se=new z1(x,Re,mt,H,Ge,je),Qe=new cx(x,le),Oe=new V1,Ee=new K1(mt),Mt=new Q_(x,Re,S,pe,_,c),ct=new ex(x,pe,H),xe=new hx(J,te,H,S),Be=new tv(J,mt,te),me=new pv(J,mt,te),te.programs=Se.programs,x.capabilities=H,x.extensions=mt,x.properties=le,x.renderLists=Oe,x.shadowMap=ct,x.state=S,x.info=te}v!==ni&&(g=new xv(v,t.width,t.height,a,s,r));const Ye=new ax(x,J);this.xr=Ye,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(qe,X,!1))},this.getSize=function(E){return E.set(qe,X)},this.setSize=function(E,q,ae=!0){if(Ye.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=E,X=q,t.width=Math.floor(E*Z),t.height=Math.floor(q*Z),ae===!0&&(t.style.width=E+"px",t.style.height=q+"px"),g!==null&&g.setSize(t.width,t.height),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(qe*Z,X*Z).floor()},this.setDrawingBufferSize=function(E,q,ae){qe=E,X=q,Z=ae,t.width=Math.floor(E*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,E,q)},this.setEffects=function(E){if(v===ni){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let q=0;q<E.length;q++)if(E[q].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}g.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(Ue)},this.setViewport=function(E,q,ae,K){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,q,ae,K),S.viewport(B.copy(Ue).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(gt)},this.setScissor=function(E,q,ae,K){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,q,ae,K),S.scissor(ce.copy(gt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(E){S.setScissorTest(Vt=E)},this.setOpaqueSort=function(E){Ae=E},this.setTransparentSort=function(E){Ze=E},this.getClearColor=function(E){return E.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,ae=!0){let K=0;if(E){let Q=!1;if(U!==null){const he=U.texture.format;Q=p.has(he)}if(Q){const he=U.texture.type,ye=m.has(he),ge=Mt.getClearColor(),we=Mt.getClearAlpha(),Ve=ge.r,et=ge.g,Ce=ge.b;ye?(y[0]=Ve,y[1]=et,y[2]=Ce,y[3]=we,J.clearBufferuiv(J.COLOR,0,y)):(L[0]=Ve,L[1]=et,L[2]=Ce,L[3]=we,J.clearBufferiv(J.COLOR,0,L))}else K|=J.COLOR_BUFFER_BIT}q&&(K|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(K|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&J.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Mt.dispose(),Oe.dispose(),Ee.dispose(),le.dispose(),Re.dispose(),pe.dispose(),Ge.dispose(),xe.dispose(),Se.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Ne),Ye.removeEventListener("sessionend",Le),ee.stop()};function Gt(E){E.preventDefault(),oa("WebGLRenderer: Context Lost."),A=!0}function Pt(){oa("WebGLRenderer: Context Restored."),A=!1;const E=te.autoReset,q=ct.enabled,ae=ct.autoUpdate,K=ct.needsUpdate,Q=ct.type;at(),te.autoReset=E,ct.enabled=q,ct.autoUpdate=ae,ct.needsUpdate=K,ct.type=Q}function cn(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bn(E){const q=E.target;q.removeEventListener("dispose",Bn),Xi(q)}function Xi(E){Jn(E),le.remove(E)}function Jn(E){const q=le.get(E).programs;q!==void 0&&(q.forEach(function(ae){Se.releaseProgram(ae)}),E.isShaderMaterial&&Se.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,ae,K,Q,he){q===null&&(q=Xt);const ye=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,ge=Qt(E,q,ae,K,Q);S.setMaterial(K,ye);let we=ae.index,Ve=1;if(K.wireframe===!0){if(we=fe.getWireframeAttribute(ae),we===void 0)return;Ve=2}const et=ae.drawRange,Ce=ae.attributes.position;let Te=et.start*Ve,ft=(et.start+et.count)*Ve;he!==null&&(Te=Math.max(Te,he.start*Ve),ft=Math.min(ft,(he.start+he.count)*Ve)),we!==null?(Te=Math.max(Te,0),ft=Math.min(ft,we.count)):Ce!=null&&(Te=Math.max(Te,0),ft=Math.min(ft,Ce.count));const Ot=ft-Te;if(Ot<0||Ot===1/0)return;Ge.setup(Q,K,ge,ae,we);let Et,At=Be;if(we!==null&&(Et=Pe.get(we),At=me,At.setIndex(Et)),Q.isMesh)K.wireframe===!0?(S.setLineWidth(K.wireframeLinewidth*jt()),At.setMode(J.LINES)):At.setMode(J.TRIANGLES);else if(Q.isLine){let nn=K.linewidth;nn===void 0&&(nn=1),S.setLineWidth(nn*jt()),Q.isLineSegments?At.setMode(J.LINES):Q.isLineLoop?At.setMode(J.LINE_LOOP):At.setMode(J.LINE_STRIP)}else Q.isPoints?At.setMode(J.POINTS):Q.isSprite&&At.setMode(J.TRIANGLES);if(Q.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const nn=Q._multiDrawStarts,We=Q._multiDrawCounts,Ct=Q._multiDrawCount,pt=we?Pe.get(we).bytesPerElement:1,an=le.get(K).currentProgram.getUniforms();for(let yt=0;yt<Ct;yt++)an.setValue(J,"_gl_DrawID",yt),At.render(nn[yt]/pt,We[yt])}else if(Q.isInstancedMesh)At.renderInstances(Te,Ot,Q.count);else if(ae.isInstancedBufferGeometry){const nn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,We=Math.min(ae.instanceCount,nn);At.renderInstances(Te,Ot,We)}else At.render(Te,Ot)};function G(E,q,ae,K){D!==null&&E.isNodeMaterial&&D.setObject(K,E),ht===!0&&je.setState(E,ae,!1),E.transparent===!0&&E.side===ai&&E.forceSinglePass===!1?(E.side=Zn,E.needsUpdate=!0,nt(E,q,K),E.side=vs,E.needsUpdate=!0,nt(E,q,K),E.side=ai):nt(E,q,K)}this.compile=function(E,q,ae=null){ae===null&&(ae=E),D!==null&&D.renderStart(E,q,ae),C=Ee.get(ae),C.init(q),M.push(C),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(C.pushLight(Q),Q.castShadow&&C.pushShadow(Q))}),E!==ae&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(C.pushLight(Q),Q.castShadow&&C.pushShadow(Q))}),C.setupLights(),D!==null&&D.updateLights(C.state.lightsArray),Dt=this.localClippingEnabled,ht=je.init(this.clippingPlanes,Dt),ht===!0&&je.setGlobalState(this.clippingPlanes,q),D!==null&&ct.render(C.state.shadowsArray,ae,q);const K=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const he=Q.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){const ge=he[ye];G(ge,ae,q,Q),K.add(ge)}else G(he,ae,q,Q),K.add(he)}),C=M.pop(),D!==null&&D.renderEnd(),K},this.compileAsync=function(E,q,ae=null){const K=this.compile(E,q,ae);return new Promise(Q=>{function he(){if(K.forEach(function(ye){const we=le.get(ye).currentProgram;(we===void 0||we.isReady())&&K.delete(ye)}),K.size===0){Q(E);return}setTimeout(he,10)}mt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ie=null;function _e(E){ie&&ie(E)}function Ne(){ee.stop()}function Le(){ee.start()}const ee=new af;ee.setAnimationLoop(_e),typeof self<"u"&&ee.setContext(self),this.setAnimationLoop=function(E){ie=E,Ye.setAnimationLoop(E),E===null?ee.stop():ee.start()},Ye.addEventListener("sessionstart",Ne),Ye.addEventListener("sessionend",Le),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(E,q);const ae=Ye.enabled===!0&&Ye.isPresenting===!0,K=g!==null&&(U===null||ae)&&g.begin(x,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(g===null||g.isCompositing()===!1)&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(q),q=Ye.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,q,U),C=Ee.get(E,M.length),C.init(q),C.state.textureUnits=ue.getTextureUnits(),M.push(C),bt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),dt.setFromProjectionMatrix(bt,Ci,q.reversedDepth),Dt=this.localClippingEnabled,ht=je.init(this.clippingPlanes,Dt),T=Oe.get(E,I.length),T.init(),I.push(T),Ye.enabled===!0&&Ye.isPresenting===!0){const ye=x.xr.getDepthSensingMesh();ye!==null&&Me(ye,q,-1/0,x.sortObjects)}Me(E,q,0,x.sortObjects),T.finish(),D!==null&&D.updateLights(C.state.lightsArray),x.sortObjects===!0&&T.sort(Ae,Ze),zt=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,zt&&Mt.addToRenderList(T,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ht===!0&&je.beginShadows();const Q=C.state.shadowsArray;if(ct.render(Q,E,q),ht===!0&&je.endShadows(),(K&&g.hasRenderPass())===!1){const ye=T.opaque,ge=T.transmissive;if(C.setupLights(),q.isArrayCamera){const we=q.cameras;if(ge.length>0)for(let Ve=0,et=we.length;Ve<et;Ve++){const Ce=we[Ve];be(ye,ge,E,Ce)}zt&&Mt.render(E);for(let Ve=0,et=we.length;Ve<et;Ve++){const Ce=we[Ve];Ie(T,E,Ce,Ce.viewport)}}else ge.length>0&&be(ye,ge,E,q),zt&&Mt.render(E),Ie(T,E,q)}U!==null&&b===0&&(ue.updateMultisampleRenderTarget(U),ue.updateRenderTargetMipmap(U)),K&&g.end(x),E.isScene===!0&&E.onAfterRender(x,E,q),Ge.resetDefaultState(),N=-1,W=null,M.pop(),M.length>0?(C=M[M.length-1],ue.setTextureUnits(C.state.textureUnits),ht===!0&&je.setGlobalState(x.clippingPlanes,C.state.camera)):C=null,I.pop(),I.length>0?T=I[I.length-1]:T=null,D!==null&&D.renderEnd()};function Me(E,q,ae,K){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLightProbeGrid)C.pushLightProbeGrid(E);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(dt)){K&&tn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);const ye=pe.update(E),ge=E.material;ge.visible&&T.push(E,ye,ge,ae,tn.z,null,q)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(dt))){const ye=pe.update(E),ge=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),tn.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),tn.copy(ye.boundingSphere.center)),tn.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(ge)){const we=ye.groups;for(let Ve=0,et=we.length;Ve<et;Ve++){const Ce=we[Ve],Te=ge[Ce.materialIndex];Te&&Te.visible&&T.push(E,ye,Te,ae,tn.z,Ce,q)}}else ge.visible&&T.push(E,ye,ge,ae,tn.z,null,q)}}const he=E.children;for(let ye=0,ge=he.length;ye<ge;ye++)Me(he[ye],q,ae,K)}function Ie(E,q,ae,K){const{opaque:Q,transmissive:he,transparent:ye}=E;C.setupLightsView(ae),ht===!0&&je.setGlobalState(x.clippingPlanes,ae),K&&S.viewport(B.copy(K)),Q.length>0&&Xe(Q,q,ae),he.length>0&&Xe(he,q,ae),ye.length>0&&Xe(ye,q,ae),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function be(E,q,ae,K){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[K.id]===void 0){const Te=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[K.id]=new Ln(1,1,{generateMipmaps:!0,type:Te?Fn:ni,minFilter:ps,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}const he=C.state.transmissionRenderTarget[K.id],ye=K.viewport||B;he.setSize(ye.z*x.transmissionResolutionScale,ye.w*x.transmissionResolutionScale);const ge=x.getRenderTarget(),we=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(he),x.getClearColor(De),Fe=x.getClearAlpha(),Fe<1&&x.setClearColor(16777215,.5),x.clear(),zt&&Mt.render(ae);const et=x.toneMapping;x.toneMapping=Li;const Ce=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),C.setupLightsView(K),ht===!0&&je.setGlobalState(x.clippingPlanes,K),Xe(E,ae,K),ue.updateMultisampleRenderTarget(he),ue.updateRenderTargetMipmap(he),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ft=0,Ot=q.length;ft<Ot;ft++){const Et=q[ft],{object:At,geometry:nn,material:We,group:Ct}=Et;if(We.side===ai&&At.layers.test(K.layers)){const pt=We.side;We.side=Zn,We.needsUpdate=!0,tt(At,ae,K,nn,We,Ct),We.side=pt,We.needsUpdate=!0,Te=!0}}Te===!0&&(ue.updateMultisampleRenderTarget(he),ue.updateRenderTargetMipmap(he))}x.setRenderTarget(ge,we,Ve),x.setClearColor(De,Fe),Ce!==void 0&&(K.viewport=Ce),x.toneMapping=et}function Xe(E,q,ae){const K=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,he=E.length;Q<he;Q++){const ye=E[Q],{object:ge,geometry:we,group:Ve}=ye;let et=ye.material;et.allowOverride===!0&&K!==null&&(et=K),ge.layers.test(ae.layers)&&tt(ge,q,ae,we,et,Ve)}}function tt(E,q,ae,K,Q,he){D!==null&&Q.isNodeMaterial&&D.setObject(E,Q),E.onBeforeRender(x,q,ae,K,Q,he),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(x,q,ae,K,E,he),Q.transparent===!0&&Q.side===ai&&Q.forceSinglePass===!1?(Q.side=Zn,Q.needsUpdate=!0,x.renderBufferDirect(ae,q,K,Q,E,he),Q.side=vs,Q.needsUpdate=!0,x.renderBufferDirect(ae,q,K,Q,E,he),Q.side=ai):x.renderBufferDirect(ae,q,K,Q,E,he),E.onAfterRender(x,q,ae,K,Q,he)}function nt(E,q,ae){q.isScene!==!0&&(q=Xt);const K=le.get(E),Q=C.state.lights,he=C.state.shadowsArray,ye=Q.state.version,ge=Se.getParameters(E,Q.state,he,q,ae,C.state.lightProbeGridArray),we=Se.getProgramCacheKey(ge);let Ve=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?q.environment:null,K.fog=q.fog;const et=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=Re.get(E.envMap||K.environment,et),K.envMapRotation=K.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",Bn),Ve=new Map,K.programs=Ve);let Ce=Ve.get(we);if(Ce!==void 0){if(K.currentProgram===Ce&&K.lightsStateVersion===ye)return Lt(E,ge),Ce}else ge.uniforms=Se.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,ae,ge),E.onBeforeCompile(ge,x),Ce=Se.acquireProgram(ge,we),Ve.set(we,Ce),K.uniforms=ge.uniforms;const Te=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=je.uniform),Lt(E,ge),K.needsLights=hn(E),K.lightsStateVersion=ye,K.needsLights&&(Te.ambientLightColor.value=Q.state.ambient,Te.lightProbe.value=Q.state.probe,Te.sunLights.value=Q.state.sun,Te.sunLightShadows.value=Q.state.sunShadow,Te.directionalLights.value=Q.state.directional,Te.directionalLightShadows.value=Q.state.directionalShadow,Te.spotLights.value=Q.state.spot,Te.spotLightShadows.value=Q.state.spotShadow,Te.rectAreaLights.value=Q.state.rectArea,Te.ltc_1.value=Q.state.rectAreaLTC1,Te.ltc_2.value=Q.state.rectAreaLTC2,Te.pointLights.value=Q.state.point,Te.pointLightShadows.value=Q.state.pointShadow,Te.hemisphereLights.value=Q.state.hemi,Te.sunShadowMatrix.value=Q.state.sunShadowMatrix,Te.sunShadowCascade.value=Q.state.sunShadowCascade,Te.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Te.spotLightMatrix.value=Q.state.spotLightMatrix,Te.spotLightMap.value=Q.state.spotLightMap,Te.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.lightProbeGrid=C.state.lightProbeGridArray.length>0,K.currentProgram=Ce,K.uniformsList=null,Ce}function _t(E){if(E.uniformsList===null){const q=E.currentProgram.getUniforms();E.uniformsList=qo.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Lt(E,q){const ae=le.get(E);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function qt(E,q){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;w.setFromMatrixPosition(q.matrixWorld);for(let ae=0,K=E.length;ae<K;ae++){const Q=E[ae];if(Q.texture!==null&&Q.boundingBox.containsPoint(w))return Q}return null}function Qt(E,q,ae,K,Q){q.isScene!==!0&&(q=Xt),ue.resetTextureUnits();const he=q.fog,ye=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?q.environment:null,ge=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:It.workingColorSpace,we=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ve=Re.get(K.envMap||ye,we),et=K.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ce=!!ae.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Te=!!ae.morphAttributes.position,ft=!!ae.morphAttributes.normal,Ot=!!ae.morphAttributes.color;let Et=Li;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Et=x.toneMapping);const At=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,nn=At!==void 0?At.length:0,We=le.get(K),Ct=C.state.lights;if(ht===!0&&(Dt===!0||E!==W)){const Ht=E===W&&K.id===N;je.setState(K,E,Ht)}let pt=!1;K.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ct.state.version||We.outputColorSpace!==ge||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==Ve||K.fog===!0&&We.fog!==he||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==je.numPlanes||We.numIntersection!==je.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==Ce||We.morphTargets!==Te||We.morphNormals!==ft||We.morphColors!==Ot||We.toneMapping!==Et||We.morphTargetsCount!==nn||!!We.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,We.__version=K.version);let an=We.currentProgram;pt===!0&&(an=nt(K,q,Q),D&&K.isNodeMaterial&&D.onUpdateProgram(K,an,We));let yt=!1,Yt=!1,Sn=!1;const Ut=an.getUniforms(),Zt=We.uniforms;if(S.useProgram(an.program)&&(yt=!0,Yt=!0,Sn=!0),K.id!==N&&(N=K.id,Yt=!0),We.needsLights){const Ht=qt(C.state.lightProbeGridArray,Q);We.lightProbeGrid!==Ht&&(We.lightProbeGrid=Ht,Yt=!0)}if(yt||W!==E){S.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(J,"projectionMatrix",E.projectionMatrix),Ut.setValue(J,"viewMatrix",E.matrixWorldInverse);const ii=Ut.map.cameraPosition;ii!==void 0&&ii.setValue(J,$t.setFromMatrixPosition(E.matrixWorld)),H.logarithmicDepthBuffer&&Ut.setValue(J,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ut.setValue(J,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,Yt=!0,Sn=!0)}if(We.needsLights&&(Ct.state.sunShadowMap.length>0&&Ut.setValue(J,"sunShadowMap",Ct.state.sunShadowMap,ue),Ct.state.directionalShadowMap.length>0&&Ut.setValue(J,"directionalShadowMap",Ct.state.directionalShadowMap,ue),Ct.state.spotShadowMap.length>0&&Ut.setValue(J,"spotShadowMap",Ct.state.spotShadowMap,ue),Ct.state.pointShadowMap.length>0&&Ut.setValue(J,"pointShadowMap",Ct.state.pointShadowMap,ue)),Q.isSkinnedMesh){Ut.setOptional(J,Q,"bindMatrix"),Ut.setOptional(J,Q,"bindMatrixInverse");const Ht=Q.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Ut.setValue(J,"boneTexture",Ht.boneTexture,ue))}Q.isBatchedMesh&&(Ut.setOptional(J,Q,"batchingTexture"),Ut.setValue(J,"batchingTexture",Q._matricesTexture,ue),Ut.setOptional(J,Q,"batchingIdTexture"),Ut.setValue(J,"batchingIdTexture",Q._indirectTexture,ue),Ut.setOptional(J,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ut.setValue(J,"batchingColorTexture",Q._colorsTexture,ue));const En=ae.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&j.update(Q,ae,an),(Yt||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,Ut.setValue(J,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&q.environment!==null&&(Zt.envMapIntensity.value=q.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=dx()),Yt){if(Ut.setValue(J,"toneMappingExposure",x.toneMappingExposure),We.needsLights&&rn(Zt,Sn),he&&K.fog===!0&&Qe.refreshFogUniforms(Zt,he),Qe.refreshMaterialUniforms(Zt,K,Z,X,C.state.transmissionRenderTarget[E.id]),We.needsLights&&We.lightProbeGrid){const Ht=We.lightProbeGrid;Zt.probesSH.value=Ht.texture,Zt.probesMin.value.copy(Ht.boundingBox.min),Zt.probesMax.value.copy(Ht.boundingBox.max),Zt.probesResolution.value.copy(Ht.resolution)}qo.upload(J,_t(We),Zt,ue)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(qo.upload(J,_t(We),Zt,ue),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ut.setValue(J,"center",Q.center),Ut.setValue(J,"modelViewMatrix",Q.modelViewMatrix),Ut.setValue(J,"normalMatrix",Q.normalMatrix),Ut.setValue(J,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){const Ht=K.uniformsGroups;for(let ii=0,qi=Ht.length;ii<qi;ii++){const ws=Ht[ii];xe.update(ws,an),xe.bind(ws,an)}}return an}function rn(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.sunLights.needsUpdate=q,E.sunLightShadows.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function hn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,q,ae){const K=le.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=q,le.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ae,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){const ae=le.get(E);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,ae=0){U=E,z=q,b=ae;let K=null,Q=!1,he=!1;if(E){const ge=le.get(E);if(ge.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(J.FRAMEBUFFER,ge.__webglFramebuffer),B.copy(E.viewport),ce.copy(E.scissor),oe=E.scissorTest,S.viewport(B),S.scissor(ce),S.setScissorTest(oe),N=-1;return}else if(ge.__webglFramebuffer===void 0)ue.setupRenderTarget(E);else if(ge.__hasExternalTextures)ue.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const et=E.depthTexture;if(ge.__boundDepthTexture!==et){if(et!==null&&le.has(et)&&(E.width!==et.image.width||E.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(E)}}const we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(he=!0);const Ve=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[q])?K=Ve[q][ae]:K=Ve[q],Q=!0):E.samples>0&&ue.useMultisampledRTT(E)===!1?K=le.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?K=Ve[ae]:K=Ve,B.copy(E.viewport),ce.copy(E.scissor),oe=E.scissorTest}else B.copy(Ue).multiplyScalar(Z).floor(),ce.copy(gt).multiplyScalar(Z).floor(),oe=Vt;if(ae!==0&&(K=k),S.bindFramebuffer(J.FRAMEBUFFER,K)&&S.drawBuffers(E,K),S.viewport(B),S.scissor(ce),S.setScissorTest(oe),Q){const ge=le.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge.__webglTexture,ae)}else if(he){const ge=q;for(let we=0;we<E.textures.length;we++){const Ve=le.get(E.textures[we]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+we,Ve.__webglTexture,ae,ge)}}else if(E!==null&&ae!==0){const ge=le.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ge.__webglTexture,ae)}N=-1};function ze(E){const q=le.get(E);return(q.__readFormat!==E.format||q.__readType!==E.type)&&(q.__readFormat=E.format,q.__readType=E.type,q.__formatReadable=H.textureFormatReadable(E.format),q.__typeReadable=H.textureTypeReadable(E.type)),q}this.readRenderTargetPixels=function(E,q,ae,K,Q,he,ye,ge=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){S.bindFramebuffer(J.FRAMEBUFFER,we);try{const Ve=E.textures[ge],et=Ve.format,Ce=Ve.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ge);const Te=ze(Ve);if(Te.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-K&&ae>=0&&ae<=E.height-Q&&J.readPixels(q,ae,K,Q,ke.convert(et),ke.convert(Ce),he)}finally{const Ve=U!==null?le.get(U).__webglFramebuffer:null;S.bindFramebuffer(J.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,q,ae,K,Q,he,ye,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we)if(q>=0&&q<=E.width-K&&ae>=0&&ae<=E.height-Q){S.bindFramebuffer(J.FRAMEBUFFER,we);const Ve=E.textures[ge],et=Ve.format,Ce=Ve.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ge);const Te=ze(Ve);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ft),J.bufferData(J.PIXEL_PACK_BUFFER,he.byteLength,J.STREAM_READ),J.readPixels(q,ae,K,Q,ke.convert(et),ke.convert(Ce),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);const Ot=U!==null?le.get(U).__webglFramebuffer:null;S.bindFramebuffer(J.FRAMEBUFFER,Ot);const Et=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await l0(J,Et,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ft),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,he),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(ft),J.deleteSync(Et),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,ae=0){const K=Math.pow(2,-ae),Q=Math.floor(E.image.width*K),he=Math.floor(E.image.height*K),ye=q!==null?q.x:0,ge=q!==null?q.y:0;ue.setTexture2D(E,0),J.copyTexSubImage2D(J.TEXTURE_2D,ae,0,0,ye,ge,Q,he),S.unbindTexture()},this.copyTextureToTexture=function(E,q,ae=null,K=null,Q=0,he=0){let ye,ge,we,Ve,et,Ce,Te,ft,Ot;const Et=E.isCompressedTexture?E.mipmaps[he]:E.image;if(ae!==null)ye=ae.max.x-ae.min.x,ge=ae.max.y-ae.min.y,we=ae.isBox3?ae.max.z-ae.min.z:1,Ve=ae.min.x,et=ae.min.y,Ce=ae.isBox3?ae.min.z:0;else{const Zt=Math.pow(2,-Q);ye=Math.floor(Et.width*Zt),ge=Math.floor(Et.height*Zt),E.isDataArrayTexture?we=Et.depth:E.isData3DTexture?we=Math.floor(Et.depth*Zt):we=1,Ve=0,et=0,Ce=0}K!==null?(Te=K.x,ft=K.y,Ot=K.z):(Te=0,ft=0,Ot=0);const At=ke.convert(q.format),nn=ke.convert(q.type);let We;q.isData3DTexture?(ue.setTexture3D(q,0),We=J.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ue.setTexture2DArray(q,0),We=J.TEXTURE_2D_ARRAY):(ue.setTexture2D(q,0),We=J.TEXTURE_2D),S.activeTexture(J.TEXTURE0),S.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,q.flipY),S.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),S.pixelStorei(J.UNPACK_ALIGNMENT,q.unpackAlignment);const Ct=S.getParameter(J.UNPACK_ROW_LENGTH),pt=S.getParameter(J.UNPACK_IMAGE_HEIGHT),an=S.getParameter(J.UNPACK_SKIP_PIXELS),yt=S.getParameter(J.UNPACK_SKIP_ROWS),Yt=S.getParameter(J.UNPACK_SKIP_IMAGES);S.pixelStorei(J.UNPACK_ROW_LENGTH,Et.width),S.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Et.height),S.pixelStorei(J.UNPACK_SKIP_PIXELS,Ve),S.pixelStorei(J.UNPACK_SKIP_ROWS,et),S.pixelStorei(J.UNPACK_SKIP_IMAGES,Ce);const Sn=E.isDataArrayTexture||E.isData3DTexture,Ut=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){const Zt=le.get(E),En=le.get(q),Ht=le.get(Zt.__renderTarget),ii=le.get(En.__renderTarget);S.bindFramebuffer(J.READ_FRAMEBUFFER,Ht.__webglFramebuffer),S.bindFramebuffer(J.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let qi=0;qi<we;qi++)Sn&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,le.get(E).__webglTexture,Q,Ce+qi),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,le.get(q).__webglTexture,he,Ot+qi)),J.blitFramebuffer(Ve,et,ye,ge,Te,ft,ye,ge,J.DEPTH_BUFFER_BIT,J.NEAREST);S.bindFramebuffer(J.READ_FRAMEBUFFER,null),S.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||le.has(E)){const Zt=le.get(E),En=le.get(q);S.bindFramebuffer(J.READ_FRAMEBUFFER,F),S.bindFramebuffer(J.DRAW_FRAMEBUFFER,P);for(let Ht=0;Ht<we;Ht++)Sn?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Zt.__webglTexture,Q,Ce+Ht):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Zt.__webglTexture,Q),Ut?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,En.__webglTexture,he,Ot+Ht):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,En.__webglTexture,he),Q!==0?J.blitFramebuffer(Ve,et,ye,ge,Te,ft,ye,ge,J.COLOR_BUFFER_BIT,J.NEAREST):Ut?J.copyTexSubImage3D(We,he,Te,ft,Ot+Ht,Ve,et,ye,ge):J.copyTexSubImage2D(We,he,Te,ft,Ve,et,ye,ge);S.bindFramebuffer(J.READ_FRAMEBUFFER,null),S.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ut?E.isDataTexture||E.isData3DTexture?J.texSubImage3D(We,he,Te,ft,Ot,ye,ge,we,At,nn,Et.data):q.isCompressedArrayTexture?J.compressedTexSubImage3D(We,he,Te,ft,Ot,ye,ge,we,At,Et.data):J.texSubImage3D(We,he,Te,ft,Ot,ye,ge,we,At,nn,Et):E.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,he,Te,ft,ye,ge,At,nn,Et.data):E.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,he,Te,ft,Et.width,Et.height,At,Et.data):J.texSubImage2D(J.TEXTURE_2D,he,Te,ft,ye,ge,At,nn,Et);S.pixelStorei(J.UNPACK_ROW_LENGTH,Ct),S.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pt),S.pixelStorei(J.UNPACK_SKIP_PIXELS,an),S.pixelStorei(J.UNPACK_SKIP_ROWS,yt),S.pixelStorei(J.UNPACK_SKIP_IMAGES,Yt),he===0&&q.generateMipmaps&&J.generateMipmap(We),S.unbindTexture()},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ue.setTextureCube(E,0):E.isData3DTexture?ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ue.setTexture2DArray(E,0):ue.setTexture2D(E,0),S.unbindTexture()},this.resetState=function(){z=0,b=0,U=null,S.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}const Yo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class cr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const px=new _a(-1,1,1,-1,0,1);class mx extends un{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const gx=new mx;class Ma{constructor(e){this._mesh=new ut(gx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,px)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class _x extends cr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ys.clone(e.uniforms),this.material=new vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ma(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cu extends cr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class vx extends cr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new st);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _x(Yo),this.copyPass.material.blending=Pi,this.timer=new hm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Cu!==void 0&&(o instanceof Cu?i=!0:o instanceof vx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mx extends cr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const yx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sr extends cr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new st(e.x,e.y):new st(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const d=new Ln(r,o,{type:Fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+l,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Ln(r,o,{type:Fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+l,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=yx;this.highPassUniforms=ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(Yo.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,premultipliedAlpha:!0,blending:Qo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new Ma(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=sr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=sr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,h=a+c;s.push((o*a+(o+1)*c)/h),r.push(h)}return new vn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}sr.BlurDirectionX=new st(1,0);sr.BlurDirectionY=new st(0,1);const Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Sx extends cr{constructor(){super(),this.isOutputPass=!0,this.uniforms=ys.clone(Ro.uniforms),this.material=new nf({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new Ma(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===Wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const yr=new $;function oi(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;yr.copy(e),yr[i]=0,yr.normalize();const h=.5*o/(o+a),l=1-yr.angleTo(n)/c;return Math.sign(yr[t])===1?l*h:a/(o+a)+h+h*(1-l)}class oh extends Wn{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new $,h=new $,l=new $(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,v=new $,p=.5/o;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(c.fromArray(d,m),h.copy(c),h.x-=Math.sign(h.x)*p,h.y-=Math.sign(h.y)*p,h.z-=Math.sign(h.z)*p,h.normalize(),d[m+0]=l.x*Math.sign(c.x)+h.x*r,d[m+1]=l.y*Math.sign(c.y)+h.y*r,d[m+2]=l.z*Math.sign(c.z)+h.z*r,u[m+0]=h.x,u[m+1]=h.y,u[m+2]=h.z,Math.floor(m/_)){case 0:v.set(1,0,0),f[y+0]=oi(v,h,"z","y",r,i),f[y+1]=1-oi(v,h,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-oi(v,h,"z","y",r,i),f[y+1]=1-oi(v,h,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-oi(v,h,"x","z",r,e),f[y+1]=oi(v,h,"z","x",r,i);break;case 3:v.set(0,-1,0),f[y+0]=1-oi(v,h,"x","z",r,e),f[y+1]=1-oi(v,h,"z","x",r,i);break;case 4:v.set(0,0,1),f[y+0]=1-oi(v,h,"x","y",r,e),f[y+1]=1-oi(v,h,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=oi(v,h,"x","y",r,e),f[y+1]=1-oi(v,h,"y","x",r,t);break}}static fromJSON(e){return new oh(e.width,e.height,e.depth,e.segments,e.radius)}}const Ru=new Map,ah=new WeakSet,bx=n=>ah.has(n);function se(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:r=1}={}){const o=[n,e,t,i,s,r].join("|");let a=Ru.get(o);return a||(a=new vi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new Je(i),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),ah.add(a),Ru.set(o,a)),a}function re(n,e,t,i,{r:s=.02}={}){const r=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),o=r>.002?new oh(n,e,t,2,r):new Wn(n,e,t);return o.translate(0,e/2,0),new ut(o,i)}function ot(n,e,t,i,s=28){const r=new Xn(n,e,t,s);return r.translate(0,t/2,0),new ut(r,i)}function V(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function rr(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Pu=2.4;function ya(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new bs(t);return i.wrapS=i.wrapT=ea,i.colorSpace=gn,i.anisotropy=8,i}function Sa(n,e){const t=new Je(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Lu(n){return ya(1024,(e,t)=>{const i=rr(n.length*97+n.charCodeAt(3)),s=16,r=t/s;for(let o=0;o<s;o++){let a=-i()*t*.5;for(;a<t;){const c=t*(.35+i()*.35);e.fillStyle=Sa(n,(i()-.5)*.09),e.fillRect(a,o*r,c,r),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,o*r,1.5,r),e.strokeStyle="rgba(0,0,0,0.05)";for(let h=0;h<3;h++){const l=o*r+i()*r;e.beginPath(),e.moveTo(a,l),e.lineTo(a+c,l+(i()-.5)*3),e.stroke()}a+=c}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,o*r,t,1.5)}})}function Du(n,e,t){return ya(512,(i,s)=>{const r=rr(e*31+n.charCodeAt(2)),o=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let c=0;c<e;c++)i.fillStyle=Sa(n,(r()-.5)*.05),i.fillRect(a*o+2,c*o+2,o-4,o-4)})}function wx(){return ya(512,(n,e)=>{const t=rr(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,r=e/i;for(let o=0;o<i;o++){const a=o%2?s/2:0;for(let c=-s;c<e+s;c+=s)n.fillStyle=Sa("#9b958c",(t()-.5)*.08),n.fillRect(c+a+1.5,o*r+1.5,s-3,r-3)}})}function Ex(){return ya(512,(n,e)=>{const t=rr(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Sa("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}const Iu={paving:wx,grass:Ex,oak:()=>Lu("#c7a47c"),walnut:()=>Lu("#94705a"),tile:()=>Du("#d5dade",4,"#aab0b8"),stone:()=>Du("#a2a7ae",3,"#7c828b")},Po=new Map;function Tx(n){const e=Iu[n]?n:"oak";return Po.has(e)||(Po.set(e,new vi({map:Iu[e](),roughness:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"?.95:.75})),ah.add(Po.get(e))),Po.get(e)}function Ax(n,e){const t=new Ii(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let o=0;o<i.count;o++)s.setXY(o,i.getX(o)/Pu,i.getZ(o)/Pu);const r=new ut(t,Tx(e));return r.receiveShadow=!0,r}const Zs=.2,mf=.1,Uu=.14,Xs=1e-4,Nu=.15,Fu=.05,Cx=.28,Sr=n=>Math.round(n*1e3);function Rx(n){const e=new Map,t=(a,c)=>{const h=`${a}:${Sr(c)}`;return e.has(h)||e.set(h,{axis:a,c,edges:[],openings:[]}),e.get(h)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const c=a.from[1]===a.to[1],h=c?`x:${Sr(a.from[1])}`:`z:${Sr(a.from[0])}`,l=e.get(h);if(!l)continue;const d=c?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];l.openings.push({...a,a:Math.min(...d),b:Math.max(...d)})}const i=[];for(const a of e.values()){const c=[...new Set([...a.edges,...a.openings].flatMap(l=>[Sr(l.a),Sr(l.b)]))].sort((l,d)=>l-d).map(l=>l/1e3),h=[];for(let l=0;l<c.length-1;l++){const d=(c[l]+c[l+1])/2,u=a.edges.filter(v=>v.a<d&&d<v.b);if(!u.length||u.length>1&&u.every(v=>v.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:c[l],b:c[l+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(v=>v.a<d&&d<v.b)||null},_=h[h.length-1];_&&Math.abs(_.b-f.a)<Xs&&_.kind===f.kind&&_.inside===f.inside&&_.opening===f.opening?_.b=f.b:h.push(f)}h.forEach((l,d)=>{l.freeA=!(h[d-1]&&Math.abs(h[d-1].b-l.a)<Xs),l.freeB=!(h[d+1]&&Math.abs(h[d+1].a-l.b)<Xs)}),i.push(...h)}const s=a=>!a.opening||a.opening.type==="window",r=a=>(a.kind==="exterior"?Zs:mf)/2,o=(a,c)=>i.filter(h=>h.axis!==a.axis&&s(h)&&Math.abs(h.c-c)<Xs&&h.a-Xs<=a.c&&a.c<=h.b+Xs);for(const a of i)a.extA=a.freeA?Math.max(0,...o(a,a.a).map(r)):0,a.extB=a.freeB?Math.max(0,...o(a,a.b).map(r)):0;return i}function Px(n){const e=[];for(const{x:i,z:s,w:r,d:o}of n){const a=[[i,s,i+r,s,"h",-1],[i,s+o,i+r,s+o,"h",1],[i,s,i,s+o,"v",-1],[i+r,s,i+r,s+o,"v",1]];for(const[c,h,l,d,u,f]of a){const _=u==="h"?h:c;let v=[[u==="h"?c:h,u==="h"?l:d]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-_)<1e-6:Math.abs(p.z-_)<1e-6:f<0?Math.abs(p.x+p.w-_)<1e-6:Math.abs(p.x-_)<1e-6))continue;const[y,L]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];v=v.flatMap(([w,T])=>[[w,Math.min(T,y)],[Math.max(w,L),T]].filter(([C,I])=>I-C>1e-6))}for(const[p,m]of v)e.push(u==="h"?[p,_,m,_]:[_,p,_,m])}}return e}function Lx(n,e=n.levels[0]){const t=new kt,i=[],s=e.wallHeight,r=Math.min(n.interiorWallHeight,s),o=n.roomParts.filter(x=>x.level===e.id),a=n.openings.filter(x=>x.level===e.id),{minX:c,minZ:h,maxX:l,maxZ:d}=e.bounds;if(e.elevation===0){const x=re(l-c+.7,.3,d-h+.7,se("#141927",{rough:.9}),{r:.12});V(x,(c+l)/2,-.305,(h+d)/2),x.receiveShadow=!0,t.add(x)}else{const x=se("#1d2232",{rough:.9});for(const A of o){const D=re(A.w+Zs,jo-.01,A.d+Zs,x,{r:0});V(D,A.x+A.w/2,-jo,A.z+A.d/2),D.receiveShadow=!0,t.add(D)}}for(const x of o){const A=Ax(x,x.floor);A.userData={kind:"room",id:x.id},i.push(A),t.add(A)}const u=new ci({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ai}),f=r+.06;for(const x of new Set(o.filter(A=>A.active===!1).map(A=>A.id))){const A=o.filter(D=>D.id===x);for(const D of A){const k=new ut(new Ii(D.w,D.d),u);k.rotation.x=-Math.PI/2,k.position.set(D.x+D.w/2,f+.002,D.z+D.d/2),k.renderOrder=5,t.add(k)}for(const[D,k,F,P]of Px(A)){const z=Math.hypot(F-D,P-k),b=new ut(new Ii(z,f),u);b.position.set((D+F)/2,f/2+.002,(k+P)/2),k===P?b.rotation.y=0:b.rotation.y=Math.PI/2,b.renderOrder=5,t.add(b)}}const _=se("#e7e3db",{rough:.95}),v=se("#262b3a",{rough:.8}),p=[_,_,v,_,_,_],m=new ci({colorWrite:!1,depthWrite:!1}),y=new vi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),L=se("#2c3142",{rough:.6}),w=(x,A,D,k,F,P,z=p,b=t)=>{const U=D-A,N=x.axis==="x"?new Wn(U,F-k,P):new Wn(P,F-k,U),W=new ut(N,z),B=(A+D)/2;return W.position.set(x.axis==="x"?B:x.c,(k+F)/2,x.axis==="x"?x.c:B),W.castShadow=W.receiveShadow=!0,b.add(W),W},T=new Map,C=(x,A)=>{const D=`${x},${A}`;if(!T.has(D)){const k={nx:x,nz:A,tall:new kt,curb:new kt,near:null,up:1};t.add(k.tall,k.curb),T.set(D,k)}return T.get(D)},I=o.filter(x=>!x.outdoor);for(const x of Rx({roomParts:I,openings:a})){const A=x.kind==="exterior",D=A?Zs:mf,k=x.a-x.extA,F=x.b+x.extB,P=x.opening?.type;let z=t;if(A&&P!=="open"){const U=(N,W)=>{const B=w(x,k,F,N,W,D+.02,m,t);B.receiveShadow=!1};P==="window"?(U(0,x.opening.sill),U(Math.min(x.opening.head,s),s+.05)):U(0,s+.05)}if(A){const U=C(x.axis==="z"?-x.inside:0,x.axis==="x"?-x.inside:0);P!=="door"&&w(x,k,F,0,Uu,D,p,U.curb),z=U.tall}if(P==="door"||P==="open")continue;const b=A?s:r;if(P==="window"&&A){const{sill:U,head:N}=x.opening;w(x,k,F,0,U,D,p,z),w(x,k,F,Math.min(N,s),s,D,p,z);const W=w(x,k,F,U,N,.03,y,z);W.castShadow=!1;const B=.05,ce=[[k,k+B,U,N],[F-B,F,U,N],[k,F,U,U+B],[k,F,N-B,N]];F-k>1.2&&ce.push([(k+F)/2-B/2,(k+F)/2+B/2,U,N]);for(const[oe,De,Fe,qe]of ce)w(x,oe,De,Fe,qe,.07,L,z);continue}P!=="window"&&(w(x,k,F,0,b,D,p,z),!A&&r<s&&(w(x,k,F,r,s,.04,m).receiveShadow=!1))}for(const x of I){const A=new ut(new Wn(x.w+Zs,.06,x.d+Zs),m);A.position.set(x.x+x.w/2,s+.03,x.z+x.d/2),A.castShadow=!0,t.add(A)}const M=Uu/s,g=x=>{const A=x.up===0;x.curb.visible=A,x.tall.visible=!A,x.tall.scale.y=M+(1-M)*x.up*x.up*(3-2*x.up)};return{group:t,floors:i,glass:y,view(x,A){for(const D of T.values()){const k=D.nx*x+D.nz*A;D.near===null?(D.near=k>Nu,D.up=D.near?0:1,g(D)):D.near=k>Nu+(D.near?-Fu:Fu)}},update(x){let A=!1,D=!1;for(const k of T.values()){const F=k.near?0:1;if(k.up===F)continue;const P=x/Cx;k.up=F>k.up?Math.min(F,k.up+P):Math.max(F,k.up-P),g(k),k.up===F?D=!0:A=!0}return A?"moving":D?"stopped":null}}}const hs="#a98459",qs="#5a4334",es="#eceae5",wn="#1b1c21",br="#9a9fa8",ln=(...n)=>{const e=new kt;return e.add(...n.flat().filter(Boolean)),e};function Ko(n,e=.75){return`#${new Je(n).multiplyScalar(e).getHexString()}`}function bi(n,e,t,i,s=.06,r=.022){const o=[];for(const a of[-1,1])for(const c of[-1,1])o.push(V(ot(r,r*.8,t,i,10),a*(n/2-s),0,c*(e/2-s)));return o}function Ou(n,e,t,i){const s=se(t,{rough:1}),r=se(Ko(t,.82),{rough:1}),o=.2,a=n-o*2,c=[...bi(n,e,.1,se(wn,{rough:.5}),.08),V(re(n,.2,e,r,{r:.05}),0,.1,0),V(re(a,.52,.24,r,{r:.09}),0,.3,-e/2+.12)];for(const l of[-1,1])c.push(V(re(o,.36,e,r,{r:.08}),l*(n/2-o/2),.3,0));const h=a/i;for(let l=0;l<i;l++){const d=-a/2+h*(l+.5);c.push(V(re(h-.02,.17,e-.3,s,{r:.06}),d,.3,.1));const u=V(re(h-.04,.36,.16,s,{r:.07}),d,.46,-e/2+.3);u.rotation.x=-.14,c.push(u)}return ln(c)}function Bu(n=wn){const e=se(n,{rough:.7}),t=V(re(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,ln(...bi(.42,.42,.44,e,.04,.015),V(re(.44,.05,.44,e,{r:.02}),0,.42,0),t)}function us(n,e,t,i,s,r){const o=[];for(let a=1;a<s;a++)o.push(V(re(.008,e,.006,r,{r:0}),-n/2+n/s*a,t,i));return o}const gf={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=ln(V(re(n[0],.016,n[1],se(e,{rough:1}),{r:.006}),0,0,0),V(re(n[0]-.24,.018,n[1]-.24,se(Ko(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Ou(n,.95,e,n>2?3:2),i=V(re(.36,.36,.12,se("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Ou(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=se(hs,{rough:.6});return ln(V(re(n,.04,.58,e,{r:.015}),0,.36,0),V(re(n-.16,.02,.44,se(wn,{rough:.5}),{r:.008}),0,.14,0),...bi(n,.58,.36,se(wn,{rough:.5}),.07,.015),V(re(.24,.035,.17,se("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),V(ot(.05,.04,.09,se(es,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new vi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return ln(V(re(n,.36,.4,se(qs,{rough:.6}),{r:.015}),0,.1,0),...bi(n,.4,.1,se(wn),.08,.015),...us(n,.3,.13,.2,3,se(wn)),V(re(e+.03,t+.03,.035,se(wn,{rough:.4}),{r:.008}),0,.72,-.15),V(re(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),V(re(.5,.07,.09,se("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return ln(V(re(n,.36,.4,se(qs,{rough:.6}),{r:.015}),0,.1,0),...bi(n,.4,.1,se(wn),.08,.015),...us(n,.3,.13,.2,3,se(wn)))},sideboard({width:n=1.6}){return ln(...bi(n,.42,.16,se(wn),.07,.015),V(re(n,.6,.42,se(hs,{rough:.6}),{r:.015}),0,.16,0),...us(n,.54,.19,.21,4,se(qs)),V(ot(.07,.05,.26,se("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),V(re(.3,.05,.2,se("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=se("#b48d63",{rough:.55}),s=ln(V(re(n,.05,.95,i,{r:.02}),0,.71,0),...bi(n,.95,.71,se(wn,{rough:.5}),.1,.028),V(ot(.16,.1,.07,se(es,{rough:.4})),0,.76,0)),r=Math.ceil(e/2);for(let o=0;o<e;o++){const a=o<r?1:-1,c=o<r?o:o-r,h=o<r?r:e-r,l=Bu("#2b2e37");l.position.set(-n/2+n/h*(c+.5),0,a*(.95/2+.12)),l.rotation.y=a>0?Math.PI:0,s.add(l)}return s},island({width:n=2,stools:e=3}){const t=ln(V(re(n-.12,.88,.62,se("#39424f",{rough:.7}),{r:.015}),0,0,-.04),V(re(n,.05,.86,se("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(ln(V(ot(.16,.16,.012,se(wn,{rough:.4})),s,0,.62),V(ot(.015,.015,.64,se(br,{rough:.3,metal:.8}),10),s,0,.62),V(ot(.17,.15,.05,se("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=se("#e4e1da",{rough:.6}),i=se("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),r=ln(V(re(n,.86,.6,t,{r:.008}),0,0,0),...us(n,.78,.06,.3,s,i),V(re(n+.02,.04,.63,se("#33363d",{rough:.35}),{r:.008}),0,.86,.005),V(re(.58,.012,.5,se("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),V(re(.5,.012,.38,se(br,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),V(ot(.015,.015,.24,se(br,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&r.add(V(re(n,.72,.35,t,{r:.008}),0,1.48,-.125),...us(n,.66,1.51,.05,s,i),V(re(.7,.1,.42,se("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),r},fridge(){const n=se("#c5c9d0",{rough:.35,metal:.5});return ln(V(re(.7,1.92,.68,n,{r:.025}),0,0,0),V(re(.66,.008,.005,se("#7c8088"),{r:0}),0,1.25,.34),V(re(.02,.5,.03,se("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),V(re(.02,.4,.03,se("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=se("#f1efea",{rough:1}),s=ln(V(re(n+.1,.26,2.1+.04,se(qs,{rough:.7}),{r:.03}),0,.04,0),V(re(n+.16,1.02,.1,se(Ko(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),V(re(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),V(re(n+.05,.13,2.1*.63,se(e,{rough:1}),{r:.06}),0,.4,2.1*.17),V(re(n+.06,.05,.3,se(Ko(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const r of[-1,1]){const o=V(re(n/2-.14,.13,.42,i,{r:.06}),r*n/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return ln(V(re(.46,.44,.4,se(hs,{rough:.6}),{r:.015}),0,.06,0),...bi(.46,.4,.06,se(wn),.06,.014),V(re(.4,.006,.005,se(qs),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=ln(...bi(n,.45,.1,se(wn),.06,.015),V(re(n,.74,.45,se(es,{rough:.6}),{r:.015}),0,.1,0),V(ot(.09,.07,.18,se("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(V(re(n-.06,.006,.005,se("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=rr(Math.round(n*1e3)),t=[se("#3f7d52",{rough:.9}),se("#4f9462",{rough:.9}),se("#35694a",{rough:.9})],i=ln(V(ot(.17,.12,.3,se("#d7d0c4",{rough:.8})),0,0,0),V(ot(.15,.15,.02,se("#3a2c22",{rough:1})),0,.285,0),V(ot(.015,.02,n*.55,se("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let r=0;r<s;r++){const o=r/(s-1),a=.5+o*(n-.62),c=.28*Math.sin(Math.PI*(.25+o*.7)),h=e()*Math.PI*2,l=new ut(new nh(.13+e()*.1,1),t[r%3]);l.position.set(Math.cos(h)*c*e(),a,Math.sin(h)*c*e()),l.scale.y=.75+e()*.3,i.add(l)}return i},vanity({width:n=1}){const e=new vi({color:"#b9c7dc",roughness:.12,metalness:.9});return ln(V(re(n,.62,.48,se(hs,{rough:.6}),{r:.012}),0,.2,0),...us(n,.56,.23,.24,2,se(qs)),V(re(n+.03,.04,.5,se(es,{rough:.25}),{r:.012}),0,.82,0),V(ot(.19,.15,.1,se(es,{rough:.2})),0,.86,.02),V(ot(.012,.012,.2,se(br,{rough:.2,metal:.9}),10),0,.86,-.18),V(re(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return ln(V(re(1.7,.56,.78,se(es,{rough:.25}),{r:.1}),0,0,0),V(re(1.5,.02,.58,se("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),V(ot(.014,.014,.2,se(br,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=se(es,{rough:.25}),e=V(ot(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=V(ot(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,ln(V(re(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4}){const e=Bu("#2b2e37");return e.position.z=.5,e.rotation.y=Math.PI,ln(V(re(n,.04,.65,se(hs,{rough:.55}),{r:.012}),0,.72,0),...bi(n,.65,.72,se(wn),.06,.02),V(re(.56,.34,.025,se(wn,{rough:.3}),{r:.008}),0,.86,-.18),V(re(.2,.1,.12,se(wn),{r:.008}),0,.76,-.18),e)},wardrobe({width:n=1.6,height:e=2.1}){return ln(V(re(n,e,.6,se(es,{rough:.6}),{r:.015}),0,0,0),...us(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),se("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=rr(Math.round(n*100+e*7)),i=se(hs,{rough:.6}),s=ln(V(re(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(V(re(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const r=Math.round(e/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){const c=(e-.03)*(a/r);if(s.add(V(re(n,.03,.32,i,{r:0}),0,c,0)),a===r)break;let h=-n/2+.06;for(;h<n/2-.12;){const l=.03+t()*.04,d=.2+t()*.1;s.add(V(re(l,d,.2,se(o[Math.floor(t()*o.length)],{rough:.9}),{r:0}),h+l/2,c+.03,0)),h+=l+.004,t()<.12&&(h+=.12)}}return s},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,r=e/i,o=se("#d9d4cb",{rough:.9}),a=se(hs,{rough:.6}),c=new kt;for(let f=0;f<i;f++){const _=e/2-r*(f+.5);c.add(V(re(n,s*f+s-.03,r,o,{r:0}),0,0,_)),c.add(V(re(n+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,_))}const h=se(wn,{rough:.5}),l=Math.atan2(t,e),d=Math.hypot(t,e),u=V(re(.04,.04,d,h,{r:.015}),n/2-.03,t/2+.9,0);u.rotation.x=l,c.add(u);for(const f of[.1,.5,.9])c.add(V(re(.025,.9,.025,h,{r:0}),n/2-.03,t*f,e/2-e*f));return c}},la=Object.keys(gf);function Dx(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];default:return[.6,.6]}}function Ix(n){const e=new kt;for(const t of n){const i=gf[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=$i.degToRad(t.rot||0);const r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),e.add(s)}return e}const ll=n=>n==null?[]:Array.isArray(n)?n:[n],cl=n=>n.split(".")[1]||"",Ux=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),Nx={s:1,sec:1,min:60,h:3600};function ku(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function Fx(n){const e=On(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},r=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&r.set(m.device_id,[...r.get(m.device_id)||[],p]);const o=p=>s[p]?.device_id?r.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,c=new Map,h=Object.keys(i).filter(p=>p.startsWith("automation.")),l=await Promise.all(h.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let d=null;if(l.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{d=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{d=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:d?.get(p)||null,_=p=>ll(p).map(f).filter(Boolean),v=(p,m)=>{const y=p.action??p.service;return typeof y=="string"&&/\.turn_off$/.test(y)?[..._(p.target?.entity_id),..._(p.entity_id),..._(p.data?.entity_id)].includes(m):p.type==="turn_off"&&f(p.entity_id)===m};for(const[p,m]of l){if(!m)continue;const y=ll(m.actions??m.action).filter(L=>L&&L.enabled!==!1);for(const L of ll(m.triggers??m.trigger)){if(!L||L.enabled===!1)continue;const w=L.trigger??L.platform;if(w==="state"&&String(L.to)==="on"||w==="device"&&L.type==="turned_on")for(const C of _(L.entity_id)){const I=y.findIndex(x=>v(x,C));if(I<0)continue;const M=ku(L.for);let g=null;if(M)g={mode:"for",delay:M};else{const x=y.slice(0,I).filter(A=>A.delay!=null).reduce((A,D)=>A+(ku(D.delay)??NaN),0);x>0&&(g={mode:"delay",delay:x})}g&&c.set(C,[...c.get(C)||[],{...g,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const y=o(m),L=cl(m),w=(x,A)=>y.find(D=>a(D)===x)||(i[A]?A:null),T={entity:m,autos:c.get(m)||[]},C=w("auto_off_at",`sensor.${L}_auto_off_at`);C&&(T.tplink={at:C,enabled:w("auto_off_enabled",`switch.${L}_auto_off_enabled`),minutes:w("auto_off_minutes",`number.${L}_turn_off_in`)});const I=y.filter(x=>x.startsWith("number.")&&/timer|countdown/i.test(`${x} ${s[x]?.name||""}`)),M=(x,A)=>{let D=0;for(;D<x.length&&x[D]===A[D];)D++;return D},g=I.sort((x,A)=>M(cl(A),L)-M(cl(x),L))[0];g&&(T.countdown=g),(T.tplink||T.countdown||T.autos.length)&&t.set(p.id,T)}return t}function Ox(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!Ux(s))return null;const r=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const c=Date.parse(e[n.tplink.at]?.state),h=Number(e[n.tplink.minutes]?.state);c>t&&r.push({ends:c,total:Number.isFinite(h)&&h>0?h*60:0,how:"Auto-off"})}if(n.countdown){const c=e[n.countdown],h=Number(c?.state)*(Nx[c?.attributes?.unit_of_measurement]||1);if(h>0){const l=Date.parse(c.last_updated)+h*1e3,d=i.get(n.countdown),u=d&&d.since===s.last_changed?Math.max(d.total,h):h;i.set(n.countdown,{since:s.last_changed,total:u}),l>t&&r.push({ends:l,total:u,how:"Timer"})}}for(const c of n.autos){const h=e[c.automation];if(!h||h.state!=="on")continue;let l=null;if(c.mode==="for")l=Date.parse(s.last_changed)+c.delay*1e3;else if(h.attributes?.current>0){const d=Date.parse(h.attributes.last_triggered);d>=Date.parse(s.last_changed)-1e4&&(l=d+c.delay*1e3)}l>t&&r.push({ends:l,total:c.delay,how:c.name})}if(!r.length)return null;const o=r.sort((c,h)=>c.ends-h.ends)[0],a=(o.ends-t)/1e3;return{left:a,total:Math.max(o.total,a),how:o.how}}function _f(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function Bx(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=r=>String(r).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function hl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function kx(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const r=new Map;let o=!1;const a=async()=>{try{s=await Fx(n)}catch{s=new Map}o||e?.(s)};a();const c=setInterval(a,600*1e3),h=setInterval(()=>{const l=On()?.states;if(!l||!s.size)return;const d=new Map;for(const[u,f]of s){const _=Ox(f,l,Date.now(),r);_&&d.set(u,_)}t?.(d)},i);return()=>{o=!0,clearInterval(h),clearInterval(c)}}const Lo=128,zx=.024;function Hx(){const n=document.createElement("canvas");n.width=n.height=Lo;const e=n.getContext("2d"),t=new bs(n);t.colorSpace=gn;const i=new aa(new Wr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(zx),i.renderOrder=11,i.visible=!1;let s="";function r(o){const a=Math.max(0,Math.min(1,o.left/(o.total||o.left||1))),c=_f(o.left),h=o.left<60,l=`${c}|${Math.round(a*240)}|${h}`;if(l===s)return!1;s=l;const d=Lo/2;return e.clearRect(0,0,Lo,Lo),e.beginPath(),e.arc(d,d,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(d,d,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(d,d,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=h?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${c.length>3?30:36}px system-ui, sans-serif`,e.fillText(c,d,d-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",d,d+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:r}}const Gx=new URL("media/tv-film.mp4",document.baseURI).href;class Vx{constructor(){const e=document.createElement("video");e.src=Gx,e.muted=!0,e.loop=!0,e.playsInline=!0,e.preload="auto",e.crossOrigin="anonymous",this.video=e,this.texture=new K0(e),this.texture.colorSpace=gn,this.color=new Je("#2e5a78"),this.fresh=!1,this.playing=!1,this.sampleAt=0,this.probe=document.createElement("canvas"),this.probe.width=this.probe.height=4,this.pg=this.probe.getContext("2d",{willReadFrequently:!0});const t=()=>{this.fresh=!0,this.playing&&(this.cb=e.requestVideoFrameCallback?.(t))};this.onFrame=t}play(){this.playing||(this.playing=!0,this.video.play().catch(()=>{}),this.video.requestVideoFrameCallback&&(this.cb=this.video.requestVideoFrameCallback(this.onFrame)))}pause(){this.playing&&(this.playing=!1,this.video.pause())}tick(){if(!this.playing)return!1;const e=performance.now();if(!(this.video.requestVideoFrameCallback?this.fresh:!0)||e-(this.last||0)<38)return!1;if(this.fresh=!1,this.last=e,e>this.sampleAt&&this.video.readyState>=2){this.sampleAt=e+250;try{this.pg.drawImage(this.video,0,0,4,4);const i=this.pg.getImageData(0,0,4,4).data;let s=0,r=0,o=0;for(let c=0;c<i.length;c+=4)s+=i[c],r+=i[c+1],o+=i[c+2];const a=i.length/4;this.color.setRGB(s/a/255,r/a/255,o/a/255,gn).multiplyScalar(1.6)}catch{}}return!0}}const wr=[[2200,new Je("#ff9438")],[3e3,new Je("#ffbd7a")],[4200,new Je("#ffe2c2")],[6500,new Je("#dfe9ff")]];function Wx(n,e=new Je){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<wr.length-1;i++){const[s,r]=wr[i],[o,a]=wr[i+1];if(t<=o)return e.copy(r).lerp(a,(t-s)/(o-s))}return e.copy(wr[wr.length-1][1])}function Zo(n,e=new Je){return n.color?e.set(n.color):Wx(n.temp,e)}const ki="#23262e";function Nt(){return new vi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ys(n,e){const t=new rf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function mn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:r=0}={}){const o=new ga(16777215,0,i,2);return o.position.set(s,e,r),t&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=n,o.userData.canShadow=o.castShadow,o}const $x={ceiling(n,e){const t=n.y??e-.14;return{parts:[V(ot(.012,.012,e-t-.05,se(ki),8),0,t+.05,0)],glow:[V(ot(.27,.27,.055,Nt(),40),0,t,0)],lights:[Ys(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new ut(new is(.17,32,20),Nt());return i.position.set(0,t,0),{parts:[V(ot(.006,.006,e-t-.15,se(ki),6),0,t+.15,0),V(ot(.04,.05,.05,se(ki,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[Ys(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>V(ot(.055,.045,.1,Nt(),20),s,t-.05,0));return{parts:[V(re(.95,.03,.05,se(ki,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[Ys(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=ot(.14,.19,.3,Nt(),32);return{parts:[V(ot(.15,.16,.025,se(ki,{rough:.4,metal:.5})),0,0,0),V(ot(.011,.011,1.3,se(ki,{rough:.4,metal:.5}),8),0,.02,0)],glow:[V(e,0,1.28,0)],lights:[mn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[V(ot(.065,.075,.02,se(ki,{rough:.4,metal:.5})),0,e,0),V(ot(.01,.01,.18,se(ki,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[V(ot(.085,.125,.17,Nt(),28),0,e+.18,0)],lights:[mn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(mn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[V(re(t,.022,.022,Nt(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=se("#c9a25a",{rough:.28,metal:.85}),s=Nt(),r=[V(ot(.008,.008,e-t-.12,i,8),0,t+.12,0),V(ot(.07,.03,.06,i,20),0,e-.06,0),V(new ut(new is(.075,24,16),i),0,t+.05,0),V(ot(.02,.05,.12,i,16),0,t-.1,0)],o=new ut(new pi(.4,.008,8,64),i);o.rotation.x=Math.PI/2,r.push(V(o,0,t-.02,0));const a=[],c=6;for(let h=0;h<c;h++){const l=h/c*Math.PI*2,d=Math.cos(l)*.4,u=Math.sin(l)*.4,f=re(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-l,r.push(V(f,0,t+.03,0)),r.push(V(ot(.028,.02,.05,i,14),d,t+.03,u));const _=new ut(new is(.038,16,12),s);_.scale.y=1.35,a.push(V(_,d,t+.12,u))}for(let h=0;h<12;h++){const l=(h+.5)/12*Math.PI*2,d=new ut(new ih(.022),s);d.scale.y=1.8,a.push(V(d,Math.cos(l)*.4,t-.09,Math.sin(l)*.4))}return{parts:r,glow:a,lights:[mn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=se("#b8925a",{rough:.35,metal:.75});return{parts:[V(re(.07,.16,.02,t,{r:.006}),0,e-.08,.11),V(re(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[V(ot(.05,.05,.2,Nt(),24),0,e-.1,.2)],lights:[mn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),mn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(mn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:o,z:.35}))}return{parts:[V(re(t,.045,.04,se("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[V(re(t-.02,.014,.012,Nt(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=se("#1d1f24",{rough:.45,metal:.4}),r=Math.max(2,Math.round(i/.55)),o=[V(re(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let l=0;l<r;l++){const d=-i/2+i/r*(l+.5);o.push(V(ot(.008,.008,.05,s,8),d,t-.085,0)),o.push(V(ot(.035,.04,.12,s,18),d,t-.2,0)),a.push(V(ot(.03,.03,.006,Nt(),18),d,t-.206,0))}const c=Math.max(1,Math.min(3,Math.round(i/1.2))),h=[];for(let l=0;l<c;l++){const d=-i/2+i/c*(l+.5),u=Ys((n.intensity??18)/c,t-.22);u.position.x=d,u.target.position.x=d,l>0&&(u.castShadow=!1,u.userData.canShadow=!1),h.push(u)}return{parts:o,glow:a,lights:h,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(mn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[V(re(i,.02,.07,se("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[V(re(i-.02,.008,.05,Nt(),{r:.002}),0,t-.026,0)],lights:r,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(mn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[V(re(i,.1,.035,se("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),V(re(i,.02,.16,se("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[V(re(i-.04,.012,.012,Nt(),{r:.003}),0,t+.03,-.02)],lights:r,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=se("#2b2e33",{rough:.55,metal:.35});return{parts:[V(ot(.05,.06,.5,t,20),0,e,0),V(ot(.075,.075,.025,t,24),0,e+.58,0)],glow:[V(ot(.052,.052,.08,Nt(),20),0,e+.5,0)],lights:[mn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[V(ot(.065,.065,.012,se("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[V(ot(.047,.047,.006,Nt(),24),0,t-.017,0)],lights:[Ys(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=se("#b8925a",{rough:.3,metal:.8}),s=re(.02,.02,.14,i,{r:.006});return{parts:[V(re(.06,.08,.015,i,{r:.006}),0,e-.04,.11),V(s,0,e-.01,.18),V(re(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[V(re(t-.04,.006,.03,Nt(),{r:.002}),0,e-.021,.255)],lights:[mn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[V(re(.12,.07,.015,se("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[V(re(.09,.012,.01,Nt(),{r:.003}),0,e-.026,.118)],lights:[mn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[V(ot(.075,.075,.012,se("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[V(ot(.055,.055,.014,Nt(),24),0,e+.001,0)],lights:[mn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=se("#1f2125",{rough:.5,metal:.4}),i=ot(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[V(re(.06,.16,.02,t,{r:.006}),0,e-.08,.11),V(re(.03,.03,.1,t,{r:.006}),0,e+.02,.16),V(re(.17,.02,.17,t,{r:.004}),0,e-.3,.27),V(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,r])=>V(re(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+r*.078))],glow:[V(re(.13,.22,.13,Nt(),{r:.01}),0,e-.27,.27)],lights:[mn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=se("#1d1f24",{rough:.5}),s=[V(ot(.12,.12,.025,i,28),0,e-.025,0)],r=[],o=Nt(),a=[0,.18,.08,.26,.12];return a.forEach((c,h)=>{const l=h/a.length*Math.PI*2,d=h===0?0:.17,u=Math.cos(l)*d,f=Math.sin(l)*d,_=t+.15-c;s.push(V(ot(.004,.004,e-_-.07,i,6),u,_+.07,f)),r.push(V(new ut(new is(.075,24,16),o),u,_,f))}),{parts:s,glow:r,lights:[mn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new ut(new pi(i,.022,12,96),Nt());s.rotation.x=Math.PI/2;const r=[];for(let o=0;o<3;o++){const a=o/3*Math.PI*2;r.push(V(ot(.003,.003,e-t,se("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:r,glow:[V(s,0,t,0)],lights:[mn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=se("#2a2c30",{rough:.45,metal:.5}),i=new kt;i.add(V(re(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(V(re(.2,.13,.01,Nt(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],r=Ys(n.intensity??14,e-.1);return r.position.z=.3,r.target.position.set(0,0,3.2),{parts:[V(re(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[r],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=se("#eceef0",{rough:.35}),i=se("#18191d",{rough:.6}),s=new ut(new pi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const r=new ut(new pi(.045,.008,8,40),Nt());return{parts:[V(re(.24,.36,.1,t,{r:.03}),0,e-.18,.16),V(re(.19,.3,.004,i,{r:.02}),0,e-.15,.211),V(s,.17,e-.06,.16),V(re(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[V(r,0,e+.02,.215)],lights:[mn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){const e=se(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=se("#1b2633",{rough:.08,metal:.4}),i=se("#141518",{rough:.8}),s=se("#b9bdc3",{rough:.3,metal:.85}),r=[V(re(1.86,.5,4.6,e,{r:.16}),0,.2,0),V(re(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),V(re(1.5,.06,2,e,{r:.03}),0,1.11,-.3),V(re(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),V(re(1.66,.12,.04,se("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),V(re(1.66,.06,.04,se("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const c of[-1,1]){for(const h of[-1,1]){const l=ot(.34,.34,.24,i,28);l.geometry.translate(0,-.12,0),l.rotation.z=Math.PI/2,r.push(V(l,c*.82,.34,h*1.45));const d=ot(.22,.22,.02,s,20);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(V(d,c*.95,.34,h*1.45))}r.push(V(re(.08,.06,.2,e,{r:.02}),c*.95,.78,.55))}const o=re(.02,.09,.14,Nt(),{r:.01}),a=re(1.2,.015,.02,Nt(),{r:.006});return{parts:r,glow:[V(o,-.935,.66,-1.5),V(a,0,.74,.7)],lights:[mn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=se(n.color||"#d8cbb8",{rough:.95}),r=ot(.014,.014,t+.2,se("#2a2b2f",{rough:.4,metal:.6}),10);r.geometry.translate(0,-(t+.2)/2,0),r.rotation.z=Math.PI/2;const o=h=>{const l=new kt,d=8,u=t/2/d;for(let f=0;f<d;f++){const _=(f+.5)*u*-h;l.add(V(re(u*1.08,i-.04,.025,s,{r:.008}),_,.02,.2+(f%2?.025:-.005)))}return l.position.x=h*t/2,l.userData.anim=!0,l},a=o(-1),c=o(1);return{parts:[V(r,0,i+.02,.2),a,c],glow:[],lights:[],cover:h=>{const l=1-.82*h;a.scale.x=l,c.scale.x=l},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=se("#e6e4df",{rough:.5}),r=se("#d9d7d1",{rough:.55}),o=.06,a=Math.max(1,Math.round(i/o)),c=new kt;c.userData.anim=!0;const h=[];for(let d=0;d<a;d++){const u=V(re(e,o-.008,.02,r,{r:.006}),0,t-.18-(d+1)*o,.2);h.push(u),c.add(u)}const l=V(re(e,.035,.03,s,{r:.008}),0,0,.2);return c.add(l),{parts:[V(re(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),V(re(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),V(re(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),c],glow:[],lights:[],cover:d=>{const u=Math.round(a*(1-d));h.forEach((f,_)=>{f.visible=_<u}),l.position.y=t-.18-u*o-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[V(re(.085,.125,.012,se("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[V(re(.032,.062,.014,Nt(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=se("#3a3d44",{rough:.6});return{parts:[V(re(.075,.12,.012,se("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),V(re(.03,.028,.004,t,{r:.003}),0,e+.014,.118),V(re(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[V(re(.012,.012,.006,Nt(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=se("#9aa0a8",{rough:.35,metal:.7}),s=new kt;for(let r=0;r<4;r++){const o=V(re(.62,.012,.13,se("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new kt;a.add(o),a.rotation.y=r*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[V(ot(.012,.012,e-t-.12,i,8),0,t+.12,0),V(ot(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[V(new ut(new is(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Nt()),0,t+.04,0)],lights:n.hasLight===!1?[]:[mn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=se("#1c1e22",{rough:.55}),r=se("#2c3036",{rough:.45,metal:.3}),o=(v,p,m,y,L)=>{const w=new ut(v,p);return w.position.set(m,y,L),w},a=(v,p,m,y=r)=>o(new pi(v,p,6,48),y,0,t,m),c=o(new Xn(i,i,.11,48,1,!0),s,0,t,0);c.rotation.x=Math.PI/2,c.material=s.clone(),c.material.side=ai;const h=v=>Array.from({length:8},(p,m)=>{const y=o(new Xn(.0025,.0025,i*2-.01,4),r,0,t,v);return y.rotation.z=m*Math.PI/8,y}),l=o(new Xn(.065,.075,.07,28),s,0,t,-.085);l.rotation.x=Math.PI/2;const d=o(new Xn(.035,.035,.008,24),se("#3a3e46",{rough:.4,metal:.4}),0,t,.06);d.rotation.x=Math.PI/2;const u=new kt;for(let v=0;v<3;v++){const p=new kt;p.add(V(re(.12,.075,.006,se("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=v*Math.PI*2/3,u.add(p)}u.position.set(0,t,.012);const f=v=>V(re(.022,t-e+.01,.035,s,{r:.008}),v,e+.02,0),_=v=>{const p=o(new Xn(.026,.026,.02,20),r,v,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[V(re(.38,.035,.2,s,{r:.016}),0,e,-.01),V(ot(.022,.022,.014,r,20),.12,e+.035,.05),f(-i-.014),f(i+.014),_(-i-.03),_(i+.03),c,l,d,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...h(.055),a(i,.008,-.055),a(.11,.003,-.055),...h(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=se(ki,{rough:.5,metal:.3}),t=new kt;for(let i=0;i<3;i++){const s=new kt;s.add(V(re(.16,.06,.01,se("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[V(ot(.16,.18,.03,e,24),0,0,0),V(ot(.015,.015,.97,e,8),0,.03,0),V(ot(.07,.07,.12,e,20),0,1,0),V(new ut(new pi(.2,.008,6,40),e),0,1.05,.09),t],glow:[V(re(.02,.02,.01,Nt()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new vi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Vx;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[V(re(t+.03,t*.58,.04,se("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[V(re(.3,.02,.18,se("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),V(re(.06,.03,.03,se("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[V(re(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[mn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[V(re(t,.065,.12,se("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),V(re(t-.04,.045,.004,se("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[V(re(.05,.008,.004,Nt(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=se("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[V(ot(.11,.12,.02,t,20),0,0,0),V(ot(.012,.012,e-.1,t,8),0,.02,0)],V(re(.14,.2,.13,t,{r:.015}),0,e-.1,0),V(ot(.045,.045,.006,se("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),V(ot(.018,.018,.006,se("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[V(re(.012,.012,.004,Nt()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return zu(n,"#9cc8ff")},fridge(){const n=se("#c5c9d0",{rough:.35,metal:.5}),e=se("#70747c",{metal:.7,rough:.3});return{parts:[V(re(.7,1.92,.68,n,{r:.025}),0,0,0),V(re(.66,.008,.005,se("#7c8088"),{r:0}),0,1.25,.34),V(re(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),V(re(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[V(re(.06,.02,.006,Nt(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return zu(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[V(re(.07,.05,.025,se("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[V(re(.012,.012,.004,Nt(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=se("#2b3038",{rough:.35,metal:.6}),e=se("#15171b",{rough:.8}),t=se("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,r=.57,o=(C,I,M=.022,g=n)=>{const x=new $(0,C[0],C[1]),A=new $(0,I[0],I[1]),D=new ut(new Xn(M,M,x.distanceTo(A),12),g);return D.position.copy(x).add(A).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new $(0,1,0),A.clone().sub(x).normalize()),D},a=C=>{const I=[],M=new ut(new pi(i,.03,10,48),e),g=new ut(new pi(i-.035,.011,8,48),t);for(const A of[M,g])A.rotation.y=Math.PI/2,A.position.set(0,s,C),I.push(A);for(let A=0;A<8;A++){const D=new ut(new Xn(.003,.003,(i-.04)*2,4),t);D.rotation.x=A*Math.PI/8,D.position.set(0,s,C),I.push(D)}const x=new ut(new Xn(.03,.03,.1,16),t);return x.rotation.z=Math.PI/2,x.position.set(0,s,C),I.push(x),I},c=[.3,-.05],h=[.8,-.2],l=[.9,.4],d=[.7,.46],u=new ut(new Xn(.075,.075,.07,24),se("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-r);const f=new ut(new Xn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,c[0],c[1]);const _=o([c[0]+.16,c[1]+.03],[c[0]-.16,c[1]-.03],.012,t);_.position.x=.07;const v=Math.atan2(d[1]-c[1],d[0]-c[0]),p=[(c[0]+d[0])/2,(c[1]+d[1])/2],m=[Math.sin(v)*.06,-Math.cos(v)*.06],y=new ut(new Wn(.09,.4,.085),se("#1d2026",{rough:.45}));y.rotation.x=v,y.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const L=new ut(new Wn(.094,.16,.012),Nt());L.rotation.x=v,L.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const w=V(re(.15,.05,.26,e,{r:.02}),0,.93,-.28),T=new ut(new Xn(.014,.014,.62,12),e);return T.rotation.z=Math.PI/2,T.position.set(0,1.02,.34),{parts:[...a(-r),...a(r),u,f,_,y,w,T,o(c,d,.03),o(c,h,.024),o(h,l,.022),o(d,l,.03),o(c,[s,-r],.015),o([h[0]-.03,h[1]-.01],[s,-r],.014),o(d,[s,r],.018),o(h,[.93,-.25],.014,t),o(l,[1.02,.34],.016)],glow:[L],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[V(re(e,e,e,se("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[V(re(.03,.03,.006,Nt()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function zu(n,e){const r=se("#eef0f2",{rough:.45}),o=se("#b9bec7",{rough:.25,metal:.8}),a=se("#2a2e36",{rough:.5}),c=new kt,h=new vi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),l=V(new ut(new th(.14,32),h),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=V(re(.025,.1,.01,se("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),_=new kt;_.add(f),_.rotation.z=u*Math.PI*2/3,c.add(_)}c.position.set(0,.4,.6/2+.012);const d=new ut(new pi(.17,.022,10,40),o);return d.position.set(0,.4,.6/2+.012),{parts:[V(re(.6,.85,.6,r,{r:.03}),0,0,0),V(re(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),V(ot(.03,.03,.02,o,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),d,c],glow:[l,V(re(.03,.012,.006,Nt(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:c,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Er=null;function Xx(){if(Er)return Er;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Er=new bs(n),Er.userData.shared=!0,Er}const Hu=new Je,Gu={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class qx{constructor(e,t){this.cfg=e,this.id=e.id;const i=$x[e.type](e,t);this.group=new kt,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=$i.degToRad(e.rot||0),this.model=new kt,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const c of[...i.parts,...i.glow])c.parent||(c.position.y-=this.pivotY,c.castShadow=!1,c.receiveShadow=!1,this.model.add(c));this.group.add(this.model),this.glow=i.glow.map(c=>c.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const c of this.glow)c.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new aa(new Wr({map:Xx(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Gu[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Gu[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const c of this.lights)this.group.add(c),c.target&&this.group.add(c.target);const[s,r,o,a]=i.hit;this.hit=new ut(new Wn(s,r,o),new ci),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Je("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,Zo(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=Hx(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.lightOn&&this.goal>0?this.movie.play():this.movie.pause(),this.level>.02&&this.movie.tick())){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(Hu.set("#5b6b93")),s.color.copy(Hu.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}const Vu=new _i,Do=new $;class vf extends am{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ft(e,3)),this.setAttribute("uv",new Ft(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new vc(t,6,1);return this.setAttribute("instanceStart",new Ri(i,3,0)),this.setAttribute("instanceEnd",new Ri(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new vc(t,6,1);return this.setAttribute("instanceColorStart",new Ri(i,3,0)),this.setAttribute("instanceColorEnd",new Ri(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new J0(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Vu.setFromBufferAttribute(t),this.boundingBox.union(Vu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Do.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Do)),Do.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Do));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}He.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new st},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:ys.merge([He.common,He.fog,He.line]),vertexShader:`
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
		`};class xf extends vn{constructor(e){super({type:"LineMaterial",uniforms:ys.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ul=new Jt,Wu=new $,$u=new $,Tn=new Jt,An=new Jt,yi=new Jt,dl=new $,fl=new en,Cn=new mm,Xu=new $,Io=new _i,Uo=new Xr,Si=new Jt;let Ei,gs;function qu(n,e,t){return Si.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Si.multiplyScalar(1/Si.w),Si.x=gs/t.width,Si.y=gs/t.height,Si.applyMatrix4(n.projectionMatrixInverse),Si.multiplyScalar(1/Si.w),Math.abs(Math.max(Si.x,Si.y))}function Yx(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Cn.start.fromBufferAttribute(s,a),Cn.end.fromBufferAttribute(r,a),Cn.applyMatrix4(t);const h=new $,l=new $;Ei.distanceSqToSegment(Cn.start,Cn.end,l,h),l.distanceTo(h)<gs*.5&&e.push({point:l,pointOnLine:h,distance:Ei.origin.distanceTo(l),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Kx(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),d=-e.near;Ei.at(1,yi),yi.w=1,yi.applyMatrix4(e.matrixWorldInverse),yi.applyMatrix4(i),yi.multiplyScalar(1/yi.w),yi.x*=r.x/2,yi.y*=r.y/2,yi.z=0,dl.copy(yi),fl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,f=l;u<f;u++){if(Tn.fromBufferAttribute(c,u),An.fromBufferAttribute(h,u),Tn.w=1,An.w=1,Tn.applyMatrix4(fl),An.applyMatrix4(fl),Tn.z>d&&An.z>d)continue;if(Tn.z>d){const L=Tn.z-An.z,w=(Tn.z-d)/L;Tn.lerp(An,w)}else if(An.z>d){const L=An.z-Tn.z,w=(An.z-d)/L;An.lerp(Tn,w)}Tn.applyMatrix4(i),An.applyMatrix4(i),Tn.multiplyScalar(1/Tn.w),An.multiplyScalar(1/An.w),Tn.x*=r.x/2,Tn.y*=r.y/2,An.x*=r.x/2,An.y*=r.y/2,Cn.start.copy(Tn),Cn.start.z=0,Cn.end.copy(An),Cn.end.z=0;const v=Cn.closestPointToPointParameter(dl,!0);Cn.at(v,Xu);const p=$i.lerp(Tn.z,An.z,v),m=p>=-1&&p<=1,y=dl.distanceTo(Xu)<gs*.5;if(m&&y){Cn.start.fromBufferAttribute(c,u),Cn.end.fromBufferAttribute(h,u),Cn.start.applyMatrix4(o),Cn.end.applyMatrix4(o);const L=new $,w=new $;Ei.distanceSqToSegment(Cn.start,Cn.end,w,L),t.push({point:w,pointOnLine:L,distance:Ei.origin.distanceTo(w),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Yu extends ut{constructor(e=new vf,t=new xf({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)Wu.fromBufferAttribute(t,o),$u.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Wu.distanceTo($u);const r=new vc(s,2,1);return e.setAttribute("instanceDistanceStart",new Ri(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ri(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ei=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;gs=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Uo.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=gs*.5;else{const d=Math.max(s.near,Uo.distanceToPoint(Ei.origin));h=qu(s,d,c.resolution)}if(Uo.radius+=h,Ei.intersectsSphere(Uo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Io.copy(a.boundingBox).applyMatrix4(o);let l;if(i)l=gs*.5;else{const d=Math.max(s.near,Io.distanceToPoint(Ei.origin));l=qu(s,d,c.resolution)}Io.expandByScalar(l),Ei.intersectsBox(Io)!==!1&&(i?Yx(this,t):Kx(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(ul),this.material.uniforms.resolution.value.set(ul.z,ul.w))}}const Gn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},pl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},Zx={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Mf={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},No=72,Jx=2.5,Ku=.02;class jx{constructor(e){this.cfg=e,this.id=e.id,this.group=new kt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=Mf[e.wall];const t=new kt;t.position.z=.1+.105;const i=se("#f3f4f6",{rough:.35});this.led=new vi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=re(.8,.012,.075,se("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new kt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new bs(this.canvas),this.tex.colorSpace=gn;const s=se("#fbfbfc",{rough:.18}),r=se("#d9dce1",{rough:.5}),o=[];for(let h=0;h<7;h++)o.push(V(re(.84,.004,.008,r,{r:0}),0,.145,-.075+h*.022));this.screen=new ut(new Ii(.1,.0375),new ci({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(V(re(.94,.29,.21,i,{r:.05}),0,-.145,0),V(re(.9,.2,.012,s,{r:.006}),0,-.075,.104),V(re(.82,.03,.09,se("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),V(re(.94,.006,.012,se("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...o,V(re(.115,.05,.004,se("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),V(this.screen,.3,.005,.1135),V(re(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:r}),this.shown=null,this.drawScreen({on:!1}),t.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new ga(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const c=new vf;if(c.setPositions(new Float32Array(No*6)),c.setColors(new Float32Array(No*6)),this.flowPos=c.attributes.instanceStart.data,this.flowCol=c.attributes.instanceColorStart.data,this.flowPos.setUsage(Rh),this.flowCol.setUsage(Rh),this.flow=new Yu(c,new xf({linewidth:2.4,vertexColors:!0,blending:Qo,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Ku-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let h=1;h<4;h++){const l=new kt;l.rotation.y=h*Math.PI/2;const d=new Yu(c,this.flow.material);d.frustumCulled=!1,d.position.copy(this.flow.position),d.visible=!1,d.userData.anim=!0,l.add(d),this.group.add(l),this.flows.push(d)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Ku-(e.y+this.flow.position.y),this.seeds=Array.from({length:No},(h,l)=>({phase:l*.618034%1,u:l*.381966%1*2-1,speed:.8+l*.7548%1*.5,wobble:l*2.399%(Math.PI*2)})),this.hit=new ut(new Wn(1.2,.6,.6),new ci),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Je(Gn.cool),this.goalColor=this.color.clone(),this.speed=pl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:r}){const o=se("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(V(re(.64,.035,.64,s,{r:.012}),0,-.035,0),V(re(.38,.004,.38,r,{r:.004}),0,-.038,0),V(this.screen,.2,-.039,.2),V(re(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const c=re(.46,.006,.05,o,{r:.004}),h=new kt;h.rotation.y=a*Math.PI/2,h.add(V(c,0,-.04,.25)),t.add(h)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(V(re(1.2,.02,.16,s,{r:.006}),0,-.02,0),V(re(1.12,.004,.1,o,{r:.002}),0,-.022,0),V(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(V(re(1.1,.006,.006,r,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(V(re(.52,1.76,.3,i,{r:.05}),0,0,0),V(re(.48,1.3,.012,s,{r:.01}),0,.08,.15),V(re(.42,.2,.012,o,{r:.01}),0,1.42,.152),V(this.screen,0,1.2,.158),V(re(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new Je(Gn[e.mode]||Gn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Gn[e.mode]||Gn.cool),this.speed=pl[e.fan]??pl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:Zx[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=$i.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=$i.degToRad(this.angle),s=Math.sin(i),r=Math.cos(i),{r:o,g:a,b:c}=this.color,h=(l,d,u,f)=>{const _=Jx*d,v=.36+.5*d,p=Math.sin(this.clock*1.6+l.wobble+d*5)*.035*d,m=-s*_-.35*d*d,y=Math.max(0,this.floorY-m);u[f]=l.u*(v+y*.5)+p,u[f+1]=m+y,u[f+2]=r*_+y*.6};for(let l=0;l<No;l++){const d=this.seeds[l],u=(d.phase+this.clock*this.speed*d.speed)%1,f=Math.max(0,u-.085);h(d,u,e.array,l*6),h(d,f,e.array,l*6+3);const _=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;t.array[l*6]=o*_,t.array[l*6+1]=a*_,t.array[l*6+2]=c*_,t.array[l*6+3]=o*_*.1,t.array[l*6+4]=a*_*.1,t.array[l*6+5]=c*_*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class Qx{constructor(e){this.cfg=e,this.id=e.id,this.group=new kt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=Mf[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new bs(this.canvas),this.tex.colorSpace=gn;const t=new kt;t.position.z=.11,this.led=new vi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(V(re(.11,.14,.022,se("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),V(new ut(new Ii(.084,.105),new ci({map:this.tex,toneMapped:!1})),0,.008,.0125),V(re(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new ga(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ut(new Wn(.45,.45,.4),new ci),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Je(Gn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new Je(Gn[e.mode]||Gn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Gn[e.mode]||Gn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const eM=n=>n.type==="thermostat"?new Qx(n):new jx(n),ca=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Un=.04,tM=1/0,nM=.45,Zu=.6;function Ju(n,e,t,i){const s=2*i+1;let r=Float32Array.from(n);const o=new Float32Array(e*t);for(let a=0;a<3;a++){for(let c=0;c<t;c++){const h=c*e;let l=0;for(let d=0;d<=i&&d<e;d++)l+=r[h+d];for(let d=0;d<e;d++)o[h+d]=l/s,d+i+1<e&&(l+=r[h+d+i+1]),d-i>=0&&(l-=r[h+d-i])}for(let c=0;c<e;c++){let h=0;for(let l=0;l<=i&&l<t;l++)h+=o[l*e+c];for(let l=0;l<t;l++)r[l*e+c]=h/s,l+i+1<t&&(h+=o[(l+i+1)*e+c]),l-i>=0&&(h-=o[(l-i)*e+c])}}return r}const ju=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function iM(n,e,t){const i=new kt,s=new Map,{minX:r,minZ:o,maxX:a,maxZ:c}=t.bounds,h=Math.max(1,Math.ceil((a-r)/Un)),l=Math.max(1,Math.ceil((c-o)/Un)),d=n.roomParts.filter(T=>T.level===t.id),u=[...new Set(d.map(T=>T.id))],f=new Int16Array(h*l).fill(-1);for(const T of d){const C=u.indexOf(T.id),I=Math.max(0,Math.floor((T.x-r)/Un)),M=Math.min(h,Math.ceil((T.x+T.w-r)/Un)),g=Math.max(0,Math.floor((T.z-o)/Un)),x=Math.min(l,Math.ceil((T.z+T.d-o)/Un));for(let A=g;A<x;A++)f.fill(C,A*h+I,A*h+M)}const _=new Set(e.flatMap(T=>T.members)),v=n.lights.filter(T=>T.level===t.id&&!T.plate&&(_.has(T.id)||!T.dumb&&!T.device));if(!v.length)return{group:i,meshes:s};const p=v.map(T=>u.indexOf(T.room)),m=u.map((T,C)=>v.map((I,M)=>M).filter(I=>p[I]===C)),y=new Int16Array(h*l).fill(-1),L=new Float32Array(h*l).fill(1/0);for(let T=0;T<l;T++){const C=o+(T+.5)*Un;for(let I=0;I<h;I++){const M=f[T*h+I];if(M<0)continue;const g=r+(I+.5)*Un;let x=1/0,A=-1;for(const D of m[M]){const k=g-v[D].pos[0],F=C-v[D].pos[1],P=k*k+F*F;P<x&&(x=P,A=D)}y[T*h+I]=A,L[T*h+I]=Math.sqrt(x)}}const w=Math.max(1,Math.round(nM/Un));return e.forEach((T,C)=>{const I=new Set(v.map((X,Z)=>T.members.includes(X.id)?Z:-1).filter(X=>X>=0));if(!I.size)return;const M=new Set([...I].map(X=>u.indexOf(v[X].room)));let g=0;const x=[...I];for(let X=0;X<x.length;X++)for(let Z=X+1;Z<x.length;Z++)g=Math.max(g,Math.hypot(v[x[X]].pos[0]-v[x[Z]].pos[0],v[x[X]].pos[1]-v[x[Z]].pos[1]));const A=Math.max(Zu+.3,Math.min(tM,1.05*g/2)),D=new Float32Array(h*l);for(let X=0;X<h*l;X++)I.has(y[X])&&L[X]<A&&M.has(f[X])&&(D[X]=1);for(const X of I){const[Z,Ae]=v[X].pos,Ze=Math.ceil(Zu/Un),Ue=Math.round((Z-r)/Un),gt=Math.round((Ae-o)/Un);for(let Vt=Math.max(0,gt-Ze);Vt<Math.min(l,gt+Ze+1);Vt++)for(let dt=Math.max(0,Ue-Ze);dt<Math.min(h,Ue+Ze+1);dt++)(dt-Ue)**2+(Vt-gt)**2<=Ze*Ze&&M.has(f[Vt*h+dt])&&(D[Vt*h+dt]=1)}const k=new Float32Array(h*l);for(let X=0;X<h*l;X++)M.has(f[X])&&(k[X]=1);const F=Ju(D,h,l,w),P=Ju(k,h,l,w),z=new Float32Array(h*l);for(let X=0;X<h*l;X++)z[X]=k[X]&&P[X]>.001?F[X]/P[X]:0;const b=document.createElement("canvas");b.width=h,b.height=l;const U=b.getContext("2d"),N=U.createImageData(h,l),W=new Je(T.color||ca[C%ca.length]),[B,ce,oe]=[W.r*255,W.g*255,W.b*255];for(let X=0;X<h*l;X++){const Z=z[X],Ae=ju(.4,.5,Z),Ze=Ae*(1-ju(.5,.62,Z)),Ue=Ae*.32+Ze*.68;N.data[X*4]=B,N.data[X*4+1]=ce,N.data[X*4+2]=oe,N.data[X*4+3]=Math.round(Ue*255)}U.putImageData(N,0,0);const De=new bs(b);De.colorSpace=gn;const Fe=new ut(new Ii(h*Un,l*Un),new ci({map:De,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Fe.rotation.x=-Math.PI/2,Fe.position.set(r+h*Un/2,.008+(e.length-C)*.002,o+l*Un/2),Fe.renderOrder=2+e.length-C;const qe=new Uint8Array(h*l);for(let X=0;X<h*l;X++)qe[X]=z[X]>.45?1:0;Fe.userData={kind:"zone",id:T.id,level:0,goal:0,mask:qe,W:h,H:l},i.add(Fe),s.set(T.id,Fe)}),{group:i,meshes:s}}const sM=4;function rM(){const n=new vi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new ut(new eh(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new ut(new is(.12,20,14),n);t.position.y=1.08+.12;const i=new kt;i.add(e,t);const s=new ut(new sh(.22,.3,40),new ci({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ai}));s.rotation.x=-Math.PI/2,s.position.y=.01;const r=new kt;return r.add(i,s),r.visible=!1,{g:r,person:i,mat:n,ring:s}}function oM(n,e){const t=new Map,i=n.furniture.filter(c=>c.type==="bed"&&Array.isArray(c.pos)),s=c=>n.roomParts.filter(h=>h.id===c),r=new Set(n.rooms.filter(c=>c.showHuman===!1).map(c=>c.id)),o=(c,h,l)=>c.find(d=>h>=d.x&&h<=d.x+d.w&&l>=d.z&&l<=d.z+d.d);for(const c of n.lights.filter(h=>h.type==="presence")){const h=rM();e(c.level)?.add(h.g),t.set(c.id,{cfg:c,...h,state:null,level:0,goal:0,clock:0,target:new $,lying:!1})}function a(c,h){const{cfg:l}=c,d=s(l.room);if(h.inBed){const p=i.filter(m=>o(d,m.pos[0],m.pos[1])).sort((m,y)=>Math.hypot(m.pos[0]-l.pos[0],m.pos[1]-l.pos[1])-Math.hypot(y.pos[0]-l.pos[0],y.pos[1]-l.pos[1]))[0];if(p)return c.lying=!0,c.target.set(p.pos[0],.5,p.pos[1]),c.yaw=$i.degToRad(p.rot||0),!0}c.lying=!1;const u=$i.degToRad(l.rot||0);let f,_;if(Number.isFinite(h.distance)&&h.distance>0)f=l.pos[0]+Math.sin(u)*h.distance,_=l.pos[1]+Math.cos(u)*h.distance;else{const p=d[0];f=p?p.x+p.w/2:l.pos[0],_=p?p.z+p.d/2:l.pos[1]}let v=null;for(const p of d){const m=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),y=Math.min(Math.max(_,p.z+.3),p.z+p.d-.3),L=Math.hypot(m-f,y-_);(!v||L<v.d)&&(v={d:L,cx:m,cz:y})}return v&&(f=v.cx,_=v.cz),c.target.set(f,0,_),c.yaw=Math.atan2(l.pos[0]-f,l.pos[1]-_),!0}return{figures:t,set(c,h){const l=t.get(c);if(!l)return;l.state=h;const d=!r.has(l.cfg.room)&&!!(h&&(h.present||h.inBed))&&a(l,h);l.goal=d?1:0,d&&l.level<.01&&l.g.position.copy(l.target)},update(c){let h=!1;for(const l of t.values()){const d=1-Math.exp(-c*sM);if(Math.abs(l.goal-l.level)>.003?(l.level+=(l.goal-l.level)*d,h=!0):l.level=l.goal,l.g.visible=l.level>.01,!l.g.visible)continue;l.mat.opacity=.85*l.level,l.ring.material.opacity=(l.lying?0:.55)*l.level;const u=l.target.clone().sub(l.g.position);u.length()>.005&&(l.g.position.addScaledVector(u,1-Math.exp(-c*3)),h=!0),l.g.rotation.y=l.yaw||0,l.person.rotation.x=l.lying?-Math.PI/2:0,l.person.position.set(0,l.lying?.18:0,l.lying?.66:0),l.state?.moving&&!l.lying?(l.clock+=c,l.person.rotation.z=Math.sin(l.clock*3.2)*.06,l.person.position.y=Math.abs(Math.sin(l.clock*3.2))*.03,h=!0):l.person.rotation.z=0}return h}}}const yf=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],aM=n=>yf.some(e=>n[e]),lM=n=>n.userData?.live===!0;function Sf(n){return!lM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function cM(n){return Sf(n)?["bake",n.type,...yf.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function ml(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(u,f)=>{for(let _=u;_&&_!==f;_=_.parent)if(!_.visible)return!1;return!0},r=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&r.push(u)});const o=new Map,a=[],c=[],h=new en;for(const u of r){if(e(u)||t(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const _=u.geometry;if(!_?.attributes?.position||_.attributes.position.itemSize!==3||_.isInstancedBufferGeometry)continue;const v=_.index?_.toNonIndexed():_.clone();c.push(v),v.attributes.normal||v.computeVertexNormals(),h.copy(f.matrixWorld).invert().multiply(u.matrixWorld),v.applyMatrix4(h);const p=h.determinant()<0,m=v.attributes.position.count,y=[].concat(u.material),L=Array.isArray(u.material)&&v.groups.length?v.groups:[{start:0,count:m,materialIndex:0}];let w=!1;for(const T of L){const C=y[T.materialIndex];if(!C)continue;const I=Math.min(T.count,m-T.start);if(I<=0)continue;const M=`${cM(C)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;o.has(f)||o.set(f,new Map);const g=o.get(f);g.has(M)||g.set(M,{mat:C,bake:Sf(C),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),g.get(M).parts.push({g:v,start:T.start,count:I,color:C.color,vc:C.vertexColors,flip:p}),w=!0}w&&a.push(u)}const l=[],d=[];for(const[u,f]of o)for(const _ of f.values()){const v=_.parts.reduce((g,x)=>g+x.count,0),p=aM(_.mat),m=new Float32Array(v*3),y=new Float32Array(v*3),L=p?new Float32Array(v*2):null,w=_.bake?new Float32Array(v*3):null;let T=0;for(const g of _.parts){const x=g.g.attributes.position,A=g.g.attributes.normal,D=g.g.attributes.uv,k=g.g.attributes.color;for(let F=0;F<g.count;F++){let P=g.start+F;if(g.flip){const b=F%3;b&&(P+=b===1?1:-1)}const z=T+F;if(m[z*3]=x.getX(P),m[z*3+1]=x.getY(P),m[z*3+2]=x.getZ(P),y[z*3]=A.getX(P),y[z*3+1]=A.getY(P),y[z*3+2]=A.getZ(P),L&&(L[z*2]=D?D.getX(P):0,L[z*2+1]=D?D.getY(P):0),w){let b=g.color.r,U=g.color.g,N=g.color.b;g.vc&&k&&(b*=k.getX(P),U*=k.getY(P),N*=k.getZ(P)),w[z*3]=b,w[z*3+1]=U,w[z*3+2]=N}}T+=g.count}const C=new un;C.setAttribute("position",new Kn(m,3)),C.setAttribute("normal",new Kn(y,3)),L&&C.setAttribute("uv",new Kn(L,2)),w&&C.setAttribute("color",new Kn(w,3)),C.computeBoundingSphere(),C.computeBoundingBox(),d.push(C);let I=_.mat;_.bake&&(I=_.mat.clone(),I.vertexColors=!0,I.color.setRGB(1,1,1),d.push(I));const M=new ut(C,I);M.castShadow=_.cast,M.receiveShadow=_.recv,M.renderOrder=_.order,M.layers.mask=_.layers,M.userData.batched=!0,_.mat.colorWrite===!1&&(M.userData.blocker=!0),M.matrixAutoUpdate=!1,u.add(M),l.push(M)}for(const u of c)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:l,originals:a,dispose(){for(const u of l)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of d)u.dispose();l.length=0}}}const gl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,hM=`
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
}`,uM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,dM=`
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
}`,Fo=(n,e,t={})=>new Ln(Math.max(1,n),Math.max(1,e),{type:Fn,minFilter:_n,magFilter:_n,depthBuffer:!1,...t});class fM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:r=0}={}){this.renderer=e,this.samples=r,this.sceneA=Fo(4,4,{depthBuffer:!0,samples:r}),this.sceneB=Fo(4,4,{depthBuffer:!0,samples:r}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Fo(4,4),b:Fo(4,4)})),this.down=new vn({uniforms:{tex:{value:null},texel:{value:new st},threshold:{value:i},knee:{value:s}},vertexShader:gl,fragmentShader:hM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new vn({uniforms:{tex:{value:null},dir:{value:new st}},vertexShader:gl,fragmentShader:uM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new vn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:gl,fragmentShader:dM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Ma(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),r=Math.ceil(t/4);for(const o of this.levels)o.a.setSize(s,r),o.b.setSize(s,r),s=Math.max(1,Math.ceil(s/2)),r=Math.max(1,Math.ceil(r/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const r=this.down.uniforms,o=this.blur.uniforms;for(let h=0;h<this.levels.length;h++){const l=this.levels[h],d=h===0?this.scene:this.levels[h-1].a;r.tex.value=d.texture,r.texel.value.set(1/d.width,1/d.height),r.threshold.value=h===0?this.threshold:0,this.pass(this.down,l.a),o.tex.value=l.a.texture,o.dir.value.set(1/l.a.width,0),this.pass(this.blur,l.b),o.tex.value=l.b.texture,o.dir.value.set(0,1/l.b.height),this.pass(this.blur,l.a)}const a=this.comp.uniforms;let c=1;if(this.prev){const h=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);h>=1?this.prev=null:c=h*h*(3-2*h)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=c,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Sc=null;const bc={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Qu="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function pM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const r=n.indexOf("#pragma unroll_loop_end",s),o=n.indexOf(t,s),a=n.indexOf(Qu,o);if(r<0||o<0||o>r||a<0||a>r)return null;const c=o+t.length,h=a+Qu.length;return`${n.slice(0,c)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(c,h)}
		} /* house3d */${n.slice(h)}`}function mM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Sc)return;Sc={lightCull:n,oneTapLampShadows:e};const t=Tt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[r,o,a,c]of s){const h=pM(i,o,a,c);h?(i=h,bc[r]=!0):console.warn(`[house3d] lightCull: ${r} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),r=s<0?-1:i.indexOf("float getPointShadow(",s+10),o=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=o<0?-1:i.indexOf(") * 0.2;",o);o>0&&a>o&&(r<0||a<r)?(t.shadowmap_pars_fragment=`${i.slice(0,o)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,bc.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const gM=()=>Sc,wc="house3d.quality",_M=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function vM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function xM(){try{const n=localStorage.getItem(wc);return n==="low"||n==="high"?n:null}catch{return null}}function MM(n){try{n==="low"||n==="high"?localStorage.setItem(wc,n):localStorage.removeItem(wc)}catch{}}function yM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&MM(n==="auto"?null:n);const e=vM(),t=xM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:_M.test(e)||i,source:"auto",gpu:e}}const _s=yM();console.info(`[house3d] quality: ${_s.low?"low":"high"} (${_s.source}; GPU: ${_s.gpu||"unknown"})`);const bf="house3d:layout",lh="house3d.gfx",wf=n=>{try{return localStorage.getItem(n)}catch{return null}},ch=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function Ef(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=wf(bf);return e==="split"||e==="stack"?e:null}function SM(n){ch(bf,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Tf={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Af={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},bM=_s.low?{...Tf}:{...Af},ed={low:{...Tf},full:{...Af}};function hh(){try{return JSON.parse(wf(lh)||"{}")||{}}catch{return{}}}const ei=()=>({...bM,...hh()});function td(n){return ch(lh,JSON.stringify({...hh(),...n})),ei()}function wM(){return ch(lh,null),ei()}const EM=()=>Object.keys(hh()).length>0;function Ec(){document.documentElement.classList.toggle("lowpower",!!ei().flatUI)}const TM="#0a0e1a",zn=$i.degToRad,Oo=$i.clamp,AM=6,CM=89,RM=.3,PM=1.2,Bo=1,LM=.35;function Cf(n,e,t,{onHover:i,onPick:s,onHold:r=null,onAmbiguous:o=null,onLevel:a=()=>{},onView:c=()=>{},level:h,background:l=TM,renderer:d=null,graphics:u=null}){const f={...ei(),...u};mM({lightCull:!!f.lightCull,oneTapLampShadows:!!f.fastShaders});const _=gM(),v=d||new fx({canvas:n,antialias:f.antialias,alpha:!1,powerPreference:"high-performance"}),p=new AbortController,m=(R,Y,ne={})=>n.addEventListener(R,Y,{...ne,signal:p.signal});v.setPixelRatio(Math.min(window.devicePixelRatio||1,f.pixelRatio)),v.toneMapping=da,v.toneMappingExposure=1.05,v.shadowMap.enabled=!0,v.shadowMap.type=Dr,v.shadowMap.autoUpdate=!1;const y=new k0;y.background=new Je(l);const L=new qn(24,1,.5,120),{minX:w,minZ:T,maxX:C,maxZ:I}=e.bounds,M=new $((w+C)/2,0,(T+I)/2),g=Math.max(C-w,I-T),x=new Map(e.levels.map(R=>[R.id,R]));let A=x.get(h)||e.levels[0];const D=e.camera.azimuth,k=e.camera.elevation,F=[];let P=null,z=3,b=!1;const U=new Map,N=new Map;let W=null;const B=.15;for(const R of e.levels){const Y=new kt;Y.position.y=R.elevation;const ne=Lx(e,R),de=Ix(e.furniture.filter(ve=>ve.level===R.id));Y.add(ne.group,de),y.add(Y),U.set(R.id,{group:Y,house:ne}),f.batch&&(F.push(ml(ne.group,{isScope:ve=>ve.parent===ne.group&&ve.isGroup})),F.push(ml(de)))}const ce=F.flatMap(R=>R.made.filter(Y=>Y.userData.blocker));for(const R of ce)R.visible=!1;const oe=new Map,De=oM(e,R=>U.get(R)?.group),Fe=[],qe=[];for(const R of e.lights){const Y=new qx(R,x.get(R.level).wallHeight);oe.set(R.id,Y),U.get(R.level).group.add(Y.group);for(const ne of Y.lights)ne.userData.canShadow&&(ne.shadow.autoUpdate=!1,Fe.push(ne.shadow),qe.push(ne))}const X=[...oe.values()].filter(R=>R.movie),Z={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Ae=Math.max(1,Math.min(8,v.capabilities.maxTextures-7)),Ze=()=>f.lampShadows?Math.max(0,Math.min(Ae,f.lampShadowCap??Ae)):0,Ue=R=>R.lights.some(Y=>Y.intensity>0);function gt(R){if(f.shadowMix!==!1)return null;if(P?.castShadow)return"SpotLight";for(const Y of R){const ne=Y.lights.find(de=>de.userData.canShadow);if(ne)return ne.type}return null}const Vt=(R,Y)=>R.lights.some(ne=>ne.userData.canShadow&&(!Y||ne.type===Y));function dt(){const R=[...oe.values()].filter(ve=>ve.cfg.level===A.id).sort((ve,Ke)=>(f.lightBudget?Ue(Ke)-Ue(ve):0)||(Z[ve.cfg.type]??9)-(Z[Ke.cfg.type]??9)),Y=gt(R),ne=[],de=new Set;for(const ve of R){if(ne.length>=Ze())break;Vt(ve,Y)&&!de.has(ve.cfg.room)&&(ne.push(ve),de.add(ve.cfg.room))}for(const ve of R){if(ne.length>=Ze())break;Vt(ve,Y)&&!ne.includes(ve)&&ne.push(ve)}for(const ve of oe.values()){const Ke=ne.includes(ve);for(const $e of ve.lights)$e.userData.canShadow&&($e.castShadow=Ke&&(!Y||$e.type===Y))}}const ht=new Map;for(const R of e.acs){const Y=eM(R);ht.set(R.id,Y),U.get(R.level).group.add(Y.group)}if(f.batch){const R=Y=>Y.userData?.anim===!0;for(const Y of[...oe.values(),...ht.values()])F.push(ml(Y.group,{isScope:R}))}let Dt=[];function bt(){for(const[R,{group:Y}]of U)Y.visible=x.get(R).elevation<=A.elevation;for(const R of[...oe.values(),...ht.values()])R.group.visible=R.cfg.level===A.id;Dt=[...[...oe.values()].filter(R=>R.group.visible).map(R=>R.hit),...[...ht.values()].filter(R=>R.group.visible).map(R=>R.hit),...U.get(A.id).house.floors],dt(),Xt.target.position.set(M.x,A.elevation,M.z),W?.(),z=3}function $t(R){const Y=zn(D),ne=Math.sin(Y)*3.2+1.5,de=Math.cos(Y)*3.2-1.5,ve=zn(R-D),Ke=Math.cos(ve),$e=Math.sin(ve);Xt.position.set(M.x+ne*Ke+de*$e,A.elevation+10,M.z+de*Ke-ne*$e)}const tn=new im(9348863,724503,.42);y.add(tn);const Xt=new tu(11124991,.6);Xt.castShadow=!1,Xt.shadow.mapSize.set(2048,2048);const zt=Xt.shadow.camera;zt.left=zt.bottom=-g*.85,zt.right=zt.top=g*.85,zt.near=1,zt.far=30,bt(),Xt.shadow.bias=-8e-4,Xt.shadow.normalBias=.04,Xt.shadow.radius=4,y.add(Xt,Xt.target);const jt=zn(e.north||0),J=new $(Math.sin(jt),0,-Math.cos(jt)),dn=new $(Math.cos(jt),0,Math.sin(jt)),mt=new tu(16771010,0);mt.castShadow=!0,P=mt,mt.shadow.mapSize.setScalar(f.sunDetail),Object.assign(mt.shadow.camera,{left:-g*.85,bottom:-g*.85,right:g*.85,top:g*.85,near:1,far:40}),mt.shadow.bias=-8e-4,mt.shadow.normalBias=.04,mt.shadow.radius=3,y.add(mt,mt.target);const H=new Map;for(const R of e.openings){if(R.type!=="window")continue;const Y=R.from[1]===R.to[1],ne=Math.abs(Y?R.to[0]-R.from[0]:R.to[1]-R.from[1]),de=[(R.from[0]+R.to[0])/2,(R.from[1]+R.to[1])/2],ve=(Ke,$e)=>e.roomParts.find(it=>it.level===R.level&&Ke>it.x&&Ke<it.x+it.w&&$e>it.z&&$e<it.z+it.d);for(const Ke of[1,-1]){const $e=Y?0:Ke,it=Y?Ke:0,rt=ve(de[0]-$e*.15,de[1]-it*.15);!rt||ve(de[0]+$e*.15,de[1]+it*.15)||(H.has(rt.id)||H.set(rt.id,[]),H.get(rt.id).push({nx:$e,nz:it,area:ne*Math.max(.3,(R.head??2.1)-(R.sill??.85)),level:R.level,mid:de,len:ne,sill:R.sill??.85,head:R.head??2.1}))}}const S=[];for(const[R,Y]of H){const ne=e.roomParts.filter(Rt=>Rt.id===R),de=Math.min(...ne.map(Rt=>Rt.x)),ve=Math.max(...ne.map(Rt=>Rt.x+Rt.w)),Ke=Math.min(...ne.map(Rt=>Rt.z)),$e=Math.max(...ne.map(Rt=>Rt.z+Rt.d)),it=x.get(ne[0].level),rt=new ga(16773596,0,Math.max(ve-de,$e-Ke)*1.3,1.4);rt.position.set((de+ve)/2,it.elevation+it.wallHeight*.75,(Ke+$e)/2),y.add(rt),S.push({light:rt,wins:Y,level:it.id})}const te=[];for(const R of H.values())for(const Y of R){const ne=x.get(Y.level),de=ne.elevation+(Y.sill+Y.head)/2,ve=new rf(14674687,0,7,1.05,1,1.6);ve.position.set(Y.mid[0]+Y.nx*.25,de,Y.mid[1]+Y.nz*.25),ve.target.position.set(Y.mid[0]-Y.nx*2.4,ne.elevation,Y.mid[1]-Y.nz*2.4),ve.castShadow=!1,ve.visible=f.windowLight,y.add(ve,ve.target),te.push({beam:ve,w:Y,level:ne.id})}const le=(R,Y=null)=>{const ne=document.createElement("canvas");ne.width=ne.height=128;const de=ne.getContext("2d");if(Y)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=R,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(Y,64,68);else{const Ke=de.createRadialGradient(64,64,0,64,64,64);Ke.addColorStop(0,R),Ke.addColorStop(.25,R),Ke.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=Ke,de.fillRect(0,0,128,128)}const ve=new bs(ne);return ve.colorSpace=gn,ve},ue=new aa(new Wr({map:le("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));ue.scale.setScalar(g*.16),ue.visible=!1,y.add(ue);const Re=new aa(new Wr({map:le("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Re.scale.setScalar(.9),y.add(Re);let Pe=null;function fe(){const R=new $(M.x,A.elevation,M.z);Re.position.copy(R).addScaledVector(J,g*.5+.45).setY(A.elevation+.35);const Y=Pe?zn(Pe.elevation):-1,ne=Math.max(0,Math.sin(Y)),de=Math.min(1,Math.max(0,Pe?Pe.elevation/25:0)),ve=Pe?zn(Pe.azimuth):0,Ke=J.clone().multiplyScalar(Math.cos(ve)).addScaledVector(dn,Math.sin(ve)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();mt.position.copy(R).addScaledVector(Ke,18),mt.target.position.copy(R),mt.intensity=ne>0?.6+2.6*de:0;for(const $e of S){let it=0,rt=0;for(const Rt of $e.wins)it+=Rt.area,rt+=Rt.area*Math.max(0,Rt.nx*Ke.x+Rt.nz*Ke.z);$e.light.intensity=ne>0&&$e.level===A.id?de*(.2*it+.8*rt):0,$e.light.color.set("#dfe9ff").lerp(new Je("#ffe2b8"),Math.min(1,rt/Math.max(it,.01)))}mt.color.set("#ff9a52").lerp(new Je("#fff3dc"),de),Xt.intensity=.6*(1-de),tn.intensity=.42+.3*de;for(const{beam:$e,w:it,level:rt}of te){const Rt=Math.max(0,it.nx*Ke.x+it.nz*Ke.z)*Math.cos(Y);$e.intensity=ne>0&&rt===A.id?de*it.area*(2.2+9*Rt):0,$e.color.set("#dfeaff").lerp(new Je("#ffd7a0"),Math.min(1,Rt*1.5))}for(const $e of U.values()){const it=$e.house.glass;it&&(it.emissive.set("#3d5fae").lerp(new Je("#e6f0ff"),de),it.emissiveIntensity=.5+1.1*de,it.opacity=.22+.25*de)}tn.color.set("#8ea6ff").lerp(new Je("#bcd4ff"),de),ue.visible=ne>0,ue.position.copy(R).addScaledVector(Ke,g*1.15),ue.material.color.set("#ffb36b").lerp(new Je("#ffffff"),de)}fe(),W=fe;let pe=null,Se=null;function Qe(){if(Se){for(const R of Se.passes)R.dispose?.();Se.dispose(),pe?.dispose(),Se=null,pe=null}}function Oe(){Se||(pe=new Ln(4,4,{type:Fn,samples:4}),Se=new xx(v,pe),Se.addPass(new Mx(y,L)),Se.addPass(new sr(new st(4,4),.34,.5,1)),Se.addPass(new Sx),Se.setPixelRatio(v.getPixelRatio()),be&&Xe&&Se.setSize(be,Xe))}let Ee=null;const je=new st;function ct(){Ee||(Ee=new fM(v,{samples:f.glowSamples??0}),v.getDrawingBufferSize(je),Ee.setSize(je.x,je.y))}const Mt={PointLight:3,SpotLight:2},j={PointLight:0,SpotLight:0},Be=new Set(te.map(R=>R.beam));let me=null,ke=!1,Ge="";const xe=R=>{for(let Y=R.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function at(){if(me||(me=[],y.traverse(R=>{(R.isPointLight||R.isSpotLight)&&me.push(R)})),!f.lightBudget){if(ke){for(const R of me)R.visible=Be.has(R)?f.windowLight:!0;ke=!1}return}if(ke=!0,f.shadowMix===!1&&P){const R=!!f.sunShadows&&P.intensity>0;P.castShadow!==R&&(P.castShadow=R,v.shadowMap.needsUpdate=!0)}if(f.lampShadows){const R=[...oe.values()].filter(Y=>Y.cfg.level===A.id&&Ue(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!P?.castShadow}`;if(R!==Ge){Ge=R;const Y=new Map(qe.map(de=>[de,de.castShadow]));dt();let ne=!1;for(const[de,ve]of Y)de.castShadow!==ve&&(de.shadow.needsUpdate=!0,ne=!0);ne&&(v.shadowMap.needsUpdate=!0)}}for(const R of["PointLight","SpotLight"]){const Y=[],ne=[];for(const ve of me)if(ve.type===R){if(Be.has(ve)&&!f.windowLight){ve.visible=!1;continue}xe(ve)&&(ve.intensity>0||ve.castShadow?Y:ne).push(ve)}j[R]=Math.max(j[R],Mt[R],Y.length);let de=j[R]-Y.length;for(const ve of Y)ve.visible=!0;for(const ve of ne)ve.visible=de>0,de--}}let Ye=null,Gt=[];const Pt={calls:0,tris:0},cn=v.getContext();let Bn=0,Xi=0,Jn=null;function G(){y.traverse(R=>{R.isLight&&R.shadow?.map&&(R.shadow.map.dispose(),R.shadow.map=null,R.shadow.needsUpdate=!0)}),v.shadowMap.needsUpdate=!0,z=3}function ie(R){if(R<Bn)return;Bn=R+2e3;const Y=cn.getError();for(let ne=0;ne<8&&cn.getError()!==cn.NO_ERROR;ne++);if(Y!==cn.INVALID_OPERATION&&Y!==cn.OUT_OF_MEMORY){Xi=0;return}Xi++,Xi===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),f.glowLite&&Se&&Qe(),G()):Xi===4&&f.lampShadows&&(Jn=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${Jn}`),f.lampShadows=!1,Ge="",dt(),G())}const _e=R=>{const Y=Ye?performance.now():0;Ye&&Gt.push(Y),Ye&&v.info.reset(),Ne(R),ie(performance.now()),Ye&&(Ye.push(performance.now()-Y),Pt.calls=v.info.render.calls,Pt.tris=v.info.render.triangles)},Ne=R=>{at();const Y=ce.length>0&&v.shadowMap.needsUpdate;if(Y)for(const ne of ce)ne.visible=!0;if(f.glow?f.glowLite?(ct(),Ee.render(y,L)):(Oe(),Se.render(R)):v.render(y,L),Y)for(const ne of ce)ne.visible=!1};let Le=0;const ee={az:D,el:k,dist:30,target:M.clone(),goal:{az:D,el:k,dist:30,target:M.clone()},zoom:1,focus:null,pan:new $,framed:M.clone()},Me={az:D,el:k,zoom:1,pan:new $},Ie=(R,Y)=>Y+((R-Y)%360+540)%360-180;let be=1,Xe=1,tt=0,nt=0;const _t=new $,Lt=new $,qt=new $,Qt=new $;function rn(R,Y){const ne=zn(R),de=zn(Y);Qt.set(-Math.sin(ne)*Math.cos(de),-Math.sin(de),-Math.cos(ne)*Math.cos(de)),Lt.set(Math.cos(ne),0,-Math.sin(ne)),qt.crossVectors(Lt,Qt)}function hn(R,Y,ne,de){rn(Y,ne);const ve=R.getCenter(new $),Ke=Math.max(.3,(Xe-tt-nt)/Xe),$e=Math.tan(zn(L.fov/2))*de*Ke,it=Math.tan(zn(L.fov/2))*L.aspect*de;let rt=0;for(let Rt=0;Rt<8;Rt++){_t.set(Rt&1?R.max.x:R.min.x,Rt&2?R.max.y:R.min.y,Rt&4?R.max.z:R.min.z).sub(ve);const $n=_t.dot(Qt);rt=Math.max(rt,Math.abs(_t.dot(Lt))/it-$n,Math.abs(_t.dot(qt))/$e-$n)}return{dist:rt,center:ve}}function ze(){const R=ee.focus;let Y,ne=.96;const de=A.elevation,ve=A.wallHeight;if(R?.kind==="room"){const rt=e.rooms.find(Rt=>Rt.id===R.id);Y=new _i(new $(rt.x,de,rt.z),new $(rt.x+rt.w,de+ve*.75,rt.z+rt.d)),ne=.84}else if(R?.kind==="ac"){const rt=ht.get(R.id),Rt=rt.group.getWorldPosition(new $),$n=new $(0,0,1).applyQuaternion(rt.group.quaternion);Y=new _i().setFromCenterAndSize(new $(Rt.x+$n.x*1.3,de+1.25,Rt.z+$n.z*1.3),new $(3.6,2.6,3.6)),ne=.92}else{const rt=A.bounds;Y=new _i(new $(rt.minX,de,rt.minZ),new $(rt.maxX,de+ve*.8,rt.maxZ))}const{dist:Ke,center:$e}=hn(Y,ee.goal.az,ee.goal.el,ne);ee.goal.dist=Ke*ee.zoom,ee.framed.copy($e);const it=A.bounds;ee.goal.target.copy($e).add(ee.pan),ee.goal.target.x=Oo(ee.goal.target.x,it.minX-Bo,it.maxX+Bo),ee.goal.target.z=Oo(ee.goal.target.z,it.minZ-Bo,it.maxZ+Bo),ee.pan.subVectors(ee.goal.target,$e)}function E(R,Y,ne){const de=zn(ee.goal.az),ve=2*ne*Math.tan(zn(L.fov/2))/Xe,Ke=-Y*ve/Math.max(LM,Math.sin(zn(ee.goal.el)));return{x:Math.cos(de)*R*ve-Math.sin(de)*Ke,z:-Math.sin(de)*R*ve-Math.cos(de)*Ke}}let q=!1;function ae(){const R=Math.abs(Ie(ee.goal.az,D)-D)>1||Math.abs(ee.goal.el-k)>1||Math.abs(ee.zoom-1)>.01||ee.pan.lengthSq()>.01;R!==q&&(q=R,c(R))}function K(){ee.focus?.kind!=="ac"&&(Me.az=ee.goal.az,Me.el=ee.goal.el),ee.focus||(Me.zoom=ee.zoom,Me.pan.copy(ee.pan)),ae()}function Q(R,Y=!1){const ne=pt||an||performance.now()<Sn,de=Y?1:1-Math.exp(-R*(ne?28:5.5)),ve=ee.goal,Ke=Math.abs(ve.az-ee.az)+Math.abs(ve.el-ee.el)+Math.abs(ve.dist-ee.dist)*2+ee.target.distanceTo(ve.target)*4,$e=Xe/(2*Math.tan(zn(L.fov)/2)),it=g*.5;Le=(zn(Math.abs(ve.az-ee.az)+Math.abs(ve.el-ee.el))*de*it/ee.dist+Math.abs(ve.dist-ee.dist)*de/ee.dist*(it/ee.dist)+ee.target.distanceTo(ve.target)*de/ee.dist)*$e,ee.az+=(ve.az-ee.az)*de,ee.el+=(ve.el-ee.el)*de,ee.dist+=(ve.dist-ee.dist)*de,ee.target.lerp(ve.target,de),rn(ee.az,ee.el),L.position.copy(ee.target).addScaledVector(Qt,-ee.dist),L.up.set(0,1,0),L.lookAt(ee.target);const rt=zn(ee.az);for(const{house:Rt}of U.values())Rt.view(Math.sin(rt),Math.cos(rt));return $t(ee.az),Ke>.002}function he(R){let Y=!1;for(const{house:ne}of U.values()){const de=ne.update(R);de&&(Y=!0),de==="stopped"&&(b=!0)}return Y}function ye(R={}){let Y=0;for(const[ne,de]of oe)de.apply(t.state.lights[ne],{...R,delay:R.stagger?.25+Y++*.06:0});for(const[ne,de]of ht)de.apply(t.state.acs[ne],R);sn()}const ge=t.on(R=>{R.type!=="tick"&&(R.type==="light"?oe.get(R.id).apply(t.state.lights[R.id]):R.type==="ac"?ht.get(R.id).apply(t.state.acs[R.id]):ye(),sn())}),we=new dm,Ve=new st;let et=null,Ce=null;function Te(R,{zones:Y=!1}={}){const ne=n.getBoundingClientRect();Ve.set((R.clientX-ne.left)/ne.width*2-1,-((R.clientY-ne.top)/ne.height)*2+1),we.setFromCamera(Ve,L);const de=we.intersectObjects(Dt,!1),ve=de.find(Ke=>Ke.object.userData.kind!=="room");if(ve)return ve.object.userData;if(Y){const Ke=[...N].filter(([it])=>it.startsWith(`${A.id}|`)).map(([,it])=>it);let $e=null;for(const it of we.intersectObjects(Ke,!1)){const rt=it.object.userData;if(!rt.mask||!it.uv)continue;const Rt=Math.min(rt.W-1,Math.floor(it.uv.x*rt.W)),$n=Math.min(rt.H-1,Math.floor((1-it.uv.y)*rt.H));rt.mask[Rt+$n*rt.W]&&(!$e||it.object.renderOrder>$e.renderOrder)&&($e=it.object)}if($e)return{kind:"group",id:$e.userData.id,x:R.clientX-ne.left,y:R.clientY-ne.top}}return de.length?de[0].object.userData:null}const ft=36;function Ot(R){const Y=n.getBoundingClientRect(),ne=R.clientX-Y.left,de=R.clientY-Y.top;Ve.set(ne/Y.width*2-1,-(de/Y.height)*2+1),we.setFromCamera(Ve,L);const ve=new Map;for(const Ke of we.intersectObjects(Dt,!1)){const $e=Ke.object.userData;$e.kind!=="room"&&ve.set(`${$e.kind}|${$e.id}`,{kind:$e.kind,id:$e.id,d:0})}for(const Ke of[...oe.values(),...ht.values()]){if(!Ke.group.visible||(Ke.anchor(_t).project(L),_t.z>1))continue;const $e=Math.hypot((_t.x*.5+.5)*be-ne,(-_t.y*.5+.5)*Xe-de),it=Ke.hit.userData,rt=`${it.kind}|${it.id}`;$e<ft&&(!ve.has(rt)||ve.get(rt).d>$e)&&ve.set(rt,{kind:it.kind,id:it.id,d:$e})}return[...ve.values()].sort((Ke,$e)=>Ke.d-$e.d)}function Et(R){return R?.kind==="light"?oe.get(R.id):R?.kind==="ac"?ht.get(R.id):null}function At(R){const Y=Et(R);return Y?(Y.anchor(_t).project(L),{x:(_t.x*.5+.5)*be,y:(-_t.y*.5+.5)*Xe}):null}function nn(R,Y){for(const[ne,de]of N)ne.endsWith(`|${R}`)&&(de.userData.goal=Y?1:B)}function We(R){if(et?.kind===R?.kind&&et?.id===R?.id)return;const ne=Et(et);ne&&(ne.hoverGoal=0),et?.kind==="group"&&nn(et.id,!1),et=R&&R.kind!=="room"?R:null;const de=Et(et);de&&(de.hoverGoal=1),et?.kind==="group"&&nn(et.id,!0),n.style.cursor=et?"pointer":Ce?.moved?"grabbing":"grab",i(et?{...et,...At(et)}:null),sn()}const Ct=new Map;let pt=null,an=null,yt=null,Yt=0,Sn=0;const Ut=()=>{const[R,Y=R]=Ct.values();return[R,Y]},Zt=()=>{const[R,Y]=Ut();return Math.max(1,Math.hypot(R.x-Y.x,R.y-Y.y))},En=(R,Y)=>{const ne=n.getBoundingClientRect();return{x:R-ne.left-be/2,y:Y-ne.top-Xe/2-(tt-nt)/2}},Ht=()=>{const[R,Y]=Ut();return En((R.x+Y.x)/2,(R.y+Y.y)/2)},ii=R=>{const Y=E(R.x,R.y,ee.goal.dist);return{x:ee.goal.target.x+Y.x,z:ee.goal.target.z+Y.z}};function qi(R,Y){const ne=E(Y.x,Y.y,ee.goal.dist);ee.pan.set(R.x-ne.x-ee.framed.x,0,R.z-ne.z-ee.framed.z),ze(),K(),sn()}function ws(R,Y,ne){ee.zoom=Oo(R,RM,PM),ze(),qi(Y,ne)}function ba(){pt={fingers:Math.min(2,Ct.size),spread:Zt(),zoom:ee.zoom,spot:ii(Ht())}}const Ff=()=>ws(pt.zoom*pt.spread/Zt(),pt.spot,Ht());m("pointerdown",R=>{n.setPointerCapture(R.pointerId),Ct.set(R.pointerId,{x:R.clientX,y:R.clientY});const Y=R.pointerType==="mouse"&&(R.button===1||R.button===2||R.shiftKey);if(Ct.size===2||Y){ba(),Ce=null,We(null),Y&&(n.style.cursor="grabbing");return}if(Ct.size>2)return;Ce={x:R.clientX,y:R.clientY,az:ee.goal.az,el:ee.goal.el,moved:!1};const ne=r?Te(R,{zones:!0}):null,de=o?Ot(R):[];if(ne&&ne.kind!=="room"||de.length>1){const ve=Ce,Ke={x:R.clientX,y:R.clientY};ve.hold=setTimeout(()=>{Ce!==ve||ve.moved||(ve.held=!0,de.length>1?o(de,Ke,"hold"):(Et(ne)?.bump?.(),r(ne)),sn())},450)}}),m("pointermove",R=>{if(Ct.has(R.pointerId)&&Ct.set(R.pointerId,{x:R.clientX,y:R.clientY}),pt){Ct.size>=pt.fingers&&Ff();return}if(Ce){const Y=R.clientX-Ce.x,ne=R.clientY-Ce.y;!Ce.moved&&Math.hypot(Y,ne)>5&&(Ce.moved=!0,clearTimeout(Ce.hold),We(null),n.style.cursor="grabbing"),Ce.moved&&(ee.goal.az=Ce.az-Y*.35,ee.goal.el=Oo(Ce.el+ne*.3,AM,CM),ze(),K(),sn());return}We(Te(R,{zones:!0}))}),m("pointerup",R=>{if(Ct.delete(R.pointerId),pt){Ct.size?Ct.size>=2&&ba():(pt=null,n.style.cursor="grab");return}if(!Ce)return;const Y=Ce.moved||Ce.held;if(clearTimeout(Ce.hold),Ce=null,n.style.cursor="grab",Y)return;if(o){const de=Ot(R);if(de.length>1){o(de,{x:R.clientX,y:R.clientY},"tap"),sn();return}}const ne=Te(R);if(!ne){s(null);return}ne.kind==="light"&&oe.get(ne.id).bump(),s(ne),sn()}),m("pointercancel",R=>{Ct.delete(R.pointerId),Ct.size?pt&&Ct.size>=2&&ba():(pt=null,n.style.cursor="grab"),Ce&&clearTimeout(Ce.hold),Ce=null}),m("contextmenu",R=>R.preventDefault()),m("pointerleave",()=>{Ce||We(null)}),m("wheel",R=>{R.preventDefault();const Y=R.ctrlKey||R.metaKey,ne=R.deltaMode===1||R.deltaX===0&&R.wheelDeltaY!==0&&R.wheelDeltaY%120===0;R.timeStamp-Yt>160&&(yt=ne?"zoom":"pan"),Yt=R.timeStamp,Sn=performance.now()+200;const de=R.deltaMode===1?16:1;if(Y||yt==="zoom"){const Ke=En(R.clientX,R.clientY);ws(ee.zoom*Math.exp(R.deltaY*de*(Y?.0075:.0015)),ii(Ke),Ke);return}const ve=E(R.deltaX*de,R.deltaY*de,ee.goal.dist);ee.pan.x+=ve.x,ee.pan.z+=ve.z,ze(),K(),sn()},{passive:!1}),m("gesturestart",R=>{if(Ct.size)return;R.preventDefault();const Y=En(R.clientX,R.clientY);an={zoom:ee.zoom,spot:ii(Y),m:Y}}),m("gesturechange",R=>{an&&(R.preventDefault(),ws(an.zoom/R.scale,an.spot,an.m))}),m("gestureend",()=>{an=null}),n.style.cursor="grab";let hi=0,wa=0,Es=0,hr=!1,dh=D;function sn(R=2){Es=Math.max(Es,R),hr&&!hi&&(wa=performance.now(),Yr=0,hi=requestAnimationFrame(Ta))}let qr=0,Yr=0;function Of(R){if(!(f.maxFps>0))return!1;const Y=1e3/f.maxFps;return qr+=Yr?R-Yr:Y,Yr=R,qr<Y-1.5?!0:(qr=Math.min(qr-Y,Y),!1)}const Ea=.08,Bf=.5,ur=()=>Math.min(window.devicePixelRatio||1,f.pixelRatio),fh=()=>f.motionPixelRatio>0?Math.min(ur(),f.motionPixelRatio):ur();let Kr=Ea,Ts=0;function ph(R,Y=!1,ne=!1){return!Y&&R===Ts?!1:(Ts=R,v.setPixelRatio(R),v.setSize(be,Xe,!1),Se?.setPixelRatio(R),Se?.setSize(be,Xe),Ee&&(v.getDrawingBufferSize(je),Ee.setSize(je.x,je.y,ne)),!0)}function Ta(R){if(hi=0,Of(R)){hr&&(hi=requestAnimationFrame(Ta));return}const Y=Math.min(.05,(R-wa)/1e3);wa=R;let ne=Q(Y);Kr=ne&&Le>=Bf||Ce?0:Kr+Y;const de=X.some($e=>$e.movie.playing),ve=Kr<Ea||de?fh():ur(),Ke=ve>Ts&&Ts>0&&f.sharpFade>0&&!!Ee&&f.glow&&f.glowLite;ph(ve,!1,Ke)&&(ne=!0,Ke&&Ee.startFade(f.sharpFade)),Ee?.fading&&(ne=!0),ne=he(Y)||ne;for(const $e of oe.values())ne=$e.update(Y)||ne;for(const $e of ht.values())ne=$e.update(Y)||ne;ne=De.update(Y)||ne;for(const $e of N.values()){const it=$e.material.opacity,rt=$e.userData.goal;Math.abs(it-rt)>.005?($e.material.opacity=it+(rt-it)*(1-Math.exp(-Y*8)),ne=!0):it!==rt&&($e.material.opacity=rt,ne=!0)}if(z>0||!ne&&(b||Math.abs(ee.az-dh)>1)){if(z>0||b)for(const $e of Fe)$e.needsUpdate=!0;v.shadowMap.needsUpdate=!0,z=Math.max(0,z-1),b=!1,dh=ee.az,ne=!0}(ne||Es>0)&&(_e(Y),Es=Math.max(0,Es-1),et&&ne&&i({...et,...At(et)})),hr&&(ne||Es>0||Ts!==ur()&&!X.some($e=>$e.movie.playing))&&(hi=requestAnimationFrame(Ta))}function Zr(){const R=n.getBoundingClientRect();!R.width||!R.height||(be=R.width,Xe=R.height,ph(Kr<Ea?fh():ur(),!0),L.aspect=be/Xe,L.setViewOffset(be,Xe,0,-(tt-nt)/2,be,Xe),L.updateProjectionMatrix(),ze(),sn(3))}const Jr={lights:oe,acs:ht,zoneMeshes:N,setInsets(R,Y){tt=R,nt=Y,Zr()},resize:Zr,get level(){return A.id},setLevel(R){const Y=x.get(R);!Y||Y===A||(A=Y,bt(),ee.focus&&gh(ee.focus)!==A.id&&(ee.focus=null),$t(ee.az),ze(),K(),sn(4),a(A.id))},focus(R){const Y=R&&gh(R);Y&&Y!==A.id&&Jr.setLevel(Y),ee.focus=R,ee.zoom=R?1:Me.zoom,R?ee.pan.set(0,0,0):ee.pan.copy(Me.pan),ee.goal.az=Ie(R?.kind==="ac"?mh(ht.get(R.id).cfg):Me.az,ee.goal.az),ee.goal.el=R?.kind==="ac"?30:Me.el,ze(),ae(),sn()},setTimers(R){let Y=!1;for(const[ne,de]of oe)Y=de.setTimer(R.get(ne)||null)||Y;Y&&sn(2)},setPresence(R,Y){De.set(R,Y),oe.get(R)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),sn(3)},setGraphics(R){const Y=f.batch;if(Object.assign(f,R),("pixelRatio"in R||"motionPixelRatio"in R)&&Zr(),("glow"in R||"glowLite"in R)&&f.glow&&(f.glowLite?ct():Oe()),"glowSamples"in R&&Ee&&(Ee.dispose(),Ee=null),f.glowLite&&Se&&Qe(),"shadowMix"in R&&f.shadowMix!==!1&&(mt.castShadow=f.sunShadows),"lampShadows"in R||"lampShadowCap"in R||"lightBudget"in R||"shadowMix"in R){Ge="",dt();for(const ne of Fe)ne.needsUpdate=!0}if("sunShadows"in R&&(mt.castShadow=f.sunShadows),"sunDetail"in R&&(mt.shadow.mapSize.setScalar(f.sunDetail),mt.shadow.map?.dispose(),mt.shadow.map=null),"windowLight"in R)for(const{beam:ne}of te)ne.visible=f.windowLight;return z=3,v.shadowMap.needsUpdate=!0,sn(4),"antialias"in R&&R.antialias!==v.getContextAttributes()?.antialias||"batch"in R&&!!R.batch!=!!Y||"fastShaders"in R&&!!R.fastShaders!==_.oneTapLampShadows||"lightCull"in R&&!!R.lightCull!==_.lightCull},get graphics(){return{...f,drawnPixelRatio:v.getPixelRatio(),size:[Math.round(be),Math.round(Xe)],fault:Jn}},measure(R=3){return new Promise(Y=>{const ne=ee.goal.az;let de=0;const ve=performance.now(),Ke=$e=>{de++,ee.goal.az=ne+($e-ve)/1e3*40,ze(),sn(2),$e-ve<R*1e3?requestAnimationFrame(Ke):(ee.goal.az=ne,ze(),sn(3),Y(Math.round(de/($e-ve)*1e4)/10))};requestAnimationFrame(Ke)})},bench(R=4){return new Promise(Y=>{const ne=ee.goal.az;Ye=[],Gt=[],v.info.autoReset=!1;const de=performance.now(),ve=($e,it)=>{const rt=[...$e].sort((Rt,$n)=>Rt-$n);return rt.length?Math.round(rt[Math.min(rt.length-1,Math.floor(rt.length*it))]*10)/10:null},Ke=$e=>{if(ee.goal.az=ne+($e-de)/1e3*40,ze(),sn(2),$e-de<R*1e3){requestAnimationFrame(Ke);return}const it=Ye,rt=Gt,Rt=rt.slice(1).map(($n,kf)=>$n-rt[kf]);Ye=null,v.info.autoReset=!0,ee.goal.az=ne,ze(),sn(3),Y({fps:Math.round(rt.length/(($e-de)/1e3)*10)/10,frameMed:ve(Rt,.5),frameP90:ve(Rt,.9),frameP99:ve(Rt,.99),maxFps:f.maxFps||0,cpuMed:ve(it,.5),cpuP90:ve(it,.9),calls:Pt.calls,tris:Pt.tris,programs:v.info.programs?.length,lights:me?.filter($n=>$n.visible&&xe($n)).length??null,fastShaders:{...bc},renderPixelRatio:Ts,graphics:Jr.graphics})};requestAnimationFrame(Ke)})},setSun(R){Pe=R&&Number.isFinite(R.azimuth)&&Number.isFinite(R.elevation)?R:null,fe(),z=2,sn(3)},setGroups(R){for(const Y of N.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();N.clear();for(const Y of e.levels){const{group:ne,meshes:de}=iM(e,R,Y);U.get(Y.id).group.add(ne);for(const[ve,Ke]of de)Ke.userData.goal=B,Ke.material.opacity=B,N.set(`${Y.id}|${ve}`,Ke)}sn(3)},showGroup(R,Y){for(const[ne,de]of N)ne.endsWith(`|${R}`)&&(de.userData.goal=Y?1:B);sn()},highlight(R,Y){const ne=oe.get(R);return ne?(ne.cfg.level!==A.id&&Jr.setLevel(ne.cfg.level),ne.highlight(Y),sn(),!0):!1},resetView(){Me.az=D,Me.el=k,Me.zoom=1,Me.pan.set(0,0,0),ee.zoom=1,ee.pan.set(0,0,0),ee.goal.az=Ie(ee.focus?.kind==="ac"?mh(ht.get(ee.focus.id).cfg):D,ee.goal.az),ee.goal.el=ee.focus?.kind==="ac"?30:k,ze(),ae(),sn()},intro(){ye({instant:!0});for(const R of oe.values())R.level=0,R.write();for(const R of ht.values())R.power=0;ye({stagger:!0}),ze(),ee.az=ee.goal.az-16,ee.el=ee.goal.el+9,ee.dist=ee.goal.dist*1.28,ee.target.copy(ee.goal.target),sn(4)},setRunning(R){hr=R,R?sn(4):hi&&(cancelAnimationFrame(hi),hi=0)},renderer:v,dispose({keepRenderer:R=!1}={}){ge(),p.abort(),hr=!1,hi&&cancelAnimationFrame(hi),hi=0,Qe(),pe?.dispose(),Ee?.dispose();for(const de of F)de.dispose();if(!R){v.dispose(),v.forceContextLoss();return}const Y=new Set,ne=de=>{de&&!Y.has(de)&&(Y.add(de),de.dispose())};y.traverse(de=>{ne(de.geometry);for(const ve of[].concat(de.material||[]))if(!bx(ve)){for(const Ke of Object.values(ve))Ke?.isTexture&&!Ke.userData.shared&&ne(Ke);ne(ve)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),y.environment?.isTexture&&ne(y.environment),y.background?.isTexture&&ne(y.background)},settle(R=6){for(let Y=0;Y<R;Y+=.05){Q(.05),he(.05);for(const ne of oe.values())ne.update(.05);for(const ne of ht.values())ne.update(.05)}for(const Y of Fe)Y.needsUpdate=!0;v.shadowMap.needsUpdate=!0,_e(0)}},mh=R=>D+(DM[R.wall]??0);function gh(R){return R.kind==="room"?e.rooms.find(Y=>Y.id===R.id)?.level:(R.kind==="ac"?ht:oe).get(R.id)?.cfg.level}return ye({instant:!0}),Zr(),Q(0,!0),Jr}const DM={north:-14,west:14,south:0,east:0};function O(n,e,...t){const[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[o,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")Object.assign(r.style,a);else if(o==="vars")for(const[c,h]of Object.entries(a))r.style.setProperty(c,h);else r.setAttribute(o,a===!0?"":a);for(const o of t.flat(1/0))o==null||o===!1||r.append(o instanceof Node?o:document.createTextNode(String(o)));return r}const Vn=(n,e,t)=>Math.min(t,Math.max(e,n));function ko({min:n,max:e,step:t=1,value:i,gradient:s,compact:r=!1,labels:o,onInput:a,detent:c=t}){const h=O("div.slider-fill"),l=O("div.slider-thumb"),d=O("div.slider-track",{vars:{"--gradient":s}},h,l),u=O(`div.slider${r?".compact":""}`,d,o?O("div.slider-scale",O("span",o[0]),O("span",o[1])):null);let f=i;const _=y=>{f=y,v(),a(f)},v=()=>{u.style.setProperty("--p",String(Vn((f-n)/(e-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${d.clientWidth}px`)).observe(d);const p=y=>{const L=d.getBoundingClientRect(),w=L.height,T=Vn((y.clientX-L.left-w/2)/(L.width-w),0,1),C=n+T*(e-n);return Vn(Math.round(C/t)*t,n,e)};d.addEventListener("pointerdown",y=>{d.setPointerCapture(y.pointerId),u.classList.add("dragging");const L=p(y);L!==f&&_(L)}),d.addEventListener("pointermove",y=>{if(!u.classList.contains("dragging"))return;const L=p(y);L!==f&&_(L)});const m=()=>u.classList.remove("dragging");return d.addEventListener("pointerup",m),d.addEventListener("pointercancel",m),v(),{el:u,set(y){y!==f&&!u.classList.contains("dragging")&&(f=y,v())}}}function IM(n,e,t,{onClose:i}={}){const s=O("div.menu");let r=!1;const o=()=>{r||(r=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",c,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),o())},c=p=>{p.key==="Escape"&&(p.stopPropagation(),o())};for(const p of t){if(p==="-"){s.append(O("hr"));continue}s.append(O(`button${p.selected?".selected":""}`,{onclick:()=>{o(),p.action()}},O("span",p.label),p.icon))}n.append(s);const h=n.getBoundingClientRect(),l=e.getBoundingClientRect(),d=s.offsetWidth,u=s.offsetHeight,f=l.top-h.top<u+16,_=Vn(l.right-h.left-d,10,h.width-d-10);s.style.left=`${_}px`,s.style.top=f?`${l.bottom-h.top+8}px`:`${l.top-h.top-u-8}px`;const v=Vn((l.left+l.width/2-h.left-_)/d*100,10,90);return s.style.setProperty("--origin",`${v}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",c,!0)},0),o}function UM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,r=Math.max(t,i,s),o=r-Math.min(t,i,s);let a=0;return o>0&&(r===t?a=(i-s)/o%6:r===i?a=(s-t)/o+2:a=(t-i)/o+4,a=(a*60+360)%360),{h:a,s:r===0?0:o/r,v:r}}function _l(n,e,t=1){const i=s=>{const r=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(r,4-r,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const vl=.12;function NM({value:n,onInput:e}){const t=O("div.pad-thumb"),i=O("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const r=(h,l,d)=>{i.classList.remove("empty"),t.style.left=`${h*100}%`,t.style.top=`${l*100}%`,t.style.background=d},o=h=>{const l=h&&UM(h);if(!l){i.classList.add("empty");return}r(l.h/360,Vn((1-l.s)/(1-vl),0,1),_l(l.h,l.s,1))},a=h=>{const l=i.getBoundingClientRect(),d=Vn((h.clientX-l.left)/l.width,0,1),u=Vn((h.clientY-l.top)/l.height,0,1),f=_l(Math.min(359.9,d*360),1-u*(1-vl),1);r(d,u,f),e(f)};i.addEventListener("pointerdown",h=>{try{i.setPointerCapture(h.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(h)}),i.addEventListener("pointermove",h=>{s&&a(h)});const c=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",c),i.addEventListener("pointercancel",c),i.addEventListener("keydown",h=>{const l={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[h.key];if(!l)return;h.preventDefault();const d=Vn((parseFloat(t.style.left)||0)/100+l[0],0,1),u=Vn((parseFloat(t.style.top)||0)/100+l[1],0,1),f=_l(Math.min(359.9,d*360),1-u*(1-vl),1);r(d,u,f),e(f)}),o(n),{el:i,set(h){s||o(h)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rf=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const r=Rf(s);i.appendChild(r)}),i},OM=(n,e={})=>{const i={...FM,...e};return Rf(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xl=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ml=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],cd={power:Ky,sun:ad,sofa:hS,film:py,moon:Gy,door:hy,ceiling:Ey,pendant:Py,spots:nd,floor:Ay,table:Ty,strip:od,chandelier:My,sconce:Ry,track:dS,linear:id,cove:$y,mirror:Zy,garden:gy,downlight:ry,pictureLight:xy,stepLight:vy,uplight:vS,lantern:Cy,cluster:zM,ring:SS,flood:ad,car:ZM,evCharger:fy,curtain:Wy,shutter:qM,cool:cS,heat:my,dry:dy,fan:Ml,auto:jy,wind:RS,leaf:Iy,down:jM,back:QM,plus:Yy,minus:id,thermo:MS,sliders:aS,check:JM,home:Sy,settings:iS,ac:kM,folder:_y,plug:sd,dim:_S,bright:gS,tv:wS,bed:$M,palette:Vy,sparkles:od,close:PS,shield:sS,link:Uy,copy:ly,chat:zy,book:YM,terminal:xS,rotate:Qy,globe:yy,laptop:Ly,clock:oy,box:xl,download:uy,undo:ES,activity:BM,key:wy,external:VM,camera:KM,stop:mS,homeassistant:by,phone:lS,radar:rd,ok:sy,alert:iy,next:ey,unlink:TS,spinner:Fy,bridge:tS,bulb:nd,list:Ny,trash:bS,fit:nS,redo:Jy,map:By,opening:cy,furniture:GM,layers:Dy,stairs:ny,rotateCw:eS,zoomIn:LS,zoomOut:DS,split:pS,duplicate:ay,window:HM,room:fS,switch:yS,outlet:sd,ceilingFan:Ml,speaker:uS,soundbar:WM,appliance:xl,washer:ld,dryer:ld,fridge:xl,maximize:ky,minimize:Hy,lock:Oy,presence:rd,bike:XM,floorFan:Ml,volume:AS,muted:CS,play:qy,pause:Xy,skipBack:rS,skipFwd:oS,up:ty};function lt(n,e=18,t=1.8){const i=OM(cd[n]||cd.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const Tc="house3d:kiosk",Ac="house3d-kiosk",IS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,US=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Pf(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function hd(n,e){if(!n||n.getElementById(Ac))return!!n;const t=document.createElement("style");return t.id=Ac,t.textContent=e,n.appendChild(t),!0}function ud(n){n?.getElementById(Ac)?.remove()}const uh=()=>{try{return localStorage.getItem(Tc)==="1"}catch{return!1}};function Lf(){const{main:n,root:e}=Pf(),t=hd(n,IS),i=hd(e,US);return t&&i}function Df(){const{main:n,root:e}=Pf();ud(n),ud(e)}function NS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function FS(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function OS(){const n=!uh();try{n?localStorage.setItem(Tc,"1"):localStorage.removeItem(Tc)}catch{}return n?(NS(),{on:n,ok:Lf()}):(Df(),FS(),{on:n,ok:!0})}function BS(){if(uh()){let n=0;const e=setInterval(()=>{(Lf()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",Df)}const yl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},kS={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},zS={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},dd=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],HS="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",fd="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",GS="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Sl=new Je("#17274f"),fs=new Je,bl=n=>`#${n.getHexString()}`;function wl(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function VS(n,e){const t=Vn((n-e.min)/(e.max-e.min),0,1);return fs.set("#1c4fc0").lerp(new Je("#8a3d12"),t).clone()}function WS(n,e,t,{onFocus:i,onMenu:s}){const{state:r}=t,o={room:"all",sheet:null,level:e.levels[0].id};let a=null;const c=new Map(e.rooms.map(G=>[G.id,G.name])),h=e.lights.filter(G=>!G.plate&&!G.dumb&&!G.device);let l=new Map,d=new Map;const u=[];function f(G,ie){const _e=G.members.filter(Ne=>t.lightCfg.get(Ne)?.critical);if(!_e.length){p.toggle(G,ie);return}for(const Ne of G.members)_e.includes(Ne)||t.setLight(Ne,{on:ie});B(`${G.name}: left ${_e.map(Ne=>t.lightCfg.get(Ne).name).join(", ")} as it is (critical)`)}let _=0;const v=G=>(G?.link?.id||"").startsWith("media_player.");let p=null,m=new Map;const y=new Map(e.rooms.map(G=>[G.id,G.level])),L=e.levels.length>1,w=O("canvas",{tabindex:-1}),T=O("div.tooltip"),C=O("div.home-sub"),I=O("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:jt},lt("power",21,2.2)),M=O("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(M)},lt("settings",17)),g=O("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(g,"scan")},lt("camera",17)),x=O("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(x,"kiosk")},lt(uh()?"minimize":"maximize",17)),A=O("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(A,"layout")},lt("split",17)),D=O("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(D,"agent")},lt("sparkles",13,2.2),O("span","AI")),k=O("div.scenes"),F=O("div.groups");F.style.display="none";const P=O("div.rooms"),z=O("span.title"),b=O("div.grid"),U=O("section.panel",k,F,P,O("div.list-head",z,O("button.pill",{onclick:()=>zt(!0)},"All on"),O("button.pill",{onclick:()=>zt(!1)},"All off")),O("div.devices",b)),N=O("section.sheet.hidden");N.inert=!0;const W=O("div.panel-toast");function B(G,ie=null){W.replaceChildren(...ie?[O("span.toast-ai",lt("sparkles",13,2.2),ie),O("span",G)]:[G]),W.classList.toggle("ai",!!ie),W.classList.add("show"),clearTimeout(W.timer),W.timer=setTimeout(()=>W.classList.remove("show"),3200)}const ce=O("div.confirm.hidden"),oe=O("div.ring.hidden"),De=new Map,Fe=O("div.floors",{role:"group","aria-label":"Floors",hidden:!L},e.levels.map(G=>{const ie=O("span.count.zero","0"),_e=O("button.floor",{"aria-label":G.name,onclick:()=>{$t(G.id)}},O("span",G.name),ie);return De.set(G.id,{b:_e,count:ie}),_e})),qe=O("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},lt("fit",15,2)),X=O("div.card-clip",O("div.stage",w,Fe,qe),O("div.tint"),O("header.top",O("div.home",O("div.home-badge",lt("home",17)),O("div",O("div.home-name",e.name),C)),D,x,A,g,M,I),T,U,N,W,ce,oe),Z=O("div.card.booting",O("div.notch"),X);n.replaceChildren(Z);const Ae=new Map;for(const G of e.scenes){const ie=O("button.scene",{onclick:()=>{t.applyScene(G.id)}},lt(G.icon,19),G.name);Ae.set(G.id,ie),k.append(ie)}e.scenes.length||(k.style.display="none");const Ze="house3d:room",Ue=120*1e3,gt=()=>{try{return localStorage.getItem(Ze)||null}catch{return null}},Vt=G=>{try{G?localStorage.setItem(Ze,G):localStorage.removeItem(Ze)}catch{}};let dt=Date.now();for(const G of["pointerdown","keydown","wheel"])n.addEventListener(G,()=>{dt=Date.now()},{capture:!0,passive:!0});function ht(){const G=gt();G&&Dt.has(G)&&o.room!==G&&bt(G)}setInterval(()=>{!o.sheet&&gt()&&Date.now()-dt>Ue&&ht()},15e3);const Dt=new Map;for(const G of[{id:"all",name:"All"},...e.rooms.filter(ie=>!ie.hidden&&ie.active!==!1)]){const ie=O("span.count.zero","0"),_e=O("button.room",{onclick:()=>{bt(G.id)}},G.name,ie);Dt.set(G.id,{b:_e,count:ie}),P.append(_e)}function bt(G){G!=="all"&&!Dt.has(G)||(o.room===G&&(G="all"),o.room=G,fe(),Jn(),Dt.get(G).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(G==="all"?null:{kind:"room",id:G}))}function $t(G){o.room!=="all"&&y.get(o.room)!==G&&(o.room="all",fe()),a?.setLevel(G),tn(G)}function tn(G){o.level!==G&&(o.level=G,L&&o.room==="all"&&fe(),Jn())}function Xt(G){return o.room==="all"||G.room===o.room}function zt(G){if(o.room==="all"){t.setAllLights(G);return}for(const ie of h)ie.room===o.room&&!ie.critical&&t.setLight(ie.id,{on:G})}function jt(){if(Object.values(r.lights).some(ie=>ie.on)||Object.values(r.acs).some(ie=>ie.on)){t.setAllLights(!1);for(const ie of Object.keys(r.acs))t.acCfg.get(ie).critical||t.setAC(ie,{on:!1})}else t.setAllLights(!0)}const J=new Map;function dn(G){const ie=G.capabilities.includes("brightness"),_e=()=>G.capabilities.length>0||v(G)||l.has(G.id),Ne=O("div.tile-sub"),Le=ti?null:O("button.tile-more",{"aria-label":`${G.name} settings`,onclick:be=>{be.stopPropagation(),Se({kind:"light",id:G.id})}},lt("sliders",15)),ee=O(`div.tile${ie?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":G.name},O("div.bubble",lt(G.plate||G.device||G.capabilities.length?G.type:"plug",19)),O("div.tile-text",O("div.tile-name",G.name),Ne),G.critical?O("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},lt("lock",14,2.2)):null,Le,O("div.tile-level"));let Me=null;ee.addEventListener("pointerdown",be=>{if(be.target.closest(".tile-more")||be.button!==0)return;ee.setPointerCapture(be.pointerId);const Xe=r.lights[G.id];Me={x:be.clientX,y:be.clientY,start:Xe.on?Xe.brightness:0,moved:!1,step:null},ee.classList.add("pressed"),ti&&_e()&&(Me.hold=setTimeout(()=>{!Me||Me.moved||(Me=null,ee.classList.remove("pressed"),Se({kind:"light",id:G.id}))},420))}),ee.addEventListener("pointermove",be=>{if(!Me)return;const Xe=be.clientX-Me.x;if(Math.hypot(Xe,be.clientY-Me.y)>8&&clearTimeout(Me.hold),!Me.moved&&ie&&Math.abs(Xe)>6&&Math.abs(Xe)>Math.abs(be.clientY-Me.y)&&(Me.moved=!0,ee.classList.add("dragging")),Me.moved){const tt=Vn(Me.start+Xe/ee.clientWidth,0,1),nt=Math.round(tt*20);nt!==Me.step&&(Me.step,Me.step=nt),t.setLight(G.id,tt<.04?{on:!1}:{on:!0,brightness:tt})}});const Ie=be=>{if(!Me)return;const Xe=!Me.moved&&be.type==="pointerup";clearTimeout(Me.hold),Me=null,ee.classList.remove("pressed","dragging"),Xe&&le(G.id)};return ee.addEventListener("pointerup",Ie),ee.addEventListener("pointercancel",Ie),ee.addEventListener("keydown",be=>{(be.key===" "||be.key==="Enter")&&(be.preventDefault(),le(G.id))}),{el:ee,cfg:G,kind:"light",update(){const be=r.lights[G.id];ee.classList.toggle("on",be.on),ee.style.setProperty("--c",bl(Zo(be,fs))),ee.style.setProperty("--level",be.on?String(be.brightness):"0");const Xe=d.get(G.id),tt=Xe?`${wl(G,be)} · off in ${_f(Xe.left)}`:wl(G,be);Ne.textContent=o.room==="all"&&!ti?`${tt} · ${c.get(G.room)}`:tt,ee.classList.toggle("timing",!!Xe),Le&&(Le.hidden=!_e())}}}function mt(G){const ie=O("div.tile-sub"),_e=O("div.value"),Ne=O("div.bubble"),Le=Ie=>be=>{be.stopPropagation();const Xe=r.acs[G.id];t.setAC(G.id,{on:!0,target:Xe.target+Ie})},ee=O("div.tile.ac",{role:"button",tabindex:0,"aria-label":G.name,onclick:()=>Se({kind:"ac",id:G.id})},Ne,O("div.tile-text",O("div.tile-name",G.name),ie),G.critical?O("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},lt("lock",14,2.2)):null,O("div.stepper",O("button",{"aria-label":"Cooler",onclick:Le(-1)},lt("minus",15,2.2)),_e,O("button",{"aria-label":"Warmer",onclick:Le(1)},lt("plus",15,2.2))),O("button.mini-power",{"aria-label":`${G.name} power`,onclick:Ie=>{Ie.stopPropagation();const be=!r.acs[G.id].on;Pe(G,be,()=>{t.setAC(G.id,{on:be})})}},lt("power",16,2.2)));ee.addEventListener("keydown",Ie=>{Ie.key==="Enter"&&Se({kind:"ac",id:G.id})});let Me=null;return{el:ee,cfg:G,kind:"ac",update(){const Ie=r.acs[G.id];ee.classList.toggle("on",Ie.on),ee.classList.toggle("idle",Ie.on&&Ie.idle),ee.style.setProperty("--c",Gn[Ie.mode]),Me!==Ie.mode&&(Ne.replaceChildren(lt(G.type==="thermostat"?"thermo":Ie.mode,19)),Me=Ie.mode),_e.textContent=`${Ie.target}°`,ie.textContent=`${Ie.on?Ie.idle?"Idle":yl[Ie.mode]:"Off"} · Room ${Ie.roomTemp.toFixed(ti?0:1)}°`}}}for(const G of e.acs)J.set(G.id,mt(G));const H=new Set(e.lights.filter(G=>Ti(G)).map(G=>G.id)),S=new Set(e.lights.filter(G=>G.plate).map(G=>G.id)),te=G=>G.plate?H.has(G.id):G.dumb?H.has(G.poweredBy)&&S.has(G.poweredBy):!0;for(const G of e.lights)te(G)&&J.set(G.id,dn(G));function le(G){const ie=t.lightCfg.get(G);Pe(ie,!r.lights[G].on,()=>{a?.lights.get(G)?.bump(),t.toggleLight(G)})}const ue=G=>["tv","soundbar"].includes(G?.type)||(G?.link?.id||"").startsWith("media_player."),Re=(G,ie)=>G?.confirm===!0||ue(G)&&G?.confirm!==!1||!ie&&G?.confirmOff===!0;function Pe(G,ie,_e){if(!Re(G,ie)){_e();return}const Ne=()=>{ce.classList.add("hidden"),ce.replaceChildren()};ce.replaceChildren(O("div.confirm-box",O("div.confirm-title",`Turn ${G.name} ${ie?"on":"off"}?`),O("div.confirm-actions",O("button.pill",{onclick:Ne},"Cancel"),O("button.pill.primary",{onclick:()=>{Ne(),_e()}},ie?"Turn on":"Turn off")))),ce.classList.remove("hidden"),ce.onclick=Le=>{Le.target===ce&&Ne()}}function fe(){const G=[];let ie=0;const _e=Le=>{Le.el.style.setProperty("--i",ie++),G.push(Le.el)},Ne=[...e.levels].sort((Le,ee)=>(ee.id===o.level)-(Le.id===o.level));for(const Le of Ne){const ee=G.length;for(const Me of e.rooms){if(Me.level!==Le.id||o.room!=="all"&&Me.id!==o.room)continue;const Ie=[...J.values()].filter(be=>be.cfg.room===Me.id);Ie.length&&(o.room==="all"&&G.push(O("div.group-label",Me.name)),Ie.filter(be=>be.kind==="ac").forEach(_e),Ie.filter(be=>be.kind==="light").forEach(_e))}L&&o.room==="all"&&G.length>ee&&G.splice(ee,0,O("div.level-label",Le.name))}G.length?ti&&e.lights.some(Le=>Le.capabilities.length&&Xt(Le))&&G.push(O("div.grid-hint","Touch and hold a light for brightness and colour")):G.push(O("div.group-label","No devices in this room yet")),b.replaceChildren(...G),b.parentElement.scrollTop=0}let pe=null;function Se(G){o.sheet=G,G.kind==="group"&&p?.show(m.get(G.id),!0),pe=G.kind==="display"?ct():G.kind==="ac"?je(G.id):G.kind==="group"?Ye(G.id):v(t.lightCfg.get(G.id))?at(G.id):Pt(G.id),clearInterval(_),pe.live&&(_=setInterval(()=>pe?.update(),1e3)),N.replaceChildren(...pe.nodes),U.classList.add("hidden"),N.classList.remove("hidden"),U.inert=!0,N.inert=!1,Z.classList.add("detail"),cn(),G.kind!=="display"&&i(G.kind==="ac"?G:{kind:"room",id:t.lightCfg.get(G.kind==="group"?m.get(G.id).members[0]:G.id).room}),Jn()}function Qe(){return o.sheet?(clearInterval(_),o.sheet.kind==="group"&&p?.show(m.get(o.sheet.id),!1),o.sheet=null,pe=null,N.classList.add("hidden"),U.classList.remove("hidden"),U.inert=!1,N.inert=!0,Z.classList.remove("detail"),i(o.room==="all"?null:{kind:"room",id:o.room}),Jn(),!0):!1}function Oe(G,ie,_e){return O("div.sheet-head",O("button.round",{"aria-label":"Back",onclick:Qe},lt("back",19,2.2)),O("div.sheet-title",O("div.sheet-name",G),ie),_e)}function Ee(G){const ie=O("span.num"),_e=O("div.big",ie,O("small",G));let Ne=null;return{el:_e,set(Le,ee){_e.classList.toggle("off",ee),Le!==Ne&&(Ne!==null&&(ie.classList.remove("tick-up","tick-down"),ie.offsetWidth,ie.classList.add(Le>Ne?"tick-up":"tick-down")),ie.textContent=Le,Ne=Le)}}}function je(G){const ie=t.acCfg.get(G),_e=()=>r.acs[G],Ne=ze=>t.setAC(G,ze),Le=t.acCfg.get(G),ee=O("div.sheet-sub"),Me=O("button.round.power",{"aria-label":"Power",onclick:()=>{const ze=!_e().on;Pe(Le,ze,()=>{Ne({on:ze})})}},lt("power",21,2.2)),Ie=Ee("°C"),be=O("button.toggle-chip",{onclick:()=>{Ne({eco:!_e().eco})}},lt("leaf",17),"Eco Mode",O("span.switch")),Xe=ko({min:ie.min,max:ie.max,value:_e().target,gradient:HS,labels:[`${ie.min}°`,`${ie.max}°`],onInput:ze=>Ne({on:!0,target:ze})}),tt=()=>t.acFeatures(G),nt=(ze,E,q,ae,K)=>{const Q=O("div.option-value");let he=O("span");const ye=O("button.option",{onclick:()=>{ye.classList.add("open"),IM(X,ye,ae().map(we=>({label:q[we],selected:_e()[ze]===we,icon:_e()[ze]===we?lt("check",16,2.4):null,action:()=>{Ne(ze==="mode"?{on:!0,mode:we}:{[ze]:we})}})),{onClose:()=>ye.classList.remove("open")})}},he,O("span.corner",lt("down",15,2.2)),O("div.option-label",E),Q);let ge=null;return{el:ye,update(){Q.textContent=q[_e()[ze]];const we=K||_e().mode;if(ge!==we){const Ve=lt(we,24,1.6);he.replaceWith(Ve),he=Ve,ge=we}}}},_t=nt("mode","Mode",yl,()=>tt().modes,null),Lt=nt("fan",ti?"Fan":"Fan speed",kS,()=>tt().fans,"fan"),qt=nt("swing","Airflow",zS,()=>bp,"wind"),Qt=O("div.option-value"),rn=O("button.option",{onclick:()=>{Ne({sleep:!_e().sleep})}},lt("moon",24,1.6),O("span.corner.dot"),O("div.option-label","Sleep"),Qt),hn=O("div.options",_t.el,Lt.el,rn,qt.el);return{nodes:[Oe(ie.name,ee,Me),O("div.readout",Ie.el,be),O("div.slider-row",O("button.round",{"aria-label":"Cooler",onclick:()=>{Ne({on:!0,target:_e().target-1})}},lt("minus",18,2.2)),Xe.el,O("button.round",{"aria-label":"Warmer",onclick:()=>{Ne({on:!0,target:_e().target+1})}},lt("plus",18,2.2))),hn],update(){const ze=_e(),E=tt(),q=[[_t.el,E.modes.length>0],[Lt.el,E.fans.length>0],[rn,E.sleep],[qt.el,E.swing]];for(const[ae,K]of q)ae.hidden=!K;be.hidden=!E.eco,hn.style.gridTemplateColumns=`repeat(${q.filter(([,ae])=>ae).length||1}, 1fr)`,Me.classList.toggle("on",ze.on),ee.replaceChildren(lt("thermo",14),"Room ",O("b",`${ze.roomTemp.toFixed(1)}°C`),O("span.live",{style:{background:ze.on?Gn[ze.mode]:"rgba(255,255,255,.25)",boxShadow:ze.on&&!ze.idle?`0 0 8px ${Gn[ze.mode]}`:"none"}})),Ie.set(ze.target,!ze.on),Xe.set(ze.target),be.classList.toggle("on",ze.eco),_t.update(),Lt.update(),qt.update(),rn.classList.toggle("active",ze.sleep),Qt.textContent=ze.sleep?"On":"Off"}}}function ct(){const G=O("div.sheet-sub"),ie=()=>a?a.graphics:ei();let _e=null;const Ne=he=>{td(he),Ec(),a?.setGraphics(he)&&B("This one takes effect after a refresh (button below)"),Q.update()},Le=(he,ye,ge)=>{const we=O("div.disp-seg");return{el:we,draw:()=>we.replaceChildren(...he.map(([et,Ce])=>O(`button.pill${ye()===et?".on":""}`,{onclick:()=>{ge(et)}},Ce)))}},ee=(()=>{const he=O("button.disp-toggle",{onclick:()=>{Ne({maxFps:(ie().maxFps||0)>0?0:60})}},O("span.disp-knob"),O("span",O("b","Lock to 60 fps"),O("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:he,draw:()=>he.classList.toggle("on",(ie().maxFps||0)>0)}})(),Me=(he,ye,ge)=>{const we=O("button.disp-toggle",{onclick:()=>{Ne({[he]:!ie()[he]})}},O("span.disp-knob"),O("span",O("b",ye),ge?O("small",ge):null));return{el:we,draw:()=>we.classList.toggle("on",!!ie()[he])}},Ie=Le([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],Ef,he=>{SM(he),Q.update()}),be=Le([[null,"Whole home"],...[...Dt.keys()].filter(he=>he!=="all").map(he=>[he,c.get(he)])],gt,he=>{Vt(he),he&&ht(),Q.update()}),Xe=Le([["low","Low power"],["full","Full"],["device","Device default"]],()=>EM()?Object.entries(ed).find(([,he])=>Object.entries(he).every(([ye,ge])=>ei()[ye]===ge))?.[0]||null:"device",he=>{const ye=he==="device"?wM():td(ed[he]);Ec(),a?.setGraphics({...ye})&&B("This one takes effect after a refresh (button below)"),Q.update()}),tt=Le([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ei().pixelRatio,he=>Ne({pixelRatio:he})),nt=Le([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ei().motionPixelRatio>0?ei().motionPixelRatio:null,he=>Ne({motionPixelRatio:he})),_t=Le([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ei().sharpFade??0,he=>Ne({sharpFade:he})),Lt=Le([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ei().sunDetail,he=>Ne({sunDetail:he})),qt=Le([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ei().lampShadowCap,he=>Ne({lampShadowCap:he})),Qt=Le([[0,"Off"],[4,"4×"]],()=>ei().glowSamples,he=>Ne({glowSamples:he})),rn=[ee,Me("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Me("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Me("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Me("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Me("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],hn=[Me("glow","Glow","bloom around lit lamps"),Me("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Me("sunShadows","Sun shadows"),Me("windowLight","Window light","soft daylight beams"),Me("antialias","Smooth edges","MSAA; after a refresh"),Me("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],ze=O("span.disp-fps","—"),E=O("p.timer-note.disp-note.disp-fault"),q=O("button.pill",{onclick:async()=>{a&&(q.disabled=!0,ze.textContent="measuring for 4 s…",_e=a.bench?await a.bench(4):{fps:await a.measure(3)},q.disabled=!1,Q.update())}},lt("activity",14),"Benchmark"),ae=O("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},lt("rotate",14),"Refresh dashboard (load updates)"),Q={nodes:[Oe("Display",G,null),O("div.field-label",O("span","Layout")),Ie.el,O("div.field-label",O("span","Room on this device")),be.el,O("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),O("div.field-label",O("span","Graphics on this device")),Xe.el,O("div.field-label",O("span","Resolution when still (pixels per screen point)")),tt.el,O("div.field-label",O("span","Resolution while moving")),nt.el,O("div.field-label",O("span","Sharpen after moving")),_t.el,O("div.disp-toggles",hn.map(he=>he.el)),O("div.field-label",O("span","Sun shadow detail")),Lt.el,O("div.field-label",O("span","Performance")),O("div.disp-toggles",rn.map(he=>he.el)),O("div.field-label",O("span","Lamps casting shadows, at most")),qt.el,O("div.field-label",O("span","Glow smoothing (MSAA; costly on old tablets)")),Qt.el,O("div.disp-row",q,ze),E,ae,O("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const he=ie();Ie.draw(),be.draw(),Xe.draw(),tt.draw(),nt.draw(),_t.draw(),Lt.draw(),qt.draw(),Qt.draw();for(const we of[...hn,...rn])we.draw();G.replaceChildren(`${_s.gpu||"GPU unknown"} · started ${_s.low?"low power":"full"} (${_s.source})`),E.hidden=!he.fault,E.textContent=he.fault?`Graphics fallback: ${he.fault}. Refresh to try again.`:"";const ye=he.size?`${he.size[0]}×${he.size[1]}`:"",ge=_e;ze.textContent=ge==null?`drawing ${ye} at ${he.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${ge.fps} fps`,ge.frameP90!=null?`p90 ${ge.frameP90} ms`:null,ge.calls!=null?`${ge.calls} draws`:null,ge.cpuMed!=null?`CPU ${ge.cpuMed} ms`:null,ge.renderPixelRatio?`while moving at ${ge.renderPixelRatio}× (${ye})`:`${ye} at ${he.drawnPixelRatio}×`,ge.fastShaders?`fast shaders ${Object.values(ge.fastShaders).filter(Boolean).length}/${Object.keys(ge.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Q}const Mt={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},j=G=>G?.tvColour?{...G.tvColour}:{...Mt},Be=G=>G?.tvColour?e.lights.find(ie=>ie.id===G.tvColour.light&&ie.follow):e.lights.find(ie=>ie.follow),me=()=>e.lights.filter(G=>(G.capabilities||[]).includes("color")&&G.link?.service==="homeassistant"&&String(G.link.id||"").startsWith("light.")),ke=G=>!!on(`script.lamp_step_${String(G).split(".")[1]}`)||/KAJPLATS/i.test(xh(G));function Ge(G){let ie=!1;for(const _e of e.lights){if(_e.type!=="tv")continue;const Ne=Be(_e),Le=on(j(_e).target)?.state;if(!(!Ne||!Le)){if(Le===G.link?.id)return Ne.follow;Ne.id===G.id&&(ie=!0)}}return ie?null:G.follow||null}function xe(G){const ie=j(G);if(!on(ie.interval)&&!on(ie.band))return null;const _e=Be(G),Ne=(K,Q)=>Yi("input_number","set_value",{value:Q},K).catch(he=>B(he.message||String(he))),Le=K=>e.lights.find(Q=>Q.link?.id===K)?.name||on(K)?.attributes?.friendly_name||K,ee=()=>on(ie.target)?on(ie.target).state:null,Me=O("b"),Ie=_e?O("button.disp-toggle",{onclick:K=>{K.currentTarget.classList.toggle("on"),Yi("input_boolean","toggle",{},_e.follow).catch(Q=>B(Q.message||String(Q)))}},O("span.disp-knob"),O("span",Me,O("small","takes the colour of the top of the screen"))):null,be=async K=>{const Q=on(ie.target)?.attributes?.options||[];try{Q.includes(K)||await Yi("input_select","set_options",{options:[...Q,K]},ie.target),await Yi("input_select","select_option",{option:K},ie.target)}catch(he){B(he.message||String(he))}},Xe=O("div.field-label",O("span","Light that follows")),tt=O("div.tv-target");let nt=null;const _t=()=>{const K=ee();Xe.style.display=tt.style.display=K==null?"none":"";const Q=me(),he=JSON.stringify([K,Q.map(ge=>[ge.id,ge.name])]);if(K==null||he===nt)return;nt=he;const ye=Q.filter((ge,we)=>Q.findIndex(Ve=>Ve.link.id===ge.link.id)===we).map(ge=>[ge.link.id,ge.name]);if(ye.some(([ge])=>ge===K)||ye.push([K,Le(K)]),ye.length<=4)tt.replaceChildren(O("div.disp-seg",...ye.map(([ge,we])=>O(`button.pill${ge===K?".on":""}`,{onclick:()=>{be(ge)}},we))));else{const ge=O("select.media-select",{"aria-label":"Light that follows",onchange:()=>be(ge.value)},...ye.map(([we,Ve])=>O("option",{value:we},Ve)));ge.value=K,tt.replaceChildren(ge)}},Lt=(K,Q)=>{const he=O("div.disp-seg");let ye=null;return{row:he,draw:()=>{const we=Number(on(K)?.state);we!==ye&&(ye=we,he.replaceChildren(...Q.map(([Ve,et])=>O(`button.pill${we===Ve?".on":""}`,{onclick:()=>{Ne(K,Ve)}},et))))}}},qt=Lt(ie.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Qt=Lt(ie.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),rn=Lt(ie.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),hn=O("div.field-label",O("span","Fade")),ze=O("p.timer-note","This lamp can’t fade; steps only."),E=O("span"),q=O("span");return{el:O("div.tv-colour",Ie,Xe,tt,O("div.field-label",O("span","Colour sampled every"),E),qt.row,O("div.field-label",O("span","Top band of the picture"),q),Qt.row,O("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Ie?.classList.toggle("on",on(_e.follow)?.state==="on");const K=ee();Ie&&(Me.textContent=`${K?Le(K):_e.name} follows the picture`),_t();const Q=!!(K&&on(ie.fade)),he=Q&&!ke(K);hn.style.display=rn.row.style.display=he?"":"none",ze.style.display=Q&&!he?"":"none",Q&&!he&&(ze.textContent=/KAJPLATS/i.test(xh(K))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),he&&rn.draw(),qt.draw(),Qt.draw();const ye=Number(on(ie.interval)?.state),ge=Number(on(ie.band)?.state);E.textContent=Number.isFinite(ye)?ye===0?"as fast as it can":`${ye} s + sampling`:"—",q.textContent=Number.isFinite(ge)?`top ${ge} %`:"—"}}}function at(G){const ie=t.lightCfg.get(G),_e=ie.link.id,Ne=()=>on(_e),Le=(Ce,Te)=>Qr(_e,Ce,Te).catch(ft=>B(`${ie.name}: ${ft.message||ft.code||ft}`)),ee=O("div.sheet-sub"),Me=O("button.round.power",{"aria-label":"Power",onclick:()=>le(G)},lt("power",21,2.2)),Ie=Ee("%"),be=[Oe(ie.name,ee,Me),O("div.readout",Ie.el)];let Xe=0;const tt=ko({min:0,max:100,value:Math.round((Ne()?.attributes?.volume_level??0)*100),gradient:fd,detent:5,onInput:Ce=>{Xe=Date.now(),Ie.set(Ce,!1),clearTimeout(tt.t),tt.t=setTimeout(()=>Le("volume_set",{volume_level:Ce/100}),150)}}),nt=O("button.round",{"aria-label":"Mute",onclick:()=>{Le("volume_mute",{is_volume_muted:!Ne()?.attributes?.is_volume_muted})}},lt("speaker",18)),_t=O("div.slider-row",nt,tt.el,O("button.round",{"aria-label":"Louder",onclick:()=>{Le("volume_up")}},lt("plus",18))),Lt=O("div.media-transport",O("button.round",{"aria-label":"Previous",onclick:()=>Le("media_previous_track")},lt("skipBack",18,2.2)),O("button.round.play",{"aria-label":"Play or pause",onclick:()=>{Le("media_play_pause")}},lt("play",20,2.2)),O("button.round",{"aria-label":"Next",onclick:()=>Le("media_next_track")},lt("skipFwd",18,2.2))),qt=Lt.children[1],Qt=O("select.media-select",{onchange:()=>Le("select_source",{source:Qt.value})}),rn=O("select.media-select",{onchange:()=>Le("select_sound_mode",{sound_mode:rn.value})}),hn=O("label.media-field",O("span","Input"),Qt),ze=O("label.media-field",O("span","Sound mode"),rn),E=O("div.sheet-note");let q=null,ae=null,K=null,Q=null,he=null,ye=null;if(ie.remote||ie.volumeScript){const Ce=yt=>Yi("remote","send_command",{command:yt},ie.remote).catch(Yt=>B(`Remote: ${Yt.message||Yt.code||Yt}`)),Te=yt=>(ie.volumeScript?Yi("script",ie.volumeScript.replace(/^script\./,""),{steps:yt}):Qr(_e,yt>0?"volume_up":"volume_down")).catch(Yt=>B(`Volume: ${Yt.message||Yt.code||Yt}`)),ft=(yt,Yt,Sn,Ut="")=>{let Zt=0;const En=()=>{clearInterval(Zt),Zt=0};return O(`button.round${Ut}`,{"aria-label":yt,onpointerdown:Ht=>{Ht.preventDefault(),Sn(),En(),Zt=setInterval(Sn,260)},onpointerup:En,onpointerleave:En,onpointercancel:En,oncontextmenu:Ht=>Ht.preventDefault()},Yt)},Ot=(yt,Yt,Sn,Ut="")=>O(`button.round${Ut}`,{"aria-label":yt,onclick:()=>{Sn()}},Yt);ae=ie.volumeScript?e.lights.find(yt=>yt.type==="soundbar"&&yt.room===ie.room&&yt.link?.service==="homeassistant"&&yt.link.id.startsWith("media_player."))?.link.id||null:_e;const Et=ae;K=O("div.vol-track",O("i.vol-fill")),Q=O("span.vol-pct",""),he=O("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Et&&Qr(Et,"volume_mute",{is_volume_muted:!on(Et)?.attributes?.is_volume_muted}).catch(yt=>B(`Mute: ${yt.message||yt.code||yt}`))}},lt("volume",20,2));let At=null;const nn=yt=>{const Yt=K.getBoundingClientRect();return Vn(1-(yt.clientY-Yt.top)/Yt.height,0,1)},We=yt=>{Xe=Date.now(),K.style.setProperty("--v",String(yt)),Q.textContent=`${Math.round(yt*100)}%`};K.addEventListener("pointerdown",yt=>{!Et||on(Et)?.attributes?.volume_level==null||(yt.preventDefault(),K.setPointerCapture(yt.pointerId),At=!0,We(nn(yt)))}),K.addEventListener("pointermove",yt=>{At&&We(nn(yt))});const Ct=yt=>{if(!At)return;At=null;const Yt=nn(yt);We(Yt),Qr(Et,"volume_set",{volume_level:Math.round(Yt*100)/100}).catch(Sn=>B(`Volume: ${Sn.message||Sn.code||Sn}`))};K.addEventListener("pointerup",Ct),K.addEventListener("pointercancel",()=>{At=null});const pt=ie.remote?O("div.dpad-ring",ft("Up",lt("up",26,2.4),()=>Ce("DPAD_UP"),".arrow.up"),ft("Left",lt("back",26,2.4),()=>Ce("DPAD_LEFT"),".arrow.left"),ft("Right",lt("next",26,2.4),()=>Ce("DPAD_RIGHT"),".arrow.right"),ft("Down",lt("down",26,2.4),()=>Ce("DPAD_DOWN"),".arrow.down"),Ot("OK",O("span","OK"),()=>Ce("DPAD_CENTER"),".ok")):null;ye=ie.remote?Ot("Play or pause",lt("play",20,2.2),()=>Ce("MEDIA_PLAY_PAUSE")):null;const an=ie.remote?O("div.remote-keys",Ot("Back",lt("undo",20,2.2),()=>Ce("BACK")),Ot("Home",lt("home",20,2),()=>Ce("HOME")),ye):null;q=O("div.remote-body",O("div.remote-main",pt,an),O("div.vol-pill",he,ft("Volume up",lt("plus",20,2.4),()=>Te(1),".vol-key"),K,ft("Volume down",lt("minus",20,2.4),()=>Te(-1),".vol-key"),Q))}const ge=ie.type==="tv"?xe(ie):null,we=O("div.field-label",O("span","Volume")),Ve=O("div.field-label",O("span","Playback"));be.push(...q?[O("div.field-label",O("span","Remote")),q]:[],we,_t,Ve,Lt,...ge?[O("div.field-label",O("span","Backlight from the picture")),ge.el]:[],hn,ze,E);const et=(Ce,Te,ft)=>{const Ot=JSON.stringify(Te);Ce.dataset.key!==Ot&&(Ce.dataset.key=Ot,Ce.replaceChildren(...Te.map(Et=>O("option",{value:Et},Et)))),ft!=null&&document.activeElement!==Ce&&(Ce.value=ft)};return{nodes:be,live:!0,update(){const Ce=Ne(),Te=Ce?.attributes||{},ft=r.lights[G].on;Me.classList.toggle("on",ft);const Ot=[Te.app_name,Te.media_title].filter(Boolean).join(" · ");ee.replaceChildren(c.get(ie.room)," · ",O("b",Ce?Ce.state==="unavailable"?"Offline":Ce.state[0].toUpperCase()+Ce.state.slice(1):"Not found"),Ot?` · ${Ot}`:"");const At=Te.volume_level!=null&&!ie.volumeScript&&!q;_t.style.display=we.style.display=At?"":"none",At&&Date.now()-Xe>2500&&(tt.set(Math.round(Te.volume_level*100)),Ie.set(Math.round(Te.volume_level*100),!ft||Te.is_volume_muted)),At||Ie.set(ft?100:0,!ft),be[1].style.display=q?"none":"",nt.classList.toggle("on",!!Te.is_volume_muted);const nn=Ce?.state==="playing";qt.replaceChildren(lt(nn?"pause":"play",20,2.2)),ye?.replaceChildren(lt(nn?"pause":"play",20,2.2));const We=["playing","paused","buffering"].includes(Ce?.state)||!!Te.media_title;if(Ve.style.display=Lt.style.display=We?"":"none",K){const Ct=ae?on(ae)?.attributes||{}:{},pt=Ct.volume_level!=null;K.classList.toggle("unknown",!pt),pt&&Date.now()-Xe>2500&&(K.style.setProperty("--v",String(Ct.volume_level)),Q.textContent=Ct.is_volume_muted?"muted":`${Math.round(Ct.volume_level*100)}%`),pt||(Q.textContent=""),he.replaceChildren(lt(Ct.is_volume_muted?"muted":"volume",20,2)),he.classList.toggle("on",!!Ct.is_volume_muted)}hn.style.display=Array.isArray(Te.source_list)&&Te.source_list.length?"":"none",Array.isArray(Te.source_list)&&et(Qt,Te.source_list,Te.source),ze.style.display=Array.isArray(Te.sound_mode_list)&&Te.sound_mode_list.length?"":"none",Array.isArray(Te.sound_mode_list)&&et(rn,Te.sound_mode_list,Te.sound_mode),E.textContent=Ce?`${_e}${Te.source?` · input ${Te.source}`:""}`:`${_e} is not in Home Assistant right now`,ge?.update()}}}function Ye(G){const ie=m.get(G),_e=ie.members.filter(ee=>r.lights[ee]),Ne=[...new Set(_e.flatMap(ee=>t.lightCfg.get(ee).capabilities))],Le=()=>r.lights[_e.find(ee=>r.lights[ee].on)||_e[0]];return Pt(_e[0],{name:ie.name,caps:Ne,s:Le,set:ee=>{for(const Me of _e)t.setLight(Me,ee)},toggle:()=>{const ee=!_e.some(Me=>r.lights[Me].on);f(ie,ee)},sub:()=>{const ee=_e.filter(Me=>r.lights[Me].on).length;return[`Group · ${_e.length} lamps`," · ",O("b",ee?`${ee} on`:"Off")]}})}function Gt(G){const ie=l.get(G);if(!ie)return null;const _e=O("span.timer-text"),Ne=O("i"),Le=(tt,nt,_t,Lt)=>Yi(tt,nt,_t,Lt).catch(qt=>B(qt.message||String(qt))),ee=[O("div.timer-line",lt("clock",15,2.2),_e),O("div.timer-bar",Ne)];let Me=null,Ie=null;const be=ie.tplink;if(be?.enabled||be?.minutes){const tt=[];if(be.enabled&&(Me=O("button.disp-toggle.timer-auto",{onclick:()=>{Le("switch","toggle",{},be.enabled)}},O("span.disp-knob"),O("span",O("b","Auto-off"),O("small","the plug switches itself off after a while"))),tt.push(Me)),be.minutes){Ie=O("span.timer-mins");const nt=_t=>()=>{const Lt=on(be.minutes),qt=Lt?.attributes||{},Qt=Math.min(qt.max??1440,Math.max(qt.min??1,(Number(Lt?.state)||0)+_t));Le("number","set_value",{value:Qt},be.minutes)};tt.push(O("div.timer-step",O("button.round",{"aria-label":"15 minutes less",onclick:nt(-15)},lt("minus",16,2.4)),Ie,O("button.round",{"aria-label":"15 minutes more",onclick:nt(15)},lt("plus",16,2.4))))}ee.push(...tt)}if(ie.countdown){const tt=()=>on(ie.countdown),nt=()=>({s:1,sec:1,min:60,h:3600})[tt()?.attributes?.unit_of_measurement]||1,_t=Lt=>()=>{Le("number","set_value",{value:Math.round(Lt/nt())},ie.countdown)};ee.push(O("div.timer-pills",O("span.timer-pre","Turn off in"),O("button.pill",{onclick:_t(1800)},"30 min"),O("button.pill",{onclick:_t(3600)},"1 h"),O("button.pill",{onclick:_t(2*3600)},"2 h"),O("button.pill",{onclick:_t(0)},"Cancel")))}for(const tt of ie.autos)ee.push(O("p.timer-note",`“${tt.name}” switches it off ${hl(tt.delay)} after it comes on.`));const Xe=O("div.timer-box",...ee);return{el:Xe,update(){const tt=d.get(G);if(Xe.classList.toggle("running",!!tt),tt)_e.replaceChildren("Turns off in ",O("b",Bx(tt.left)),O("span.timer-how",` · ${tt.how}`)),Ne.style.width=`${Math.max(0,Math.min(100,tt.left/tt.total*100))}%`;else{const nt=be?.enabled?on(be.enabled)?.state==="on":!!be,_t=Number(on(be?.minutes)?.state);_e.replaceChildren(be&&nt&&_t>0?`Auto-off ${hl(_t*60)} after it comes on`:ie.autos.length?"Switched off by an automation after a while":be&&!nt?"Auto-off is off":"No timer running"),Ne.style.width="0%"}if(Me?.classList.toggle("on",on(be.enabled)?.state==="on"),Ie){const nt=Number(on(be.minutes)?.state);Ie.textContent=Number.isFinite(nt)?`after ${hl(nt*60)}`:"—"}}}}function Pt(G,ie=null){const _e=ie?{...t.lightCfg.get(G),name:ie.name,capabilities:ie.caps}:t.lightCfg.get(G),Ne=ie?ie.s:()=>r.lights[G],Le=ie?ie.set:ze=>t.setLight(G,ze),ee=_e.capabilities,Me=O("div.sheet-sub"),Ie=O("button.round.power",{"aria-label":"Power",onclick:()=>ie?ie.toggle():le(G)},lt("power",21,2.2)),be=Ee("%"),Xe=[Oe(_e.name,Me,Ie),O("div.readout",be.el)],tt={};ee.includes("brightness")&&(tt.brightness=ko({min:5,max:100,value:Math.round(Ne().brightness*100),gradient:fd,detent:5,onInput:ze=>Le({on:!0,brightness:ze/100})}),Xe.push(O("div.slider-row",O("button.round",{"aria-label":"Dimmer",onclick:()=>{Le({on:!0,brightness:Ne().brightness-.1})}},lt("dim",18)),tt.brightness.el,O("button.round",{"aria-label":"Brighter",onclick:()=>{Le({on:!0,brightness:Ne().brightness+.1})}},lt("bright",18)))));let nt=null;ee.includes("temp")&&(nt=O("span"),tt.temp=ko({min:2200,max:6500,step:100,value:Ne().temp,gradient:GS,compact:!0,detent:500,onInput:ze=>Le({on:!0,temp:ze})}),Xe.push(O("div.field-label",O("span","Colour temperature"),nt),O("div.slider-row",tt.temp.el)));let _t=null;const Lt=ie?null:Ge(_e);Lt&&(_t=O("button.disp-toggle.follow",{onclick:()=>{_t.classList.toggle("on"),Yi("input_boolean","toggle",{},Lt).catch(ze=>B(ze.message||String(ze)))}},O("span.disp-knob"),O("span",O("b",_e.followLabel||"Follow the TV picture"),O("small","its colour comes from the top of the TV screen"))),Xe.push(_t));const qt=ie?null:Gt(G);qt&&Xe.push(qt.el);let Qt=[],rn=null,hn=null;return ee.includes("color")?(hn=O("span"),rn=NM({value:Ne().color,onInput:ze=>Le({on:!0,color:ze})}),Qt=dd.map(ze=>O("button.swatch",{"aria-label":`Colour ${ze}`,vars:{"--sw":ze},onclick:()=>{Le({on:!0,color:ze})}})),Xe.push(O("div.field-label",O("span","Colour"),hn),rn.el,O("div.swatches",Qt))):Xe.push(O("div.sheet-note",lt(_e.type,20),`${c.get(_e.room)} · drag across a light tile to dim it, or ${ti?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Xe,live:!!_t,update(){const ze=Ne();Ie.classList.toggle("on",ze.on),_t&&_t.classList.toggle("on",on(Lt)?.state==="on"),qt?.update(),ie?Me.replaceChildren(...ie.sub()):Me.replaceChildren(c.get(_e.room)," · ",O("b",ze.on?"On":"Off")),be.set(ee.includes("brightness")?Math.round(ze.brightness*100):ze.on?100:0,!ze.on),tt.brightness?.set(Math.round(ze.brightness*100)),tt.temp?.set(ze.temp),nt&&(nt.textContent=ze.color?"—":`${ze.temp} K`),Qt.forEach((E,q)=>E.classList.toggle("selected",ze.color?.toLowerCase()===dd[q])),rn?.set(ze.color),hn&&(hn.textContent=ze.color?ze.color.toUpperCase():"White")}}}function cn(){T.classList.remove("show")}function Bn(G){if(!G){cn();return}let ie,_e,Ne,Le;if(G.kind==="light"){const ee=t.lightCfg.get(G.id),Me=r.lights[G.id];ie=ee.name,_e=wl(ee,Me),Ne=Me.on,Le=bl(Zo(Me,fs))}else if(G.kind==="group"){const ee=m.get(G.id);if(!ee){cn();return}const Me=ee.members.filter(Ie=>r.lights[Ie]?.on).length;ie=ee.name,_e=`${Me}/${ee.members.length} on · hold for controls`,Ne=Me>0,Le=ee.color||"#7fb0ff"}else{const ee=t.acCfg.get(G.id),Me=r.acs[G.id];ie=ee.name,_e=Me.on?`${Me.idle?"Idle":yl[Me.mode]} ${Me.target}°`:"Off",Ne=Me.on&&!Me.idle,Le=Gn[Me.mode]}T.replaceChildren(O("i.dot"),ie,O("span",_e)),T.classList.toggle("on",Ne),T.style.setProperty("--dot",Le),T.style.left=`${Vn(G.x,70,Z.clientWidth-70)}px`,T.style.top=`${Math.max(64,G.y)}px`,T.classList.add("show")}function Xi(){if(o.sheet?.kind==="ac"){const _e=r.acs[o.sheet.id];return _e.on?_e.mode==="cool"||_e.mode==="heat"||_e.mode==="auto"?VS(_e.target,t.acCfg.get(o.sheet.id)):new Je(Gn[_e.mode]).multiplyScalar(.38):Sl.clone().multiplyScalar(.8)}const G=new Je(0,0,0);let ie=0;for(const _e of e.lights){const Ne=r.lights[_e.id];if(!Ne.on)continue;const Le=_e.capabilities.includes("brightness")?Ne.brightness:1;Zo(Ne,fs),G.r+=fs.r*Le,G.g+=fs.g*Le,G.b+=fs.b*Le,ie+=Le}return ie?(G.multiplyScalar(.42/ie),Sl.clone().lerp(G,Vn(ie/3.5,.25,.8))):Sl.clone()}function Jn(){const G=h.map(Ie=>r.lights[Ie.id]),ie=G.filter(Ie=>Ie.on).length,_e=Object.values(r.acs).filter(Ie=>Ie.on),Ne=ie>0||_e.length>0;C.replaceChildren(O("span.hs-count",O("span.live",{style:Ne?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),O("b",ie?`${ie} of ${G.length}`:"No")),O("span.hs-label",`lights on${_e.length?` · AC ${_e[0].target}°`:""}`)),I.classList.toggle("on",Ne);for(const[Ie,be]of Ae)be.classList.toggle("active",t.sceneActive(Ie));for(const[Ie,{b:be,count:Xe}]of Dt){be.classList.toggle("active",o.room===Ie);const tt=h.filter(nt=>(Ie==="all"||nt.room===Ie)&&r.lights[nt.id].on).length;Xe.textContent=tt,Xe.classList.toggle("zero",tt===0||Ie==="all")}for(const[Ie,{b:be,count:Xe}]of De){be.classList.toggle("active",o.level===Ie),be.setAttribute("aria-pressed",String(o.level===Ie));const tt=h.filter(nt=>nt.level===Ie&&r.lights[nt.id].on).length;Xe.textContent=tt,Xe.classList.toggle("zero",tt===0)}const Le=h.filter(Xt),ee=Le.filter(Ie=>r.lights[Ie.id].on).length;z.replaceChildren(O("b",o.room==="all"?"Whole home":c.get(o.room)),` · ${ee} of ${Le.length} on`);for(const Ie of J.values())Ie.update();for(const Ie of u)Ie();pe?.update();const Me=bl(Xi());Z.style.setProperty("--mood",Me)}return t.on(()=>Jn()),window.addEventListener("keydown",G=>{G.key==="Escape"&&!Qe()&&s(null,"escape")}),fe(),Jn(),{canvas:w,card:Z,attach(G){a=G,Z.classList.remove("booting"),tn(G.level),ht()},setTimerSources(G){l=G;for(const ie of G.keys())J.get(ie)?.update()},setTimers(G){const ie=new Set([...d.keys(),...G.keys()]);d=G;for(const _e of ie)J.get(_e)?.update();o.sheet?.kind==="light"&&(ie.has(o.sheet.id)||l.has(o.sheet.id))&&pe?.update()},levelShown:tn,viewMoved(G){qe.classList.toggle("show",G)},showTooltip:Bn,openSheet:Se,closeSheet:Qe,selectRoom:bt,toggleLight:le,get room(){return o.room},setNotch(G){Z.style.setProperty("--notch-x",`${G}px`)},setAgentLive(G){D.hidden=!G},relayout(){Z.classList.remove("relayout"),Z.offsetWidth,Z.classList.add("relayout"),clearTimeout(Z.relayoutTimer),Z.relayoutTimer=setTimeout(()=>Z.classList.remove("relayout"),600)},setGroups(G,ie){u.length=0,p=ie,m=new Map(G.map(_e=>[_e.id,_e])),F.replaceChildren(...G.map(_e=>{const Ne=O("span.group-dot",{style:{background:_e.color}}),Le=O("span.group-n");let ee=0,Me=!1;const Ie=O("button.group",{title:`${_e.name}: ${_e.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Me){Me=!1;return}const be=!_e.members.some(Xe=>r.lights[Xe]?.on);f(_e,be),ie.show(_e,!0),setTimeout(()=>ie.show(_e,!1),1600)},onpointerdown:()=>{Me=!1,ee=setTimeout(()=>{Me=!0,Se({kind:"group",id:_e.id})},450)},onpointerup:()=>clearTimeout(ee),onpointercancel:()=>clearTimeout(ee),onpointerenter:()=>ie.show(_e,!0),onpointerleave:()=>{clearTimeout(ee),o.sheet?.id!==_e.id&&ie.show(_e,!1)},oncontextmenu:be=>be.preventDefault()},Ne,O("span.group-name",_e.name),Le);return u.push(()=>{const be=_e.members.filter(Xe=>r.lights[Xe]?.on).length;Ie.classList.toggle("on",be>0),Le.textContent=`${be}/${_e.members.length}`}),Ie})),F.style.display=G.length?"":"none",Jn()},confirmPower:Pe,setKioskIcon(G){x.replaceChildren(lt(G?"minimize":"maximize",17))},choose(G,ie,_e,{onHover:Ne=()=>{}}={}){const Le=Z.getBoundingClientRect(),ee=ie.x-Le.left,Me=ie.y-Le.top,Ie=G.length,be=Ie<=2?62:Ie<=4?74:88,Xe=()=>{oe.classList.add("hidden"),oe.replaceChildren(),Ne(null)},tt=G.slice(0,8).map((nt,_t)=>{const Lt=nt.kind==="ac"?t.acCfg.get(nt.id):t.lightCfg.get(nt.id),qt=-Math.PI/2+_t*2*Math.PI/Math.min(Ie,8),Qt=nt.kind==="ac"?r.acs[nt.id]?.on:r.lights[nt.id]?.on,rn=(Lt?.name||nt.id).length>16?`${(Lt?.name||nt.id).slice(0,15)}…`:Lt?.name||nt.id;return O(`button.ring-item${Qt?".on":""}`,{style:{left:`${ee+Math.cos(qt)*be}px`,top:`${Me+Math.sin(qt)*be}px`},onclick:hn=>{hn.stopPropagation(),Xe(),_e(nt)},onpointerenter:()=>Ne(nt),onpointerleave:()=>Ne(null)},O("span.ring-icon",lt(nt.kind==="ac"?Lt?.type==="thermostat"?"thermo":"ac":Lt?.type||"bulb",17)),O("span.ring-name",rn))});oe.replaceChildren(O("div.ring-dot",{style:{left:`${ee}px`,top:`${Me}px`}}),...tt),oe.classList.remove("hidden"),oe.onpointerdown=nt=>{nt.target===oe&&Xe()}},toast:B,anchorMenu:X}}const Cc=["sun","sofa","film","moon","door","bed","tv","sparkles"],Rc=["north","south","east","west"],$S=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],pd=["id","name","room","type","pos","y","rot","length","capabilities","color"],md=["id","name","room","wall","pos","y","min","max"];class If extends Error{}const vt=n=>{throw new If(n)},zi=n=>typeof n=="number"&&Number.isFinite(n),ha=n=>Array.isArray(n)&&n.length===2&&n.every(zi),wi=n=>Math.round(n*100)/100,Fr=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function XS(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(kr.some(s=>i[s])){for(const s of kr)delete i[s];i.linked=!0}return e}function qS(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Fr(s,kr)]));for(const s of n[t]||[]){delete s.linked;for(const r of kr)delete s[r];Object.assign(s,i.get(s.id)||{})}}return n}function Jo(n,e){(!n||typeof n!="object")&&vt(`${e}: a furniture item must be an object`),la.includes(n.type)||vt(`${e}: unknown furniture type "${n.type}". Use one of: ${la.join(", ")}`),ha(n.pos)||vt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Fr(n,$S);t.pos=t.pos.map(wi),t.rot!=null&&(zi(t.rot)||vt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(zi(t[i])&&t[i]>.1&&t[i]<12)&&vt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(ha(t.size)&&t.size.every(i=>i>.1&&i<15))&&vt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&vt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&vt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Or(n,[e,t],i){const s=Ic(n)[0].id;return(n.rooms||[]).find(r=>(i==null||(r.level??s)===i)&&e>=r.rect[0]-.01&&e<=r.rect[0]+r.rect[2]+.01&&t>=r.rect[1]-.01&&t<=r.rect[1]+r.rect[3]+.01)}const Pc=(n,e)=>e?.level??Ic(n)[0].id,El=(n,e,t)=>Pc(n,e)===Pc(n,t);function ds(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&vt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function gd(n,e){return Array.isArray(n)&&n.length===4&&n.every(zi)&&n[2]>.3&&n[3]>.3||vt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(wi)}function YS(n,e){(!Array.isArray(e)||!e.length)&&vt('"operations" must be a non-empty list');const t=structuredClone(n);for(const l of["rooms","openings","furniture","lights","acs","scenes"])t[l]=t[l]||[];const i=t.furniture.length,s=t.openings.length,r=new Set,o=new Set,a=[],c=[],h=(l,d)=>((!Number.isInteger(l.index)||l.index<0||l.index>=i)&&vt(`${d}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),r.has(l.index)&&vt(`${d}: furniture #${l.index} is already removed in this edit`),l.index);return e.forEach((l,d)=>{const u=`Operation ${d+1} (${l?.op})`;switch((!l||typeof l!="object")&&vt(`Operation ${d+1} must be an object`),l.op){case"set_home":{l.name!=null&&(t.name=String(l.name).slice(0,60)),l.outdoorTemp!=null&&(zi(l.outdoorTemp)||vt(`${u}: outdoorTemp must be a number`),t.outdoorTemp=l.outdoorTemp),l.wallHeight!=null&&(zi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||vt(`${u}: wallHeight must be 1.8–6 m`),t.wallHeight=l.wallHeight),l.camera!=null&&(t.camera={...t.camera,...Fr(l.camera,["azimuth","elevation"])}),c.push("home settings");break}case"add_room":{(typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&vt(`${u}: "id" must be a short word like "office"`),t.rooms.some(_=>_.id===l.id)&&vt(`${u}: a room "${l.id}" already exists`),l.floor!=null&&!Cr.includes(l.floor)&&vt(`${u}: "floor" must be one of ${Cr.join(", ")}`);const f={id:l.id,name:String(l.name||l.id),rect:gd(l.rect,u),floor:l.floor||"oak"};l.level!=null&&(f.level=String(l.level)),t.rooms.push(f),c.push(`added room ${l.name||l.id}`);break}case"add_floor":case"update_floor":{const f=l.op==="add_floor";if((typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&vt(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const v of["rooms","furniture","openings"])for(const p of t[v])p.level??="ground"}let _=t.levels.find(v=>v.id===l.id);f&&_&&vt(`${u}: a floor "${l.id}" already exists`),!f&&!_&&vt(`${u}: there is no floor "${l.id}". Floors: ${t.levels.map(v=>v.id).join(", ")}`),f&&(_={id:l.id,name:String(l.name||l.id)},l.below?t.levels.unshift(_):t.levels.push(_)),l.name!=null&&(_.name=String(l.name).slice(0,40)),l.wallHeight!=null&&(zi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||vt(`${u}: wallHeight must be 1.8–6 m`),_.wallHeight=l.wallHeight),c.push(`${f?"added":"changed"} floor ${_.name}`);break}case"update_room":{const f=t.rooms[ds(t.rooms,l.id,"room")];if(l.name!=null&&(f.name=String(l.name)),l.rect!=null){const _=gd(l.rect,u),[v,p]=[_[0]-f.rect[0],_[1]-f.rect[1]];if(l.moveContents!==!1&&(v||p)){const m=y=>Or({rooms:[f]},y);for(const y of t.furniture)El(t,y,f)&&m(y.pos)&&(y.pos=[wi(y.pos[0]+v),wi(y.pos[1]+p)]);for(const y of[...t.lights,...t.acs])y.room===f.id&&(y.pos=[wi(y.pos[0]+v),wi(y.pos[1]+p)])}f.rect=_}l.floor!=null&&(Cr.includes(l.floor)||vt(`${u}: "floor" must be one of ${Cr.join(", ")}`),f.floor=l.floor),c.push(`updated room ${f.name}`);break}case"remove_room":{const f=ds(t.rooms,l.id,"room");[...t.lights,...t.acs].filter(p=>p.room===l.id).some(Ti)&&vt(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const v=t.rooms[f];t.furniture.forEach((p,m)=>{m<i&&El(t,p,v)&&Or({rooms:[v]},p.pos)&&r.add(m)}),t.lights=t.lights.filter(p=>p.room!==l.id),t.acs=t.acs.filter(p=>p.room!==l.id),t.rooms.splice(f,1),c.push(`removed room ${v.name}`);break}case"furnish_room":{const f=t.rooms[ds(t.rooms,l.room,"room")];Array.isArray(l.items)||vt(`${u}: "items" must be a list of furniture`),t.furniture.forEach((_,v)=>{v<i&&Array.isArray(_.pos)&&El(t,_,f)&&Or({rooms:[f]},_.pos)?.id===f.id&&r.add(v)}),l.items.forEach((_,v)=>a.push(Jo(f.level&&!_?.level?{..._,level:f.level}:_,`${u}, item ${v+1}`))),c.push(`refurnished ${f.name} (${l.items.length} pieces)`);break}case"add_furniture":{const f=l.items||[l.item];f.forEach((_,v)=>a.push(Jo(_,`${u}, item ${v+1}`))),c.push(`added ${f.map(_=>_.type).join(", ")}`);break}case"update_furniture":{const f=h(l,u);t.furniture[f]=Jo({...t.furniture[f],...l.set||{}},u),c.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=h(l,u);r.add(f),c.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=l.type||"door";["door","window","open"].includes(f)||vt(`${u}: "type" must be door, window or open`),(!ha(l.from)||!ha(l.to))&&vt(`${u}: "from" and "to" must be [x, z] points on a wall`),l.from[0]!==l.to[0]&&l.from[1]!==l.to[1]&&vt(`${u}: an opening must be horizontal or vertical`);const _={type:f,from:l.from.map(wi),to:l.to.map(wi)};l.level!=null&&(_.level=String(l.level)),f==="window"&&(zi(l.sill)&&(_.sill=l.sill),zi(l.head)&&(_.head=l.head)),t.openings.push(_),c.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(l.index)||l.index<0||l.index>=s)&&vt(`${u}: "index" must be 0–${s-1}`),o.add(l.index),c.push(`removed ${t.openings[l.index].type} #${l.index}`);break}case"add_light":case"add_ac":{const f=l.op==="add_light",_=f?t.lights:t.acs,v=Fr(l,f?pd:md);(typeof v.id!="string"||!v.id)&&vt(`${u}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===v.id)&&vt(`${u}: id "${v.id}" is taken`),f&&!Dl.includes(v.type)&&vt(`${u}: "type" must be one of ${Dl.join(", ")}`),!f&&!Rc.includes(v.wall)&&vt(`${u}: "wall" must be one of ${Rc.join(", ")}`),_.push(v),c.push(`added ${f?"light":"AC"} ${v.name||v.id}`);break}case"update_light":case"update_ac":{const f=l.op==="update_light",_=f?t.lights:t.acs,v=ds(_,l.id,f?"light":"AC"),p=Fr(l.set,(f?pd:md).filter(m=>m!=="id"));(kr.some(m=>l.set?.[m])||l.set?.linked!=null)&&vt(`${u}: links to real devices are made in the editor, not here`),Object.assign(_[v],p),c.push(`changed ${_[v].name||_[v].id}`);break}case"remove_light":case"remove_ac":{const f=l.op==="remove_light",_=f?t.lights:t.acs,v=ds(_,l.id,f?"light":"AC");Ti(_[v])&&vt(`${u}: "${_[v].name}" is a real device; unlink it in the editor before removing it`);const[p]=_.splice(v,1);for(const m of t.scenes)delete m[f?"lights":"acs"]?.[p.id];c.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=l.op==="add_scene",_=f?l:{...t.scenes[ds(t.scenes,l.id,"scene")],...l.set||{}};f&&t.scenes.some(p=>p.id===l.id)&&vt(`${u}: a scene "${l.id}" already exists`),(typeof _.id!="string"||!_.id)&&vt(`${u}: "id" is required`),_.icon!=null&&!Cc.includes(_.icon)&&vt(`${u}: "icon" must be one of ${Cc.join(", ")}`);const v={id:_.id,name:String(_.name||_.id),icon:_.icon||"sparkles",lights:_.lights||{},acs:_.acs||{}};for(const[p,m]of Object.entries(v.lights))p!=="*"&&!t.lights.some(y=>y.id===p)&&vt(`${u}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&vt(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(v.acs))p!=="*"&&!t.acs.some(m=>m.id===p)&&vt(`${u}: unknown AC "${p}"`);f?t.scenes.push(v):t.scenes[t.scenes.findIndex(p=>p.id===l.id)]=v,c.push(`${f?"added":"changed"} scene ${v.name}`);break}case"remove_scene":{const f=ds(t.scenes,l.id,"scene");c.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:vt(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((l,d)=>!r.has(d)).concat(a),t.openings=t.openings.filter((l,d)=>!o.has(d)),{plan:t,changes:c,warnings:Uf(t)}}function Uf(n){try{Uc(structuredClone(n))}catch(t){vt(t.message)}const e=[];n.furniture.forEach((t,i)=>{la.includes(t.type)||vt(`Furniture #${i} has unknown type "${t.type}"`),Or(n,t.pos,Pc(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Or({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function KS(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&vt('"plan" must be a floor plan object with a "rooms" list');const t=qS(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,r)=>Jo(s,`Furniture #${r}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Ti(s)&&![...t.lights||[],...t.acs||[]].some(r=>r.id===s.id));return i.length&&vt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Uf(t)}}const ZS={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Tl(){return la.map(n=>{const[e,t]=Dx({type:n});return{type:n,footprint:[wi(e),wi(t)],about:ZS[n]||n}})}const Tr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Ar={warm:2700,neutral:4e3,cool:6500},zo=(n,e,t)=>Math.min(t,Math.max(e,n)),_d=n=>`${Math.round(n*100)}%`;class Lc extends Error{}const Nn=n=>{throw new Lc(n)};function JS({store:n,config:e,raw:t,render:i,onAction:s}){const{state:r}=n,o=new Map(e.rooms.map(b=>[b.id,b.name]));function a(b){const U=b.capabilities;return U.length?[U.includes("brightness")&&"dims",U.includes("temp")&&"white temperature",U.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function c(b,U=r.lights[b.id]){if(!U.on)return"off";const N=["on"];return b.capabilities.includes("brightness")&&N.push(_d(U.brightness)),U.color&&b.capabilities.includes("color")?N.push(`colour ${U.color}`):b.capabilities.includes("temp")&&N.push(`${U.temp} K`),N.join(", ")}function h(b,U=r.acs[b.id]){const N=`room ${U.roomTemp.toFixed(1)}°C`;return U.on?`on, ${U.mode}, target ${U.target}°C, fan ${U.fan} (${N})`:`off (${N})`}const l=b=>({id:b.id,name:b.name,room:b.room,type:b.type,abilities:b.capabilities,real:Ti(b),...r.lights[b.id],brightness:Math.round(r.lights[b.id].brightness*100)}),d=b=>({id:b.id,name:b.name,room:b.room,real:Ti(b),min:b.min,max:b.max,modes:n.acFeatures(b.id).modes,fans:n.acFeatures(b.id).fans,on:r.acs[b.id].on,target:r.acs[b.id].target,mode:r.acs[b.id].mode,fan:r.acs[b.id].fan,roomTemp:r.acs[b.id].roomTemp});function u(){const b=e.lights.filter(B=>r.lights[B.id].on).length,U=e.acs.filter(B=>r.acs[B.id].on).length,N=e.scenes.find(B=>B.id===r.scene),W=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${b} on), ${e.acs.length} air conditioners (${U} running).${N?` Active scene: ${N.name}.`:""}`];for(const B of e.rooms){const ce=e.lights.filter(De=>De.room===B.id),oe=e.acs.filter(De=>De.room===B.id);if(!ce.length&&!oe.length){W.push("",`${B.name} [${B.id}] — no devices`);continue}W.push("",`${B.name} [${B.id}]`);for(const De of ce)W.push(`  • ${De.name} [${De.id}] — light (${De.type}; ${a(De)}): ${c(De)}`);for(const De of oe)W.push(`  • ${De.name} [${De.id}] — air conditioner (${De.min}–${De.max}°C): ${h(De)}`)}return e.scenes.length&&W.push("",`Scenes: ${e.scenes.map(B=>`${B.name} [${B.id}]`).join(", ")}`),W.join(`
`)}function f(){return{home:e.name,scene:r.scene,rooms:e.rooms.map(b=>({id:b.id,name:b.name,lights:e.lights.filter(U=>U.room===b.id).map(l),acs:e.acs.filter(U=>U.room===b.id).map(d)})),scenes:e.scenes.map(b=>({id:b.id,name:b.name}))}}const _=b=>String(b).toLowerCase().replace(/[\s_-]+/g," ").trim();function v(b,U,N){b==null&&Nn(`Say which ${N} to change: ids, room ids, names, or "all".`);const W=Array.isArray(b)?b:[b];W.length||Nn(`The list of ${N} is empty.`);const B=new Set;for(const ce of W){const oe=_(ce);if(oe==="all"||oe==="*"||oe==="everything"){for(const Z of U)B.add(Z);continue}const De=U.find(Z=>Z.id===ce);if(De){B.add(De);continue}const Fe=e.rooms.find(Z=>Z.id===ce||_(Z.name)===oe);if(Fe){const Z=U.filter(Ae=>Ae.room===Fe.id);Z.length||Nn(`${Fe.name} has no ${N}.`);for(const Ae of Z)B.add(Ae);continue}const qe=U.filter(Z=>_(Z.name)===oe||_(`${o.get(Z.room)} ${Z.name}`)===oe);if(qe.length===1){B.add(qe[0]);continue}const X=U.filter(Z=>_(`${o.get(Z.room)} ${Z.name} ${Z.id}`).includes(oe));if((qe.length>1||X.length>1)&&Nn(`"${ce}" matches several ${N}: ${(qe.length>1?qe:X).map(Z=>`${Z.name} [${Z.id}]`).join(", ")}. Use an id.`),X.length===1){B.add(X[0]);continue}Nn(`No ${N.replace(/s$/,"")} matches "${ce}". Known: ${U.map(Z=>`${Z.name} [${Z.id}]`).join(", ")}.`)}return[...B]}function p(b){const U=_(b);if(Tr[U])return Tr[U];const N=String(b).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(N)?N.toLowerCase():(Nn(`Colour "${b}" is not understood. Use #rrggbb or one of ${Object.keys(Tr).join(", ")}.`),null)}function m(b){const U=v(b.lights??b.targets??b.target,e.lights,"lights"),N=[],W=[];for(const B of U){const ce=B.capabilities,oe={};if(b.on!=null&&(oe.on=!!b.on),b.brightness!=null){const De=Number(b.brightness);Number.isFinite(De)||Nn('"brightness" is a percentage, 1–100.'),ce.includes("brightness")?(oe.brightness=zo(De>1||De===0?De/100:De,.05,1),oe.on??=!0):N.push(`${B.name} cannot dim.`)}b.white!=null&&b.color_temperature==null&&(b.color_temperature=Ar[_(b.white)]??Nn('"white" is warm, neutral or cool.')),b.color_temperature!=null&&(ce.includes("temp")?(oe.temp=zo(Number(b.color_temperature),2200,6500),oe.color=null,oe.on??=!0):N.push(`${B.name} has no adjustable white.`)),b.color!=null&&(ce.includes("color")?(oe.color=p(b.color),oe.on??=!0):N.push(`${B.name} cannot change colour.`)),b.toggle&&(oe.on=!r.lights[B.id].on),Object.keys(oe).length&&(n.setLight(B.id,oe),W.push(B))}return!W.length&&!N.length&&Nn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:W,notes:N}}function y(b){const U=v(b.acs??b.targets??b.target,e.acs,"air conditioners"),N=[],W=[];for(const B of U){const ce=n.acFeatures(B.id),oe={};if(b.temperature!=null){const De=Math.round(Number(b.temperature));Number.isFinite(De)||Nn('"temperature" is in °C.'),(De<B.min||De>B.max)&&N.push(`${B.name} goes from ${B.min} to ${B.max}°C; set to ${zo(De,B.min,B.max)}.`),oe.target=zo(De,B.min,B.max)}b.mode!=null&&(ce.modes.includes(b.mode)||Nn(`${B.name} modes: ${ce.modes.join(", ")}.`),oe.mode=b.mode),b.fan!=null&&(ce.fans.includes(b.fan)||Nn(`${B.name} fan speeds: ${ce.fans.join(", ")}.`),oe.fan=b.fan),b.on!=null?oe.on=!!b.on:Object.keys(oe).length&&(oe.on=!0),Object.keys(oe).length&&(n.setAC(B.id,oe),W.push(B))}return W.length||Nn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:W,notes:N}}function L(b){const U=_(b.scene??""),N=e.scenes.find(W=>W.id===b.scene||_(W.name)===U);return N||Nn(`No scene "${b.scene}". Scenes: ${e.scenes.map(W=>`${W.name} [${W.id}]`).join(", ")||"none"}.`),n.applyScene(N.id),N}function w(b,U,N){return[...b.map(B=>N==="light"?`${o.get(B.room)} · ${B.name}: ${c(B)}`:`${o.get(B.room)} · ${B.name}: ${h(B)}`),...U].join(`
`)}function T(b,U){const N=b.map(ce=>ce.name),W=N.length>3?`${N.length} ${U==="light"?"lights":"ACs"}`:N.join(", ");if(U==="light"){const ce=b.filter(qe=>r.lights[qe.id].on).length,oe=ce===b.length?"On":ce===0?"Off":"Set",De=r.lights[b[0].id],Fe=b.length===1&&De.on&&b[0].capabilities.includes("brightness")?` · ${_d(De.brightness)}`:"";return`${oe}: ${W}${Fe}`}const B=r.acs[b[0].id];return B.on?`${W} → ${B.target}° ${B.mode}`:`Off: ${W}`}const C={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},I={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Tl().map(b=>b.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},M=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:C,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Ar)},color:{type:"string",description:`#rrggbb or ${Object.keys(Tr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(b){const{changed:U,notes:N}=m(b);return{text:w(U,N,"light")||N.join(`
`),summary:U.length?T(U,"light"):N[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...C,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Pd},fan:{type:"string",enum:Ld}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(b){const{changed:U,notes:N}=y(b);return{text:w(U,N,"ac"),summary:T(U,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(b){const U=L(b),N=e.lights.filter(W=>r.lights[W.id].on);return{text:`Scene "${U.name}" is on. Lights on now: ${N.map(W=>`${W.name} (${c(W)})`).join(", ")||"none"}.`,summary:`Scene · ${U.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const b=XS(t),U=(b.furniture||[]).map((N,W)=>({index:W,...N}));return{text:`${vd}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Tl().map(N=>`  ${N.type} — [${N.footprint.join(", ")}] — ${N.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...b,furniture:U},null,1)}`,data:{plan:{...b,furniture:U},catalogue:Tl()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Cr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:I},item:I,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Dl.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Rc},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Cc},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(b){const{plan:U,changes:N,warnings:W}=YS(t,b.operations);return{text:`Saved: ${N.join("; ")}. The 3D model on the user's screen is updating now.`+(W.length?`
Check: ${W.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:b.note||jS(N.join(", ")),savePlan:U}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(b){const U=typeof b.plan=="string"?JSON.parse(b.plan):b.plan;for(const B of U?.furniture||[])delete B.index;const{plan:N,warnings:W}=KS(t,U);return{text:"Saved. The 3D model on the user's screen is updating now."+(W.length?`
Check: ${W.join("; ")}.`:""),summary:b.note||"Replaced the floor plan",savePlan:N}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(b){b.room&&!e.rooms.some(B=>B.id===b.room)&&Nn(`No room "${b.room}".`);const U=await i?.(b.room||null);U||Nn("The 3D view cannot draw right now.");const[N,W]=U.split(",");return{image:{data:W,mimeType:N.slice(5).split(";")[0]},text:`The 3D model${b.room?` of ${o.get(b.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],g=(b,U)=>b.group==="read"||b.group==="control"&&U?.control!==!1||b.group==="edit"&&U?.edit!==!1;function x(b){return M.filter(U=>g(U,b)).map(({name:U,title:N,description:W,inputSchema:B,annotations:ce})=>({name:U,title:N,description:W,inputSchema:B,annotations:ce}))}async function A(b,U,N,W){const B=M.find(ce=>ce.name===b);if(!B)return D(`Unknown tool "${b}". Tools: ${x(N).map(ce=>ce.name).join(", ")}.`,`Unknown tool ${b}`);if(!g(B,N))return D(`The owner of this home has not allowed ${B.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${B.title}`);try{const ce=await B.run(U||{});B.group==="control"&&s?.({client:W,summary:ce.summary});const oe=[];ce.image&&oe.push({type:"image",...ce.image}),oe.push({type:"text",text:ce.text});const De={content:oe,isError:!1,summary:ce.summary,quiet:ce.quiet||!1};return ce.data&&(De.structuredContent=ce.data),ce.savePlan&&(De.savePlan=ce.savePlan),ce.undo&&(De.undo=!0),De}catch(ce){return!(ce instanceof Lc)&&!(ce instanceof If)&&!(ce instanceof SyntaxError)&&console.error(ce),D(ce.message,`${B.title} failed: ${ce.message.length>80?`${ce.message.slice(0,78)}…`:ce.message}`)}}function D(b,U){return{content:[{type:"text",text:`Error: ${b}`}],isError:!0,summary:U}}function k(b,U,N,W){const[B,ce,oe,De]=b,Fe=(X,Z)=>({text:`${X}

${F(U)}`,summary:Z,ok:!0}),qe=(X,Z=400)=>({text:`Not done: ${X}

The guide with every link: ${U}`,status:Z,ok:!1,summary:`Link refused: ${X}`});try{if(B==="state"||!B)return{text:`${u()}

${F(U)}`,summary:"Looked at the home",ok:!0};if(N?.control===!1)return qe("the owner has not allowed controlling devices through this link.",403);let X;if(B==="light"){const Z={lights:[ce]};if(oe==="on"||oe==="off")Z.on=oe==="on";else if(oe==="toggle")Z.toggle=!0;else if(oe==="brightness")Z.brightness=Number(De);else if(Ar[oe])Z.color_temperature=Ar[oe];else if(oe==="kelvin")Z.color_temperature=Number(De);else if(oe==="color")Z.color=De;else return qe(`unknown light action "${oe}".`);return X=m(Z),s?.({client:W,summary:T(X.changed,"light")}),Fe(`Done.
${w(X.changed,X.notes,"light")}`,T(X.changed,"light"))}if(B==="ac"){const Z={acs:[ce]};if(oe==="on"||oe==="off")Z.on=oe==="on";else if(oe==="temp")Z.temperature=Number(De);else if(oe==="mode")Z.mode=De;else if(oe==="fan")Z.fan=De;else return qe(`unknown AC action "${oe}".`);return X=y(Z),s?.({client:W,summary:T(X.changed,"ac")}),Fe(`Done.
${w(X.changed,X.notes,"ac")}`,T(X.changed,"ac"))}if(B==="scene"){const Z=L({scene:ce});return s?.({client:W,summary:`Scene · ${Z.name}`}),Fe(`Done. Scene "${Z.name}" is on.`,`Scene · ${Z.name}`)}if(B==="room"||B==="all"){const Z=B==="room"?ce:"all",[Ae,Ze]=B==="room"?[oe,De]:[ce,oe];if(B==="all"&&Ae==="off"){n.setAllLights(!1);for(const Ue of e.acs)n.setAC(Ue.id,{on:!1});return s?.({client:W,summary:"Everything off"}),Fe("Done. Every light and air conditioner is off.","Everything off")}if(Ae==="lights"&&(Ze==="on"||Ze==="off")){X=m({lights:[Z],on:Ze==="on"});const Ue=`${Ze==="on"?"On":"Off"}: ${Z==="all"?"all lights":`${o.get(Z)||Z} lights`}`;return s?.({client:W,summary:Ue}),Fe(`Done.
${w(X.changed,X.notes,"light")}`,Ue)}if(Ae==="acs"&&(Ze==="on"||Ze==="off")){X=y({acs:[Z],on:Ze==="on"});const Ue=`${Ze==="on"?"On":"Off"}: ${Z==="all"?"all ACs":`${o.get(Z)||Z} ACs`}`;return s?.({client:W,summary:Ue}),Fe(`Done.
${w(X.changed,X.notes,"ac")}`,Ue)}}return qe(`"${b.join("/")}" is not an action link.`,404)}catch(X){return X instanceof Lc||console.error(X),qe(X.message)}}const F=b=>`The home now:
${u()}

All actions: ${b}`;function P(b){const U=[b?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",b?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${U.length?` and ${U.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(b?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function z(b,U){const N=U?.control!==!1,W=U?.edit!==!1,B=[];if(B.push(`# House Control — ${e.name}`,""),B.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),B.push("## Rules",""),B.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),B.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),B.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),B.push("- Air conditioners may be infrared: the state below is what was last sent to them."),N||B.push("- The owner made this link read-only for devices: you can look, but not switch anything."),B.push(""),B.push("## How to act",""),B.push("Use the first of these that you can:",""),B.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${b}/mcp\` (Streamable HTTP, no sign-in). Tools: ${x(U).map(ce=>ce.name).join(", ")}.`),B.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${b}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${b}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${b}/api/tools\`; OpenAPI: \`${b}/openapi.json\`.`),B.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${b}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),B.push(""),B.push("## The home right now","","```",u(),"```",""),B.push(`Fresh state at any time: ${b}/do/state`,""),N){B.push("## Action links",""),B.push("### Everything"),B.push(`- All lights on: ${b}/do/all/lights/on`),B.push(`- All lights off: ${b}/do/all/lights/off`),e.acs.length&&B.push(`- Every air conditioner off: ${b}/do/all/acs/off`),B.push(`- Everything off (lights and air conditioners): ${b}/do/all/off`);for(const ce of e.scenes)B.push(`- Scene "${ce.name}": ${b}/do/scene/${encodeURIComponent(ce.id)}`);for(const ce of e.rooms){const oe=e.lights.filter(Fe=>Fe.room===ce.id),De=e.acs.filter(Fe=>Fe.room===ce.id);if(!(!oe.length&&!De.length)){B.push("",`### ${ce.name}`),oe.length>1&&B.push(`- All ${ce.name} lights: on ${b}/do/room/${ce.id}/lights/on · off ${b}/do/room/${ce.id}/lights/off`);for(const Fe of oe){const qe=`${b}/do/light/${encodeURIComponent(Fe.id)}`,X=[`on ${qe}/on`,`off ${qe}/off`];if(Fe.capabilities.includes("brightness"))for(const Z of[10,30,50,75,100])X.push(`${Z}% ${qe}/brightness/${Z}`);if(Fe.capabilities.includes("temp"))for(const Z of Object.keys(Ar))X.push(`${Z} white ${qe}/${Z}`);if(Fe.capabilities.includes("color"))for(const Z of Object.keys(Tr))X.push(`${Z} ${qe}/color/${Z}`);B.push(`- ${Fe.name} [${c(Fe)}]: ${X.join(" · ")}`)}for(const Fe of De){const qe=`${b}/do/ac/${encodeURIComponent(Fe.id)}`,X=n.acFeatures(Fe.id),Z=[];for(let Ae=Math.max(Fe.min,17);Ae<=Math.min(Fe.max,28);Ae++)Z.push(`${Ae}° ${qe}/temp/${Ae}`);B.push(`- ${Fe.name} [${h(Fe)}]: on ${qe}/on · off ${qe}/off`),B.push(`  - temperature (switches it on): ${Z.join(" · ")}`),B.push(`  - mode: ${X.modes.map(Ae=>`${Ae} ${qe}/mode/${Ae}`).join(" · ")}`),B.push(`  - fan: ${X.fans.map(Ae=>`${Ae} ${qe}/fan/${Ae}`).join(" · ")}`)}}}B.push("")}if(W){B.push("## Changing the home itself (the 3D model)",""),B.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),B.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${b}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),B.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),B.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),B.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const ce=e.rooms[0]?.id||"living";B.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${ce}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),B.push(vd,"")}return B.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),B.join(`
`)}return{async handle(b){const{op:U,permissions:N,base:W,client:B}=b;switch(U){case"tools":return{tools:x(N)};case"call":return A(b.tool,b.arguments,N,B);case"guide":return{text:z(W,N)};case"instructions":return{text:P(N)};case"link":return k(b.path||[],W,N,B);default:return{error:`Unknown request ${U}`}}}}}const jS=n=>n.charAt(0).toUpperCase()+n.slice(1),vd=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,QS=720,xd=360,Md=480,eb=600;function tb(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Md,Math.max(xd,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=QS&&n>e*.8){const s=Math.min(Md,Math.max(xd,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=eb&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const nb=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function ib(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const r=e.lights.filter(a=>a.room===s).map(a=>a.id),o=t.on??!r.some(a=>n.state.lights[a].on);for(const a of r)n.setLight(a,{on:o});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(r=>r.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const sb=900;let Al=0,yd=0;function rb(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Sd(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function bd(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const Cl=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function ob(){const n=rb();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(Sd(n)){bd(n,e),Al=i+sb,Cl(t);return}if(i<Al){Cl(t);return}e!=="pointermove"&&i-yd>1e3&&(yd=i,bd(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<Al||Sd(n))&&Cl(t)},{capture:!0,passive:!1})}}Ec();const wd=[62,50],js=document.getElementById("app");ti&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));ti&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}function ab(){const n=document.body.appendChild(O("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function lb(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function cb(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Br(n,e){console.error(e),js.replaceChildren(O("div.fatal",O("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",O("code",String(e?.message||e)))),String(e?.message||e)}async function hb(){let n,e;try{e=await Cd(),n=Uc(structuredClone(e))}catch(g){Br("Could not open this home",g);return}const t=Tp(n);Qf(n);const i=[...n.lights,...n.acs].some(Ti);if(!t.restored&&!i){const g=n.scenes.find(x=>x.id==="cozy")||n.scenes[1]||n.scenes[0];g&&t.applyScene(g.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const r=WS(js,n,t,{onFocus:g=>s?.focus(g),onMenu:(g,x)=>{if(x!=="escape"){if(x!=="agent")if(x==="scan")lb("scan",r.room!=="all"?r.room:null);else if(x==="kiosk"){const{on:A,ok:D}=OS();r.setKioskIcon(A),r.toast(D?A?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else x==="layout"?r.openSheet({kind:"display"}):cb()}}});try{let g=function(A){if(A.kind==="ac"||A.kind==="group"){r.openSheet({kind:A.kind,id:A.id});return}const D=t.lightCfg.get(A.id);if(D.dumb||D.plate&&!Ti(D)){x(A);return}r.openSheet({kind:"light",id:A.id})},x=function(A){if(A)if(A.kind==="light"){const D=t.lightCfg.get(A.id);if(D.dumb){const k=D.poweredBy&&t.lightCfg.get(D.poweredBy);k&&s.highlight(k.id),r.toast(k?`${D.name} is powered by ${k.name}${Ti(k)?"":" (a plain switch)"}`:`${D.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(D.plate&&!Ti(D)){s.highlight(D.id,2);const k=n.lights.filter(F=>F.poweredBy===D.id).map(F=>F.name);r.toast(`${D.name} is a plain switch${k.length?` for ${k.join(", ")}`:""}`);for(const F of n.lights)F.poweredBy===D.id&&s.highlight(F.id,2);return}r.confirmPower(D,!t.state.lights[A.id].on,()=>{t.toggleLight(A.id);for(const k of n.lights)k.poweredBy===A.id&&s.highlight(k.id,2)})}else A.kind==="ac"?r.openSheet(A):A.kind==="room"&&r.selectRoom(A.id)};s=Cf(r.canvas,n,t,{level:ub(n),onLevel(A){r.levelShown(A);try{localStorage.setItem(Nf(n),A)}catch{}},onHover:r.showTooltip,onView:r.viewMoved,onPick:A=>x(A),onAmbiguous:(A,D,k)=>r.choose(A,D,F=>k==="hold"?g(F):x(F),{onHover:F=>{F?.kind==="light"&&s.highlight(F.id,1.2)}}),onHold:A=>g(A)})}catch(g){Br("3D view failed to start",g);return}r.attach(s),BS(),cp(n,(g,x)=>s.setPresence(g,x));let o=new Map;kx(n,{sources(g){r.setTimerSources(g);const x=new Map;for(const[A,D]of g)x.set(D.entity,[...x.get(D.entity)||[],A]);o=new Map;for(const A of x.values()){const D=A.filter(k=>!n.lights.find(F=>F.id===k)?.plate);for(const k of D.length?D:A)o.set(k,!0)}},tick(g){r.setTimers(g),s.setTimers(new Map([...g].filter(([x])=>o.has(x))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[g,x]=a.split(",").map(Number);s.setSun({azimuth:g,elevation:x})}else lp(g=>s.setSun(g));const c=op(n).map((g,x)=>({...g,color:ca[x%ca.length]}));c.length&&(s.setGroups(c),r.setGroups(c,{toggle:(g,x)=>ap(g.id,x).catch(A=>r.toast(`${g.name}: ${A.message||A}`)),show:(g,x)=>s.showGroup(g.id,x)}));const h=document.documentElement,[l,d,u,f]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let _=window.__HOUSE_BOOT__?.fold||(f?{x:l,y:d,width:u,height:f}:null),v=null,p=innerWidth>=600;function m(){if(!ti)return;const g=tb(innerWidth,innerHeight,_,Ef()),x=innerWidth>=600;if(v&&x&&!p&&s.intro(),p=x,nb(v,g))return;const A=v&&v.kind!==g.kind;v=g,h.classList.toggle("split",g.kind==="split"),h.classList.toggle("table",g.kind==="table");for(const[D,k]of[["--split-start",g.start],["--split-end",g.end]])k==null?h.style.removeProperty(D):h.style.setProperty(D,`${Math.round(k)}px`);A&&(r.relayout(),L())}si.setFold=g=>{_=g||null,m()},window.addEventListener("house3d:layout",m),window.addEventListener("resize",m),m();const y=n.levels.length>1?44:0;function L(){ti?s.setInsets(50+ab(),(v?.kind==="stack"?36:0)+y):s.setInsets(wd[0],wd[1]+y)}L(),new ResizeObserver(()=>ti?L():s.resize()).observe(r.canvas);const w=()=>{s.setRunning(!0),s.intro()},T=()=>{s.setRunning(!1)};if(si.shown=w,si.hidden=()=>{T(),r.closeSheet(),r.room!=="all"&&r.selectRoom("all")},si.setNotch=g=>r.setNotch(g),ti){let g=null;window.addEventListener("pointerdown",x=>{const A=v?.kind==="split"?v.end:0;g=x.clientX>=A&&x.clientX-A<28?{x:x.clientX,y:x.clientY}:null},!0),window.addEventListener("pointerup",x=>{const A=g&&x.clientX-g.x>56&&Math.abs(x.clientY-g.y)<80;g=null,A&&r.closeSheet()},!0),window.addEventListener("pointercancel",()=>{g=null},!0)}si.applyRemote=g=>t.applyRemote(g),t.onSettled=tp,np(g=>t.applyRemote(g)),si.adopt=g=>t.adopt(g),si.share=()=>t.share(),si.widget=g=>{t.source="Widget";try{for(const x of[].concat(g))ib(t,n,x)}finally{t.source=null}},si.openDevice=g=>{t.acCfg.has(g)?r.openSheet({kind:"ac",id:g}):t.lightCfg.has(g)?r.openSheet({kind:"light",id:g}):n.rooms.some(x=>x.id===g)&&(r.closeSheet(),r.selectRoom(g))};const C=JS({store:t,config:n,raw:e,render:g=>db(n,t,g),onAction:({client:g,summary:x})=>{x&&r.toast(x,g||"AI")}});si.agent=async g=>{t.source=g.client||"AI";try{return JSON.stringify(await C.handle(g))}finally{t.source=null}},si.agentLive=g=>r.setAgentLive(!!g),r.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,si.openAtLogin=g=>{},t.onDeviceError=(g,x)=>{const A=t.lightCfg.get(g)?.name||t.acCfg.get(g)?.name||g;r.toast(`${A}: ${x}`)};const I=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?T():I());for(const g of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(g,I,{passive:!0});const M=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(M)?r.openSheet({kind:"ac",id:M}):t.lightCfg.has(M)&&r.openSheet({kind:"light",id:M}),w(),t.summary(),window.__house={store:t,world:s,panel:r,config:n}}const Nf=n=>`house.level:${n.name}`;function ub(n){try{return localStorage.getItem(Nf(n))}catch{return null}}async function db(n,e,t){const i=O("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=O("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let r;try{return r=Cf(i,n,e,{onHover(){},onPick(){}}),r.setInsets(0,0),t&&r.focus({kind:"room",id:t}),r.settle(8),i.toDataURL("image/jpeg",.86)}finally{r?.dispose(),s.remove()}}ob();const Ho=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Ho==="editor"?(document.documentElement.classList.add("mode-editor"),jr(()=>import("./editor-B1DR1Jfj.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(js)).catch(n=>Br("Editor failed to start",n))):Ho==="scan"?(document.documentElement.classList.add("mode-scan"),jr(()=>import("./scan-SsHVoRxs.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(js)).catch(n=>Br("Scan page failed to start",n))):Ho==="agent"?jr(()=>import("./console-C37F59UT.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(js)).catch(n=>Br("AI Access failed to start",n)):Ho==="island"?(document.documentElement.classList.add("mode-island"),jr(()=>import("./island-liefo8Y1.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(js)).catch(n=>console.error(n))):hb();export{Tp as A,Zo as B,Je as C,la as F,pb as L,Gn as M,_s as Q,yh as R,mb as S,dp as W,Sp as a,_b as b,Rd as c,Cd as d,Ic as e,ti as f,On as g,O as h,lt as i,Ti as j,Cf as k,Mp as l,Dx as m,Uc as n,pp as o,Vn as p,si as q,mp as r,xp as s,vb as t,xb as u,xM as v,MM as w,Cr as x,Dl as y,gb as z};

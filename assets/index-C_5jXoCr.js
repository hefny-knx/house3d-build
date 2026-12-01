const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-BmPZEA4b.js","./editor-j_BiE2LQ.css","./scan-BqUYomj8.js","./scan-DrPONqNR.css","./console-CdsLz3Ki.js","./console-keppEKOa.css","./island-CWQxeh8y.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Gf="modulepreload",Vf=function(n,e){return new URL(n,e).href},xu={},eo=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");s=o(t.map(l=>{if(l=Vf(l,i),l in xu)return;xu[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===l&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${h}`))return;const _=document.createElement("link");if(_.rel=d?"stylesheet":Gf,d||(_.as="script"),_.crossOrigin="",_.href=l,u&&_.setAttribute("nonce",u),document.head.appendChild(_),d)return new Promise((v,m)=>{_.addEventListener("load",v),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Uc="homeassistant";function zn(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Pl=(n,e,t)=>Math.min(t,Math.max(e,n)),Wf=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(Pl(i,0,255)).toString(16).padStart(2,"0")).join(""),$f=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},pa=n=>!n||n.state==="unavailable"||n.state==="unknown";function Ed(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(r=>n.includes(r));s&&(e[t]=s)}return e}const Xf=["auto","low","medium","high","turbo"],qf={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Td(n=[]){const e={};for(const[t,i]of Object.entries(qf)){const s=n.find(r=>i.includes(String(r).toLowerCase()));s&&(e[t]=s)}return e}function Yf(n){if(pa(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=Pl(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=Pl(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Wf(...e.rgb_color)),t}function Kf(n){if(pa(n))return null;const e=n.attributes||{},t=Ed(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,l])=>l===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const r=Td(e.fan_modes),o=Object.entries(r).find(([,l])=>l===e.fan_mode)?.[0];o&&(i.fan=o);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const c=e.preset_modes||[];c.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),c.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(l=>t[l]),fans:Xf.filter(l=>r[l]),swing:a.includes("off")&&a.length>1,sleep:c.includes("sleep"),eco:c.includes("eco")};return{ac:i,features:u}}function Zf(n){if(pa(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const Mu="script.light_soft_fade",Jf=.6;function jf([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,r=i-s,[o,a,c]=[n/255,e/255,t/255];let u=0;return r>0&&(u=i===o?(60*(a-c)/r+360)%360:i===a?60*(c-o)/r+120:60*(o-a)/r+240),[Math.round(u*10)/10,Math.round((i>0?r/i:0)*1e3)/10]}function Qf(n,e,t,i){const s=e?.attributes||{},r={};if(t)r.hs=jf(t);else if(Number.isFinite(n.temp))r.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)r.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))r.hs=s.hs_color;else return null;const o=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return r.brightness=Math.max(1,Math.min(255,Math.round(o*255))),r}function ep(n,e,t,i,s=null){const r=n.split(".")[0],o={entity_id:n},a=(h,f={},_=r)=>[_,h,{...o,...f}];if(r==="switch"||r==="fan"||r==="input_boolean"||r==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(r==="light"){if(e.on===!1)return[a("turn_off")];const h={};Number.isFinite(e.brightness)&&(h.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(h.color_temp_kelvin=Math.round(e.temp));const f=$f(e.color);if(f&&(h.rgb_color=f),!Object.keys(h).length&&e.on!==!0)return[];const _=Object.keys(h).length&&s?.[Mu]?Qf(e,i,f,t):null;return _?[["script","turn_on",{entity_id:Mu,variables:{lights:n,to:_,seconds:Jf}}]]:[a("turn_on",h)]}if(r!=="climate")return[];const c=i?.attributes||{},u=Ed(c.hvac_modes),l=Td(c.fan_modes),d=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const h=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",_=e.mode||(h?f:t?.mode)||f,v=u[_]||Object.values(u)[0];v&&d.push(a("set_hvac_mode",{hvac_mode:v}))}Number.isFinite(e.target)&&d.push(a("set_temperature",{temperature:e.target})),e.fan&&l[e.fan]&&d.push(a("set_fan_mode",{fan_mode:l[e.fan]})),e.swing&&d.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const h of["sleep","eco"])typeof e[h]=="boolean"&&d.push(a("set_preset_mode",{preset_mode:e[h]?h:"none"}));return d}const Ir=new Map;function tp(n){Ir.clear();const e=t=>t?.service===Uc&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Ir.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Ir.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function np({id:n,patch:e,state:t}){const i=Ir.get(n),s=zn();if(!i?.entity||!s)return;const r=ep(i.entity,e,t,s.states[i.entity],s.states);for(const[o,a,c]of r){const{entity_id:u,...l}=c;await s.callService(o,a,l,{entity_id:u})}}const Ad=new Set,ip=n=>{Ad.add(n)};function sp(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const o=zn();if(!o)return;const a={lights:{},acs:{},features:{}};let c=!1;for(const[u,l]of Ir){const d=l.entity?o.states[l.entity]:null,h=l.sensor?o.states[l.sensor]:null,f=t.get(u);if(Ad.delete(u)||i||!f||f.s!==d||f.t!==h)if(t.set(u,{s:d,t:h}),l.kind==="light"){const m=Yf(d);m&&(a.lights[u]=m,c=!0)}else{const m=d?Kf(d):null,g=m?{...m.ac}:{},b=Zf(h);b!=null&&(g.roomTemp=b),Object.keys(g).length&&(a.acs[u]=g,c=!0),m&&(a.features[u]=m.features)}}i=!1,c&&n(a)};s();const r=setInterval(s,e);return()=>clearInterval(r)}function rp(){const n=zn();if(!n)return[];const e=i=>{const s=n.entities?.[i],r=s?.area_id||n.devices?.[s?.device_id]?.area_id;return r?n.areas?.[r]?.name||r:null},t=[];for(const[i,s]of Object.entries(n.states)){const r=n.entities?.[i];if(r?.hidden||r?.entity_category)continue;const o=i.split(".")[0],a=s.attributes||{},c={service:Uc,id:i,name:a.friendly_name||i,room:e(i),online:!pa(s)};if(o==="light"){const u=a.supported_color_modes||[],l=[];u.some(d=>d!=="onoff")&&l.push("brightness"),u.includes("color_temp")&&l.push("temp"),u.some(d=>["hs","xy","rgb","rgbw","rgbww"].includes(d))&&l.push("color"),t.push({...c,kind:"light",capabilities:l,detail:`light · ${u.join(", ")||"on/off"}`})}else["switch","fan","input_boolean"].includes(o)?t.push({...c,kind:"light",capabilities:[],detail:`${o} · ${a.device_class||"on/off"}`}):o==="media_player"?t.push({...c,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):o==="climate"?t.push({...c,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):o==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...c,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Ll="house3d-data";async function op(){const n=zn();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Ll}))?.house3d_plan||null}catch{return null}}async function ap(n){const e=zn();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:Ll}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:Ll,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function lp(n){const e=zn();if(!e)return[];const t=new Map;for(const r of n.lights)r.link?.service===Uc&&r.link.id&&t.set(r.link.id,[...t.get(r.link.id)||[],r.id]);const i=(r,o=new Set)=>{if(o.has(r))return[];o.add(r);const a=e.states[r]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(c=>i(c,o)):[r]},s=[];for(const[r,o]of Object.entries(e.states)){if(!Array.isArray(o.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(r.split(".")[0]))continue;const a=[...new Set(i(r).flatMap(c=>t.get(c)||[]))];a.length>=2&&s.push({id:r,name:o.attributes.friendly_name||r,members:a})}return s.sort((r,o)=>r.members.length-o.members.length||r.name.localeCompare(o.name))}async function cp(n,e){const t=zn();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function up(n,{interval:e=5e3}={}){let t=null;const i=()=>{const r=zn()?.states?.["sun.sun"];!r||r===t||(t=r,n({azimuth:Number(r.attributes.azimuth),elevation:Number(r.attributes.elevation),state:r.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const ln=n=>zn()?.states?.[n]||null;function yu(n){const e=zn();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function to(n,e,t={}){const i=zn();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function Ki(n,e,t={},i=null){const s=zn();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function hp(n,e,{interval:t=500}={}){const i=n.lights.filter(c=>c.type==="presence"&&(c.presence||c.inBed));if(!i.length)return()=>{};const s=new Map,r=c=>c?.state==="on",o=()=>{const c=zn()?.states;if(c)for(const u of i){const l=c[u.distance];let d=l?Number(l.state):NaN;const h=l?.attributes?.unit_of_measurement;h==="cm"?d/=100:h==="mm"?d/=1e3:h==="ft"&&(d*=.3048);const f={present:r(c[u.presence]),moving:r(c[u.moving]),distance:Number.isFinite(d)?Math.round(d*20)/20:null,inBed:r(c[u.inBed])},_=JSON.stringify(f);s.get(u.id)!==_&&(s.set(u.id,_),e(u.id,f))}};o();const a=setInterval(o,t);return()=>clearInterval(a)}const Dl=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],dp=["switch","outlet"],fp=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden"],sb=["strip","track","linear","cove","mirror"],pp=["sconce","mirror"],mp=n=>fp.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),gp=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Su=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],_p={switch:1.2,outlet:.3},no={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},vp={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},xp={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},bu={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Mp([n,e],t=[],i=null){let s=null;for(const r of t){if(!(r.type in no)||!Array.isArray(r.pos)||i&&r.level&&r.level!==i)continue;const o=(r.width??xp[r.type])+.04,a=vp[r.type]+.04,c=(r.rot||0)*Math.PI/180,u=n-r.pos[0],l=e-r.pos[1],d=u*Math.cos(c)-l*Math.sin(c),h=u*Math.sin(c)+l*Math.cos(c);if(Math.abs(d)>o/2||Math.abs(h)>a/2)continue;const f=typeof no[r.type]=="function"?no[r.type](r):no[r.type];(!s||f>s.top)&&(s={type:r.type,top:f})}return s}function wu([n,e],t,i=[]){const s=(c,u)=>t.some(l=>c>l.x&&c<l.x+l.w&&u>l.z&&u<l.z+l.d),r=(c,u)=>i.some(l=>(l.type==="open"||l.type==="door")&&c>=Math.min(l.from[0],l.to[0])-.01&&c<=Math.max(l.from[0],l.to[0])+.01&&u>=Math.min(l.from[1],l.to[1])-.01&&u<=Math.max(l.from[1],l.to[1])+.01);let o=null;const a=.05;for(const c of t){const u=[[c.x,c.x+c.w,c.z,"x",[0,-1],0],[c.x,c.x+c.w,c.z+c.d,"x",[0,1],180],[c.z,c.z+c.d,c.x,"z",[-1,0],90],[c.z,c.z+c.d,c.x+c.w,"z",[1,0],-90]];for(const[l,d,h,f,[_,v],m]of u)for(let g=l+.1;g<=d-.1+1e-6;g+=a){const[b,L]=f==="x"?[g,h]:[h,g];if(s(b+_*.06,L+v*.06)||r(b,L))continue;const w=Math.hypot(n-b,e-L);(!o||w<o.d)&&(o={d:w,pos:[Math.round(b*1e3)/1e3,Math.round(L*1e3)/1e3],rot:m})}}return o}const Eu=["north","south","east","west"];class Il extends Error{}const Ul=Dl,Hr=["tuya","link","sensor"];function yp(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Ri=n=>!!yp(n),rb={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Pr=["oak","walnut","tile","stone"],ea=.3;function Nc(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function Cd(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await op();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new Il(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new Il(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function ob(){return Fc(await Cd())}function fn(n,e){if(!n)throw new Il(e)}const io=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Fc(n){fn(n&&typeof n=="object","Plan must be a JSON object"),fn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(p,x)=>{fn(typeof p=="string"&&p,`${x} is missing an "id"`),fn(!e.has(p),`Duplicate id "${p}"`),e.add(p)},i=n.wallHeight??2.6,s=new Set;let r=0;const o=Nc(n).map(p=>{fn(!s.has(p.id),`Duplicate floor id "${p.id}"`),s.add(p.id);const x=Number.isFinite(p.wallHeight)&&p.wallHeight>0?p.wallHeight:i,A={id:p.id,name:p.name||p.id,wallHeight:x,elevation:r};return r+=x+ea,A}),a=o[0].id,c=(p,x)=>p.level==null?a:(fn(s.has(p.level),`${x} is on unknown floor "${p.level}"`),p.level),u=[],l=n.rooms.map(p=>{t(p.id,"A room"),fn(Array.isArray(p.rect)&&p.rect.length===4&&p.rect.every(Number.isFinite),`Room "${p.id}" needs "rect": [x, z, width, depth]`);const[x,A,P,G]=p.rect;return fn(P>0&&G>0,`Room "${p.id}" has an empty rect`),{id:p.id,partOf:p.partOf||null,name:p.name||p.id,x,z:A,w:P,d:G,floor:p.floor||"oak",level:c(p,`Room "${p.id}"`),hidden:p.hidden===!0,active:p.active!==!1,showHuman:p.showHuman!==!1}}),d=new Map(l.filter(p=>!p.partOf).map(p=>[p.id,p]));for(const p of l){const x=p.partOf?d.get(p.partOf):p;fn(x,`Room "${p.id}" is part of unknown room "${p.partOf}"`),u.push({id:x.id,part:p.id,name:x.name,x:p.x,z:p.z,w:p.w,d:p.d,floor:p.partOf?x.floor:p.floor,level:x.level,active:x.active})}const h=[...d.values()].map(p=>{const x=u.filter(D=>D.id===p.id),A=Math.min(...x.map(D=>D.x)),P=Math.min(...x.map(D=>D.z)),G=Math.max(...x.map(D=>D.x+D.w)),H=Math.max(...x.map(D=>D.z+D.d));return{id:p.id,name:p.name,x:A,z:P,w:G-A,d:H-P,floor:p.floor,level:p.level,hidden:p.hidden,active:p.active,showHuman:p.showHuman}}),f=new Set(h.map(p=>p.id)),_=new Map(l.map(p=>[p.id,p.partOf||p.id])),v=new Map(h.map(p=>[p.id,p.level])),m=(n.openings||[]).map((p,x)=>(fn(io(p.from)&&io(p.to),`Opening #${x+1} needs "from" and "to" points`),fn(p.from[0]===p.to[0]||p.from[1]===p.to[1],`Opening #${x+1} must be axis-aligned`),{type:p.type||"door",from:p.from,to:p.to,sill:p.sill??.85,head:p.head??2.1,level:c(p,`Opening #${x+1}`)})),g=(n.lights||[]).map(p=>{const x={...p,room:_.get(p.room)??p.room};return t(x.id,"A light"),fn(f.has(x.room),`Light "${x.id}" refers to unknown room "${x.room}"`),fn(Dl.includes(x.type),`Light "${x.id}" has unknown type "${x.type}" (use ${Dl.join(", ")})`),fn(io(x.pos),`Light "${x.id}" needs "pos": [x, z]`),{...x,name:x.name||x.id,rot:x.rot||0,capabilities:x.capabilities||[],level:v.get(x.room),...L(x)}}),b=new Set(g.map(p=>p.id));for(const p of g)fn(!p.poweredBy||b.has(p.poweredBy),`"${p.id}" is powered by unknown "${p.poweredBy}"`),fn(p.poweredBy!==p.id,`"${p.id}" cannot power itself`);function L(p){const x=dp.includes(p.type),A=!!(p.link?.id||p.tuya?.deviceId),P={plate:x,dumb:!x&&!A&&(!!p.poweredBy||Su.includes(p.type)),device:Su.includes(p.type),poweredBy:p.poweredBy||null};if(x){P.capabilities=[];const G=wu(p.pos,u.filter(H=>H.id===p.room),m);G&&G.d<.6&&(P.pos=G.pos,P.rot=G.rot),P.y=p.y??_p[p.type]}if(pp.includes(p.type)){const G=wu(p.pos,u.filter(H=>H.id===p.room),m);G&&G.d<.6&&(P.pos=G.pos,P.rot=G.rot)}if((P.dumb||P.device)&&(P.capabilities=[]),p.type==="tv"&&(P.color=p.color||"#7fb0ff"),p.type==="washer"&&(P.color=p.color||"#9cc8ff"),p.type==="dryer"&&(P.color=p.color||"#ffb27a"),p.type==="bike"&&(P.color=p.color||"#5dff9a"),bu[p.type]&&p.ySnap!==!1){const G=Mp(p.pos,n.furniture||[],p.level);G&&(P.surface=G,P.y=Math.round((G.top+bu[p.type](p))*1e3)/1e3)}return P}const w=(n.acs||[]).map(p=>{const x={...p,room:_.get(p.room)??p.room};return t(x.id,"An AC"),fn(f.has(x.room),`AC "${x.id}" refers to unknown room "${x.room}"`),fn(io(x.pos),`AC "${x.id}" needs "pos": [x, z]`),fn(Eu.includes(x.wall),`AC "${x.id}" needs "wall": one of ${Eu.join(", ")}`),{...x,name:x.name||x.id,type:x.type==="thermostat"?"thermostat":"ac",y:x.y??(x.type==="thermostat"?1.5:2.2),min:x.min??16,max:x.max??30,level:v.get(x.room)}}),T=(n.scenes||[]).map(p=>(fn(typeof p.id=="string"&&p.id,'A scene is missing an "id"'),{id:p.id,name:p.name||p.id,icon:p.icon||"sun",lights:p.lights||{},acs:p.acs||{},toggle:p.toggle===!0})),C=(n.furniture||[]).map((p,x)=>{const A=c(p,`Furniture #${x+1}`),P=o.find(G=>G.id===A).wallHeight;return p.type==="stairs"&&p.height==null?{...p,level:A,height:P+ea}:{...p,level:A}}),I=p=>({minX:Math.min(...p.map(x=>x.x)),minZ:Math.min(...p.map(x=>x.z)),maxX:Math.max(...p.map(x=>x.x+x.w)),maxZ:Math.max(...p.map(x=>x.z+x.d))}),M=I(h);for(const p of o){const x=h.filter(A=>A.level===p.id);p.bounds=x.length?I(x):M}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,north:Number.isFinite(n.north)?n.north:0,levels:o,rooms:h,roomParts:u,openings:m,furniture:C,lights:g,acs:w,scenes:T,bounds:M}}const ab=!1,Tu=new URLSearchParams(location.search),Sp=Tu.get("platform")||(Tu.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),ni=Sp==="ios",Rd=()=>!!zn();function lb(){}function cb(){}const ri=window.house=window.house||{};async function bp(n,e={}){if(n==="command")return np(e);if(n==="services.info")return{homeassistant:{connected:Rd(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:rp(),errors:{}};if(n==="savePlan")return await ap(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Au="house-control:state:v1",Pd=["cool","heat","dry","fan","auto"],Ld=["auto","low","medium","high","turbo"],wp=["swing","l1","l2","l3","l4","l5","off"],Aa=(n,e,t)=>Math.min(t,Math.max(e,n));function Ep(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Dd=n=>!n.plate&&!n.dumb&&!n.device,Ca=n=>Dd(n)&&!n.critical;function Tp(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function Ap(n){const e=new Set,t=new Map(n.lights.map(D=>[D.id,D])),i=new Map(n.acs.map(D=>[D.id,D])),s={lights:{},acs:{},scene:null};for(const D of n.lights)s.lights[D.id]=Ep(D);for(const D of n.acs)s.acs[D.id]=Tp(D,n.outdoorTemp);const r={};let o=!1;try{const D=JSON.parse(localStorage.getItem(Au)||"null");if(D&&D.home===n.name){for(const[O,y]of Object.entries(D.lights||{}))s.lights[O]&&Object.assign(s.lights[O],y);for(const[O,y]of Object.entries(D.acs||{}))s.acs[O]&&Object.assign(s.acs[O],y);for(const[O,y]of Object.entries(D.features||{}))s.acs[O]&&(r[O]=y);s.scene=D.scene||null,o=!0}}catch{}for(const D of n.lights)mp(D)&&Object.assign(s.lights[D.id],gp(D));let a=0;function c(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Au,JSON.stringify({home:n.name,...s,features:r}))}catch{}},200)}const u=n.lights.filter(D=>D.dumb&&D.poweredBy);function l(){for(const D of u)s.lights[D.id].on=!!s.lights[D.poweredBy]?.on}function d(D){l();for(const O of e)O(D);D.type!=="tick"&&(c(),G(),D.adopted||(s.lights,s.acs,s.scene,D.source??H.source,void 0))}const h={light:300,ac:900},f=new Map,_={light:2500,ac:6e3},v=new Map,m=D=>typeof D=="string"&&/^#[0-9a-f]{6}$/i.test(D)?[1,3,5].map(O=>parseInt(D.slice(O,O+2),16)):null,g=(D,O,y)=>{if(D===O)return!0;if(typeof D=="number"&&typeof O=="number")return Math.abs(D-O)<(y==="temp"?60:y==="target"?.5:.015);const F=m(D),U=m(O);return!!(F&&U&&F.every((V,B)=>Math.abs(V-U[B])<=8))};function b(D,O){const y=v.get(D)||{want:{},timer:0};Object.assign(y.want,O),clearTimeout(y.timer),y.timer=0,v.set(D,y)}function L(D,O){const y=v.get(O);y&&(clearTimeout(y.timer),y.timer=setTimeout(()=>{v.get(O)===y&&v.delete(O),H.onSettled?.(O)},_[D]))}function w(D,O){const y=v.get(D);if(!y)return O;const F={};for(const[U,V]of Object.entries(O))U in y.want?g(V,y.want[U],U)&&(delete y.want[U],F[U]=V):F[U]=V;return F}function T(D,O,y){if(!Rd())return Promise.resolve();const F=D==="light"?s.lights[O]:s.acs[O],U=bp("command",{id:O,patch:y,state:{...F}});return Promise.race([U,new Promise(V=>setTimeout(V,2e4))])}function C(D,O,y,F){const U=f.get(O);if(U){U.pending={...U.pending,...y},U.before={...F,...U.before};return}const V={pending:null,before:null};f.set(O,V),I(D,O,y,F,V)}function I(D,O,y,F,U){const V=performance.now();T(D,O,y).catch(B=>M(D,O,y,F,U,B)).then(()=>setTimeout(()=>{if(!U.pending){f.delete(O),L(D,O);return}const[B,le]=[U.pending,U.before];U.pending=U.before=null,I(D,O,B,le,U)},Math.max(0,h[D]-(performance.now()-V))))}function M(D,O,y,F,U,V){const B=D==="light"?s.lights[O]:s.acs[O];let le=!1;for(const oe of V.detail?.failed||Object.keys(y))if(oe in y){if(U.pending&&oe in U.pending){U.before[oe]=F[oe];continue}B[oe]===y[oe]&&(B[oe]=F[oe],le=!0)}le&&d({type:D,id:O,reverted:!0}),H.onDeviceError?.(O,V.message)}function p(D,O){const y=t.get(D).capabilities,F={};return"on"in O&&(F.on=!!O.on),"brightness"in O&&y.includes("brightness")&&(F.brightness=Aa(O.brightness,.05,1)),"temp"in O&&y.includes("temp")&&(F.temp=Aa(O.temp,2200,6500),F.color=null),"color"in O&&y.includes("color")&&(F.color=O.color),F}function x(D,O,{remote:y=!1}={}){const F=s.lights[D];if(!F)return!1;const U=p(D,O),V=Object.fromEntries(Object.entries(U).filter(([le,oe])=>F[le]!==oe));if(!y&&t.get(D).tuya?.sceneSwitch&&"on"in U&&(V.on=U.on),!Object.keys(V).length)return!1;const B=Object.fromEntries(Object.keys(V).map(le=>[le,F[le]]));return Object.assign(F,U),y||(b(D,V),C("light",D,V,B)),!0}function A(D,O,{remote:y=!1}={}){const F=s.acs[D],U=i.get(D);if(!F)return!1;const V={...O};"target"in V&&(V.target=Aa(Math.round(V.target),U.min,U.max)),!y&&V.on===!0&&!F.on&&(V.idle=!1);const B=Object.fromEntries(Object.entries(V).filter(([qe,X])=>F[qe]!==X));if(!Object.keys(B).length)return!1;const le=Object.fromEntries(Object.keys(B).map(qe=>[qe,F[qe]]));Object.assign(F,V);const{roomTemp:oe,idle:De,...Be}=B;return!y&&Object.keys(Be).length&&(b(D,Be),C("ac",D,Be,le)),!0}function P(D,O="lights"){const y=D[O]||{},F=Object.keys(O==="lights"?s.lights:s.acs),U=V=>O==="lights"?Ca(t.get(V))?y["*"]?.on:void 0:i.get(V)?.critical?void 0:y["*"]?.on;return F.filter(V=>(y[V]?.on??U(V))===!0)}function G(){const D=Object.entries(s.lights).filter(([y])=>Dd(t.get(y))).map(([,y])=>y),O=Object.entries(s.acs).filter(([,y])=>y.on);return{lightsOn:D.filter(y=>y.on).length,lightsTotal:D.length,acOn:O.length,acTarget:O.length?O[0][1].target:null,acMode:O.length?O[0][1].mode:null}}const H={state:s,config:n,restored:o,lightCfg:t,acCfg:i,summary:G,onDeviceError:null,source:null,acFeatures(D){return r[D]||{modes:Pd,fans:Ld,sleep:!0,eco:!0,swing:!0}},on(D){return e.add(D),()=>e.delete(D)},setLight(D,O){const y=t.get(D);if(y?.dumb){y.poweredBy&&"on"in O&&H.setLight(y.poweredBy,{on:O.on});return}x(D,O)&&(s.scene=null,d({type:"light",id:D}))},toggleLight(D){H.setLight(D,{on:!s.lights[D].on})},setAllLights(D){let O=!1;for(const y of Object.keys(s.lights))Ca(t.get(y))&&(O=x(y,{on:D})||O);O&&(s.scene=null,d({type:"bulk"}))},setAC(D,O){A(D,O)&&d({type:"ac",id:D})},sceneActive(D){const O=n.scenes.find(y=>y.id===D);return O?.toggle?P(O).some(y=>s.lights[y]?.on):s.scene===D},applyScene(D){const O=n.scenes.find(y=>y.id===D);if(O){if(O.toggle&&H.sceneActive(D)){for(const y of P(O))x(y,{on:!1});for(const y of P(O,"acs"))A(y,{on:!1});s.scene===D&&(s.scene=null),d({type:"bulk"});return}for(const y of Object.keys(s.lights)){if(t.get(y).dumb)continue;const F={...Ca(t.get(y))?O.lights["*"]||{}:{},...O.lights[y]||{}};!("color"in F)&&"temp"in F&&(F.color=null),x(y,F)}for(const y of Object.keys(s.acs)){const F={...i.get(y).critical?{}:O.acs["*"]||{},...O.acs[y]||{}};Object.keys(F).length&&A(y,F)}s.scene=D,d({type:"bulk",scene:D})}},share(){s.lights,s.acs,s.scene},adopt(D){let O=!1;for(const[F,U]of Object.entries(D.lights||{}))O=x(F,U,{remote:!0})||O;for(const[F,U]of Object.entries(D.acs||{}))O=A(F,U,{remote:!0})||O;const y=D.scene??null;y!==s.scene&&(s.scene=y,O=!0),O&&d({type:"bulk",remote:!0,adopted:!0,source:D.source||null})},applyRemote(D){let O=!1;for(const[y,F]of Object.entries(D.lights||{}))O=x(y,w(y,F),{remote:!0})||O;for(const[y,F]of Object.entries(D.acs||{}))O=A(y,w(y,F),{remote:!0})||O;for(const[y,F]of Object.entries(D.features||{}))!s.acs[y]||JSON.stringify(r[y])===JSON.stringify(F)||(r[y]=F,O=!0);O&&d({type:"bulk",remote:!0})}};return setInterval(()=>{let D=!1;for(const[O,y]of Object.entries(s.acs)){const F=i.get(O);if(F.tuya?.sensorId||F.sensor?.id||F.link?.id)continue;const U=Math.min(n.outdoorTemp-2,27),V=y.on&&y.mode!=="fan"?y.target:U,B=y.on?.2:.1,le=Math.abs(V-y.roomTemp)<=B?V:y.roomTemp+Math.sign(V-y.roomTemp)*B;le!==y.roomTemp&&(y.roomTemp=Math.round(le*10)/10,D=!0)}if(D){for(const O of e)O({type:"tick"});c()}},3e3),H}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oc="186",Cp=0,Cu=1,Rp=2,Ur=1,Pp=2,Lr=3,Ss=0,jn=1,ci=2,Ii=0,Nr=1,ta=2,Ru=3,Pu=4,Lp=5,js=100,Dp=101,Ip=102,Up=103,Np=104,Fp=200,Op=201,Bp=202,kp=203,Id=204,Ud=205,zp=206,Hp=207,Gp=208,Vp=209,Wp=210,$p=211,Xp=212,qp=213,Yp=214,Nl=0,Fl=1,Ol=2,Gr=3,Bl=4,kl=5,zl=6,Hl=7,Nd=0,Kp=1,Zp=2,Ui=0,Bc=1,kc=2,zc=3,ma=4,Hc=5,Gc=6,Vc=7,Fd=300,bs=301,sr=302,Ra=303,Pa=304,ga=306,na=1e3,Wi=1001,Gl=1002,Ln=1003,Jp=1004,so=1005,wn=1006,La=1007,_s=1008,ii=1009,Od=1010,Bd=1011,Vr=1012,Wc=1013,Ni=1014,Pi=1015,Bn=1016,$c=1017,Xc=1018,Wr=1020,kd=35902,zd=35899,Hd=1021,Gd=1022,_i=1023,qi=1026,vs=1027,Vd=1028,qc=1029,ws=1030,Yc=1031,Kc=1033,$o=33776,Xo=33777,qo=33778,Yo=33779,Vl=35840,Wl=35841,$l=35842,Xl=35843,ql=36196,Yl=37492,Kl=37496,Zl=37488,Jl=37489,ia=37490,jl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,uc=37819,hc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,sa=36285,vc=36286,jp=3200,xc=0,Qp=1,is="",_n="srgb",ra="srgb-linear",oa="linear",Kt="srgb",Da=7680,e0=519,t0=512,n0=513,i0=514,Zc=515,s0=516,r0=517,Jc=518,o0=519,Wd=35044,Lu=35048,Du="300 es",Li=2e3,$r=2001;function a0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){const n=aa("canvas");return n.style.display="block",n}const Iu={};function la(...n){const e="THREE."+n.shift();console.log(e,...n)}function $d(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xt(...n){n=$d(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Gt(...n){n=$d(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function nr(...n){const e=n.join(" ");e in Iu||(Iu[e]=!0,xt(...n))}function c0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const u0={[Nl]:Fl,[Ol]:zl,[Bl]:Hl,[Gr]:kl,[Fl]:Nl,[zl]:Ol,[Hl]:Bl,[kl]:Gr};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uu=1234567;const Fr=Math.PI/180,rr=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function jc(n,e){return(n%e+e)%e}function h0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function d0(n,e,t){return n!==e?(t-n)/(e-n):0}function Or(n,e,t){return(1-t)*n+t*e}function f0(n,e,t,i){return Or(n,e,1-Math.exp(-t*i))}function p0(n,e=1){return e-Math.abs(jc(n,e*2)-e)}function m0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function g0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function v0(n,e){return n+Math.random()*(e-n)}function x0(n){return n*(.5-Math.random())}function M0(n){n!==void 0&&(Uu=n);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y0(n){return n*Fr}function S0(n){return n*rr}function b0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function w0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function E0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function T0(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),u=r((e+i)/2),l=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*l,c*d,c*h,a*u);break;case"YZY":n.set(c*h,a*l,c*d,a*u);break;case"ZXZ":n.set(c*d,c*h,a*l,a*u);break;case"XZX":n.set(a*l,c*_,c*f,a*u);break;case"YXY":n.set(c*f,a*l,c*_,a*u);break;case"ZYZ":n.set(c*_,c*f,a*l,a*u);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Yi={DEG2RAD:Fr,RAD2DEG:rr,generateUUID:$i,clamp:bt,euclideanModulo:jc,mapLinear:h0,inverseLerp:d0,lerp:Or,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:_0,randFloat:v0,randFloatSpread:x0,seededRandom:M0,degToRad:y0,radToDeg:S0,isPowerOfTwo:b0,ceilPowerOfTwo:w0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:T0,normalize:jt,denormalize:gi};class ot{static{ot.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],u=i[s+1],l=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],_=r[o+2],v=r[o+3];if(d!==v||c!==h||u!==f||l!==_){let m=c*h+u*f+l*_+d*v;m<0&&(h=-h,f=-f,_=-_,v=-v,m=-m);let g=1-a;if(m<.9995){const b=Math.acos(m),L=Math.sin(b);g=Math.sin(g*b)/L,a=Math.sin(a*b)/L,c=c*g+h*a,u=u*g+f*a,l=l*g+_*a,d=d*g+v*a}else{c=c*g+h*a,u=u*g+f*a,l=l*g+_*a,d=d*g+v*a;const b=1/Math.sqrt(c*c+u*u+l*l+d*d);c*=b,u*=b,l*=b,d*=b}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],u=i[s+2],l=i[s+3],d=r[o],h=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+l*d+c*f-u*h,e[t+1]=c*_+l*h+u*d-a*f,e[t+2]=u*_+l*f+a*h-c*d,e[t+3]=l*_-a*d-c*h-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),l=a(s/2),d=a(r/2),h=c(i/2),f=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=h*l*d+u*f*_,this._y=u*f*d-h*l*_,this._z=u*l*_+h*f*d,this._w=u*l*d-h*f*_;break;case"YXZ":this._x=h*l*d+u*f*_,this._y=u*f*d-h*l*_,this._z=u*l*_-h*f*d,this._w=u*l*d+h*f*_;break;case"ZXY":this._x=h*l*d-u*f*_,this._y=u*f*d+h*l*_,this._z=u*l*_+h*f*d,this._w=u*l*d-h*f*_;break;case"ZYX":this._x=h*l*d-u*f*_,this._y=u*f*d+h*l*_,this._z=u*l*_-h*f*d,this._w=u*l*d+h*f*_;break;case"YZX":this._x=h*l*d+u*f*_,this._y=u*f*d+h*l*_,this._z=u*l*_-h*f*d,this._w=u*l*d-h*f*_;break;case"XZY":this._x=h*l*d-u*f*_,this._y=u*f*d-h*l*_,this._z=u*l*_+h*f*d,this._w=u*l*d+h*f*_;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],l=t[6],d=t[10],h=i+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,l=t._w;return this._x=i*l+o*a+s*u-r*c,this._y=s*l+o*c+r*a-i*u,this._z=r*l+o*u+i*c-s*a,this._w=o*l-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{static{W.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*i),l=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*u+o*d-a*l,this.y=i+c*l+a*u-r*d,this.z=s+c*d+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new W,Nu=new lr;class yt{static{yt.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u)}set(e,t,i,s,r,o,a,c,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],l=i[4],d=i[7],h=i[2],f=i[5],_=i[8],v=s[0],m=s[3],g=s[6],b=s[1],L=s[4],w=s[7],T=s[2],C=s[5],I=s[8];return r[0]=o*v+a*b+c*T,r[3]=o*m+a*L+c*C,r[6]=o*g+a*w+c*I,r[1]=u*v+l*b+d*T,r[4]=u*m+l*L+d*C,r[7]=u*g+l*w+d*I,r[2]=h*v+f*b+_*T,r[5]=h*m+f*L+_*C,r[8]=h*g+f*w+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-i*r*l+i*a*c+s*r*u-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8],d=l*o-a*u,h=a*c-l*r,f=u*r-o*c,_=t*d+i*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=d*v,e[1]=(s*u-l*i)*v,e[2]=(a*i-s*o)*v,e[3]=h*v,e[4]=(l*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-u*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new yt,Fu=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){const n={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return nr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return nr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:e,whitePoint:i,transfer:oa,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const Ot=A0();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class C0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=aa("canvas")),Ps.width=e.width,Ps.height=e.height;const s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=aa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let R0=0;class Qc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?C0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let P0=0;const Fa=new W;class kn extends Ts{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,i=Wi,s=Wi,r=wn,o=_s,a=_i,c=ii,u=kn.DEFAULT_ANISOTROPY,l=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=$i(),this.name="",this.source=new Qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case na:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case na:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Fd;kn.DEFAULT_ANISOTROPY=1;class tn{static{tn.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,u=c[0],l=c[4],d=c[8],h=c[1],f=c[5],_=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(l-h)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(u+1)/2,w=(f+1)/2,T=(g+1)/2,C=(l+h)/4,I=(d+v)/4,M=(_+m)/4;return L>w&&L>T?L<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(L),s=C/i,r=I/i):w>T?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=I/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(h-l)*(h-l));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(d-v)/b,this.z=(h-l)/b,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class L0 extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new kn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends L0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xd extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class D0 extends kn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class nn{static{nn.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,u,l,d,h,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,u,l,d,h,f,_,v,m)}set(e,t,i,s,r,o,a,c,u,l,d,h,f,_,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=u,g[6]=l,g[10]=d,g[14]=h,g[3]=f,g[7]=_,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*l,f=o*d,_=a*l,v=a*d;t[0]=c*l,t[4]=-c*d,t[8]=u,t[1]=f+_*u,t[5]=h-v*u,t[9]=-a*c,t[2]=v-h*u,t[6]=_+f*u,t[10]=o*c}else if(e.order==="YXZ"){const h=c*l,f=c*d,_=u*l,v=u*d;t[0]=h+v*a,t[4]=_*a-f,t[8]=o*u,t[1]=o*d,t[5]=o*l,t[9]=-a,t[2]=f*a-_,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*l,f=c*d,_=u*l,v=u*d;t[0]=h-v*a,t[4]=-o*d,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*l,t[9]=v-h*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*l,f=o*d,_=a*l,v=a*d;t[0]=c*l,t[4]=_*u-f,t[8]=h*u+v,t[1]=c*d,t[5]=v*u+h,t[9]=f*u-_,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,f=o*u,_=a*c,v=a*u;t[0]=c*l,t[4]=v-h*d,t[8]=_*d+f,t[1]=d,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=f*d+_,t[10]=h-v*d}else if(e.order==="XZY"){const h=o*c,f=o*u,_=a*c,v=a*u;t[0]=c*l,t[4]=-d,t[8]=u*l,t[1]=h*d+v,t[5]=o*l,t[9]=f*d-_,t[2]=_*d-f,t[6]=a*l,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,U0)}lookAt(e,t,i){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Zi.crossVectors(i,Qn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Zi.crossVectors(i,Qn)),Zi.normalize(),ro.crossVectors(Qn,Zi),s[0]=Zi.x,s[4]=ro.x,s[8]=Qn.x,s[1]=Zi.y,s[5]=ro.y,s[9]=Qn.y,s[2]=Zi.z,s[6]=ro.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],l=i[1],d=i[5],h=i[9],f=i[13],_=i[2],v=i[6],m=i[10],g=i[14],b=i[3],L=i[7],w=i[11],T=i[15],C=s[0],I=s[4],M=s[8],p=s[12],x=s[1],A=s[5],P=s[9],G=s[13],H=s[2],D=s[6],O=s[10],y=s[14],F=s[3],U=s[7],V=s[11],B=s[15];return r[0]=o*C+a*x+c*H+u*F,r[4]=o*I+a*A+c*D+u*U,r[8]=o*M+a*P+c*O+u*V,r[12]=o*p+a*G+c*y+u*B,r[1]=l*C+d*x+h*H+f*F,r[5]=l*I+d*A+h*D+f*U,r[9]=l*M+d*P+h*O+f*V,r[13]=l*p+d*G+h*y+f*B,r[2]=_*C+v*x+m*H+g*F,r[6]=_*I+v*A+m*D+g*U,r[10]=_*M+v*P+m*O+g*V,r[14]=_*p+v*G+m*y+g*B,r[3]=b*C+L*x+w*H+T*F,r[7]=b*I+L*A+w*D+T*U,r[11]=b*M+L*P+w*O+T*V,r[15]=b*p+L*G+w*y+T*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],l=e[2],d=e[6],h=e[10],f=e[14],_=e[3],v=e[7],m=e[11],g=e[15],b=c*f-u*h,L=a*f-u*d,w=a*h-c*d,T=o*f-u*l,C=o*h-c*l,I=o*d-a*l;return t*(v*b-m*L+g*w)-i*(_*b-m*T+g*C)+s*(_*L-v*T+g*I)-r*(_*w-v*C+m*I)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],u=e[6],l=e[10];return t*(o*l-a*u)-i*(r*l-a*c)+s*(r*u-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8],d=e[9],h=e[10],f=e[11],_=e[12],v=e[13],m=e[14],g=e[15],b=t*a-i*o,L=t*c-s*o,w=t*u-r*o,T=i*c-s*a,C=i*u-r*a,I=s*u-r*c,M=l*v-d*_,p=l*m-h*_,x=l*g-f*_,A=d*m-h*v,P=d*g-f*v,G=h*g-f*m,H=b*G-L*P+w*A+T*x-C*p+I*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/H;return e[0]=(a*G-c*P+u*A)*D,e[1]=(s*P-i*G-r*A)*D,e[2]=(v*I-m*C+g*T)*D,e[3]=(h*C-d*I-f*T)*D,e[4]=(c*x-o*G-u*p)*D,e[5]=(t*G-s*x+r*p)*D,e[6]=(m*w-_*I-g*L)*D,e[7]=(l*I-h*w+f*L)*D,e[8]=(o*P-a*x+u*M)*D,e[9]=(i*x-t*P-r*M)*D,e[10]=(_*C-v*w+g*b)*D,e[11]=(d*w-l*C-f*b)*D,e[12]=(a*p-o*A-c*M)*D,e[13]=(t*A-i*p+s*M)*D,e[14]=(v*L-_*T-m*b)*D,e[15]=(l*T-d*L+h*b)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,u=r*o,l=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,l*a+i,l*c-s*o,0,u*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,l=o+o,d=a+a,h=r*u,f=r*l,_=r*d,v=o*l,m=o*d,g=a*d,b=c*u,L=c*l,w=c*d,T=i.x,C=i.y,I=i.z;return s[0]=(1-(v+g))*T,s[1]=(f+w)*T,s[2]=(_-L)*T,s[3]=0,s[4]=(f-w)*C,s[5]=(1-(h+g))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(_+L)*I,s[9]=(m-b)*I,s[10]=(1-(h+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),c=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);const u=1/o,l=1/a,d=1/c;return fi.elements[0]*=u,fi.elements[1]*=u,fi.elements[2]*=u,fi.elements[4]*=l,fi.elements[5]*=l,fi.elements[6]*=l,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Li,c=!1){const u=this.elements,l=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let _,v;if(c)_=r/(o-r),v=o*r/(o-r);else if(a===Li)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===$r)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Li,c=!1){const u=this.elements,l=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s);let _,v;if(c)_=1/(o-r),v=o/(o-r);else if(a===Li)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===$r)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ls=new W,fi=new nn,I0=new W(0,0,0),U0=new W(1,1,1),Zi=new W,ro=new W,Qn=new W,Bu=new nn,ku=new lr;class rs{constructor(e=0,t=0,i=0,s=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],l=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";let eu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N0=0;const zu=new W,Ds=new lr,Oi=new nn,oo=new W,pr=new W,F0=new W,O0=new lr,Hu=new W(1,0,0),Gu=new W(0,1,0),Vu=new W(0,0,1),Wu={type:"added"},B0={type:"removed"},Is={type:"childadded",child:null},Oa={type:"childremoved",child:null};class gn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new W,t=new rs,i=new lr,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new yt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(pr,oo,this.up):Oi.lookAt(oo,pr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Is.child=e,this.dispatchEvent(Is),Is.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B0),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,F0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const d=c[u];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),u=o(e.textures),l=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const u in a){const l=a[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gn.DEFAULT_UP=new W(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qt extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k0={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(u,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const l=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=l.position.distanceTo(d.position),f=.02,_=.005;u.inputState.pinching&&h>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ao={h:0,s:0,l:0};function ka(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ot.workingColorSpace){if(e=jc(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ka(o,r,e+1/3),this.g=ka(o,r,e),this.b=ka(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Ot.workingToColorSpace(Nn.copy(this),e),Math.round(bt(Nn.r*255,0,255))*65536+Math.round(bt(Nn.g*255,0,255))*256+Math.round(bt(Nn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Nn.copy(this),t);const i=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,u;const l=(a+o)/2;if(a===o)c=0,u=0;else{const d=o-a;switch(u=l<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=_n){Ot.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,i=Nn.g,s=Nn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(ao);const i=Or(Ji.h,ao.h,t),s=Or(Ji.s,ao.s,t),r=Or(Ji.l,ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Ze;Ze.NAMES=qd;class z0 extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pi=new W,Bi=new W,za=new W,ki=new W,Us=new W,Ns=new W,$u=new W,Ha=new W,Ga=new W,Va=new W,Wa=new tn,$a=new tn,Xa=new tn;class ui{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Bi.subVectors(i,t),za.subVectors(e,t);const o=pi.dot(pi),a=pi.dot(Bi),c=pi.dot(za),u=Bi.dot(Bi),l=Bi.dot(za),d=o*u-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(u*c-a*l)*h,_=(o*l-a*c)*h;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Wa.setScalar(0),$a.setScalar(0),Xa.setScalar(0),Wa.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,i),Xa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Xa,r.z),o}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Bi.subVectors(e,t),pi.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),pi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ui.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,i),Ns.subVectors(r,i),Ha.subVectors(e,i);const c=Us.dot(Ha),u=Ns.dot(Ha);if(c<=0&&u<=0)return t.copy(i);Ga.subVectors(e,s);const l=Us.dot(Ga),d=Ns.dot(Ga);if(l>=0&&d<=l)return t.copy(s);const h=c*d-l*u;if(h<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(i).addScaledVector(Us,o);Va.subVectors(e,r);const f=Us.dot(Va),_=Ns.dot(Va);if(_>=0&&f<=_)return t.copy(r);const v=f*u-c*_;if(v<=0&&u>=0&&_<=0)return a=u/(u-_),t.copy(i).addScaledVector(Ns,a);const m=l*_-f*d;if(m<=0&&d-l>=0&&f-_>=0)return $u.subVectors(r,s),a=(d-l)/(d-l+(f-_)),t.copy(s).addScaledVector($u,a);const g=1/(m+v+h);return o=v*g,a=h*g,t.copy(i).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vi{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),co.subVectors(this.max,mr),Fs.subVectors(e.a,mr),Os.subVectors(e.b,mr),Bs.subVectors(e.c,mr),ji.subVectors(Os,Fs),Qi.subVectors(Bs,Os),ls.subVectors(Fs,Bs);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-ls.z,ls.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,ls.z,0,-ls.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-ls.y,ls.x,0];return!qa(t,Fs,Os,Bs,co)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,Fs,Os,Bs,co))?!1:(uo.crossVectors(ji,Qi),t=[uo.x,uo.y,uo.z],qa(t,Fs,Os,Bs,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new W,new W,new W,new W,new W,new W,new W,new W],mi=new W,lo=new vi,Fs=new W,Os=new W,Bs=new W,ji=new W,Qi=new W,ls=new W,mr=new W,co=new W,uo=new W,cs=new W;function qa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);const a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),u=t.dot(cs),l=i.dot(cs);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}const pn=new W,ho=new ot;let H0=0;class Jn extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Yd extends Jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kd extends Jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const G0=new vi,gr=new W,Ya=new W;class Yr{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):G0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);const t=gr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Ya)),this.expandByPoint(gr.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let V0=0;const oi=new nn,Ka=new gn,ks=new W,ei=new vi,_r=new vi,Sn=new W;class dn extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?Kd:Yd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new yt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ei.min,_r.min),ei.expandByPoint(Sn),Sn.addVectors(ei.max,_r.max),ei.expandByPoint(Sn)):(ei.expandByPoint(_r.min),ei.expandByPoint(_r.max))}ei.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Sn.fromBufferAttribute(a,u),c&&(ks.fromBufferAttribute(e,u),Sn.add(ks)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[];for(let M=0;M<i.count;M++)a[M]=new W,c[M]=new W;const u=new W,l=new W,d=new W,h=new ot,f=new ot,_=new ot,v=new W,m=new W;function g(M,p,x){u.fromBufferAttribute(i,M),l.fromBufferAttribute(i,p),d.fromBufferAttribute(i,x),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,p),_.fromBufferAttribute(r,x),l.sub(u),d.sub(u),f.sub(h),_.sub(h);const A=1/(f.x*_.y-_.x*f.y);isFinite(A)&&(v.copy(l).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(l,-_.x).multiplyScalar(A),a[M].add(v),a[p].add(v),a[x].add(v),c[M].add(m),c[p].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let M=0,p=b.length;M<p;++M){const x=b[M],A=x.start,P=x.count;for(let G=A,H=A+P;G<H;G+=3)g(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const L=new W,w=new W,T=new W,C=new W;function I(M){T.fromBufferAttribute(s,M),C.copy(T);const p=a[M];L.copy(p),L.sub(T.multiplyScalar(T.dot(p))).normalize(),w.crossVectors(C,p);const A=w.dot(c[M])<0?-1:1;o.setXYZW(M,L.x,L.y,L.z,A)}for(let M=0,p=b.length;M<p;++M){const x=b[M],A=x.start,P=x.count;for(let G=A,H=A+P;G<H;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const s=new W,r=new W,o=new W,a=new W,c=new W,u=new W,l=new W,d=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){const _=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),u.fromBufferAttribute(i,m),a.add(l),c.add(l),u.add(l),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,c){const u=a.array,l=a.itemSize,d=a.normalized,h=new u.constructor(c.length*l);let f=0,_=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*l;for(let g=0;g<l;g++)h[_++]=u[f++]}return new Jn(h,l,d)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],u=e(c,i);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const c=[],u=r[a];for(let l=0,d=u.length;l<d;l++){const h=u[l],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let d=0,h=u.length;d<h;d++){const f=u[d];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],d=r[u];for(let h=0,f=d.length;h<f;h++)l.push(d[h].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,l=o.length;u<l;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wd,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Hn=new W;class Di{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Di(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Za=new W,W0=new W,$0=new yt;class ns{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Za.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||$0.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let X0=0;class cr extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Nr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ud,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ns().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xr extends cr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const vr=new W,Hs=new W,Gs=new W,Vs=new ot,xr=new ot,Jd=new nn,fo=new W,Mr=new W,po=new W,Xu=new ot,Ja=new ot,qu=new ot;class ca extends gn{constructor(e=new Xr){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new dn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zd(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Di(i,3,0,!1)),zs.setAttribute("uv",new Di(i,2,3,!1))}this.geometry=zs,this.material=e,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;mo(fo.set(-.5,-.5,0),Gs,o,Hs,s,r),mo(Mr.set(.5,-.5,0),Gs,o,Hs,s,r),mo(po.set(.5,.5,0),Gs,o,Hs,s,r),Xu.set(0,0),Ja.set(1,0),qu.set(1,1);let a=e.ray.intersectTriangle(fo,Mr,po,!1,vr);if(a===null&&(mo(Mr.set(-.5,.5,0),Gs,o,Hs,s,r),Ja.set(0,1),a=e.ray.intersectTriangle(fo,po,Mr,!1,vr),a===null))return;const c=e.ray.origin.distanceTo(vr);c<e.near||c>e.far||t.push({distance:c,point:vr.clone(),uv:ui.getInterpolation(vr,fo,Mr,po,Xu,Ja,qu,new ot),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mo(n,e,t,i,s,r){Vs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xr.x=r*Vs.x-s*Vs.y,xr.y=s*Vs.x+r*Vs.y):xr.copy(Vs),n.copy(e),n.x+=xr.x,n.y+=xr.y,n.applyMatrix4(Jd)}const Hi=new W,ja=new W,go=new W,_o=new W;class jd{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ja.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(ja);const r=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=_o.dot(this.direction),c=-_o.dot(go),u=_o.lengthSq(),l=Math.abs(1-o*o);let d,h,f,_;if(l>0)if(d=o*c-a,h=o*a-c,_=r*l,d>=0)if(h>=-_)if(h<=_){const v=1/l;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+u}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+u;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+u;else h<=-_?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+u):h<=_?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+u):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+u);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ja).addScaledVector(go,h),f}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);const i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const u=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),l>=0?(r=(e.min.y-h.y)*l,o=(e.max.y-h.y)*l):(r=(e.max.y-h.y)*l,o=(e.min.y-h.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,_=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,b=i.y-o.y,L=i.z-o.z,w=Math.abs(c),T=Math.abs(u),C=Math.abs(l);let I,M,p,x,A,P,G,H,D,O,y,F;if(w>=T&&w>=C?(p=c,P=d,D=_,F=g,c>=0?(I=u,M=l,x=h,A=f,G=v,H=m,O=b,y=L):(I=l,M=u,x=f,A=h,G=m,H=v,O=L,y=b)):T>=C?(p=u,P=h,D=v,F=b,u>=0?(I=l,M=c,x=f,A=d,G=m,H=_,O=L,y=g):(I=c,M=l,x=d,A=f,G=_,H=m,O=g,y=L)):(p=l,P=f,D=m,F=L,l>=0?(I=c,M=u,x=d,A=h,G=_,H=v,O=g,y=b):(I=u,M=c,x=h,A=d,G=v,H=_,O=b,y=g)),p===0)return null;const U=I/p,V=M/p,B=1/p,le=x-U*P,oe=A-V*P,De=G-U*D,Be=H-V*D,qe=O-U*F,X=y-V*F,K=qe*Be-X*De,Ae=le*X-oe*qe,Ke=De*oe-Be*le;if(s){if(K<0||Ae<0||Ke<0)return null}else if((K<0||Ae<0||Ke<0)&&(K>0||Ae>0||Ke>0))return null;const ke=K+Ae+Ke;if(ke===0)return null;const pt=B*(K*P+Ae*D+Ke*F);return(ke>0?pt<0:pt>0)?null:this.at(pt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yu=new nn,us=new jd,vo=new Yr,Ku=new W,xo=new W,Mo=new W,yo=new W,Qa=new W,So=new W,Zu=new W,bo=new W;class mt extends gn{constructor(e=new dn,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const l=a[c],d=r[c];l!==0&&(Qa.fromBufferAttribute(d,e),o?So.addScaledVector(Qa,l):So.addScaledVector(Qa.sub(t),l))}t.add(So)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(vo.containsPoint(us.origin)===!1&&(us.intersectSphere(vo,Ku)===null||us.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),us.copy(e.ray).applyMatrix4(Yu),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const m=h[_],g=o[m.materialIndex],b=Math.max(m.start,f.start),L=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,T=L;w<T;w+=3){const C=a.getX(w),I=a.getX(w+1),M=a.getX(w+2);s=wo(this,g,e,i,u,l,d,C,I,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=_,g=v;m<g;m+=3){const b=a.getX(m),L=a.getX(m+1),w=a.getX(m+2);s=wo(this,o,e,i,u,l,d,b,L,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const m=h[_],g=o[m.materialIndex],b=Math.max(m.start,f.start),L=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,T=L;w<T;w+=3){const C=w,I=w+1,M=w+2;s=wo(this,g,e,i,u,l,d,C,I,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=_,g=v;m<g;m+=3){const b=m,L=m+1,w=m+2;s=wo(this,o,e,i,u,l,d,b,L,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function q0(n,e,t,i,s,r,o,a){let c;if(e.side===jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ss,a),c===null)return null;bo.copy(a),bo.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(bo);return u<t.near||u>t.far?null:{distance:u,point:bo.clone(),object:n}}function wo(n,e,t,i,s,r,o,a,c,u){n.getVertexPosition(a,xo),n.getVertexPosition(c,Mo),n.getVertexPosition(u,yo);const l=q0(n,e,t,i,xo,Mo,yo,Zu);if(l){const d=new W;ui.getBarycoord(Zu,xo,Mo,yo,d),s&&(l.uv=ui.getInterpolatedAttribute(s,a,c,u,d,new ot)),r&&(l.uv1=ui.getInterpolatedAttribute(r,a,c,u,d,new ot)),o&&(l.normal=ui.getInterpolatedAttribute(o,a,c,u,d,new W),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const h={a,b:c,c:u,normal:new W,materialIndex:0};ui.getNormal(xo,Mo,yo,h.normal),l.face=h,l.barycoord=d}return l}class Y0 extends kn{constructor(e=null,t=1,i=1,s,r,o,a,c,u=Ln,l=Ln,d,h){super(null,o,a,c,u,l,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hs=new Yr,K0=new ot(.5,.5),Eo=new W;class tu{constructor(e=new ns,t=new ns,i=new ns,s=new ns,r=new ns,o=new ns){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],u=r[3],l=r[4],d=r[5],h=r[6],f=r[7],_=r[8],v=r[9],m=r[10],g=r[11],b=r[12],L=r[13],w=r[14],T=r[15];if(s[0].setComponents(u-o,f-l,g-_,T-b).normalize(),s[1].setComponents(u+o,f+l,g+_,T+b).normalize(),s[2].setComponents(u+a,f+d,g+v,T+L).normalize(),s[3].setComponents(u-a,f-d,g-v,T-L).normalize(),i)s[4].setComponents(c,h,m,w).normalize(),s[5].setComponents(u-c,f-h,g-m,T-w).normalize();else if(s[4].setComponents(u-c,f-h,g-m,T-w).normalize(),t===Li)s[5].setComponents(u+c,f+h,g+m,T+w).normalize();else if(t===$r)s[5].setComponents(c,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);const t=K0.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qd extends kn{constructor(e=[],t=bs,i,s,r,o,a,c,u,l){super(e,t,i,s,r,o,a,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class os extends kn{constructor(e,t,i,s,r,o,a,c,u){super(e,t,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qr extends kn{constructor(e,t,i=Ni,s,r,o,a=Ln,c=Ln,u,l=qi,d=1){if(l!==qi&&l!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,o,a,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Z0 extends qr{constructor(e,t=Ni,i=bs,s,r,o=Ln,a=Ln,c,u=qi){const l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,i,s,r,o,a,c,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ef extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xn extends dn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],l=[],d=[];let h=0,f=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(d,2));function _(v,m,g,b,L,w,T,C,I,M,p){const x=w/I,A=T/M,P=w/2,G=T/2,H=C/2,D=I+1,O=M+1;let y=0,F=0;const U=new W;for(let V=0;V<O;V++){const B=V*A-G;for(let le=0;le<D;le++){const oe=le*x-P;U[v]=oe*b,U[m]=B*L,U[g]=H,u.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[g]=C>0?1:-1,l.push(U.x,U.y,U.z),d.push(le/I),d.push(1-V/M),y+=1}}for(let V=0;V<M;V++)for(let B=0;B<I;B++){const le=h+B+D*V,oe=h+B+D*(V+1),De=h+(B+1)+D*(V+1),Be=h+(B+1)+D*V;c.push(le,oe,Be),c.push(oe,De,Be),F+=6}a.addGroup(f,F,p),f+=F,h+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nu extends dn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],u=[],l=t/2,d=Math.PI/2*e,h=t,f=2*d+h,_=i*2+r,v=s+1,m=new W,g=new W;for(let b=0;b<=_;b++){let L=0,w=0,T=0,C=0;if(b<=i){const p=b/i,x=p*Math.PI/2;w=-l-e*Math.cos(x),T=e*Math.sin(x),C=-e*Math.cos(x),L=p*d}else if(b<=i+r){const p=(b-i)/r;w=-l+p*t,T=e,C=0,L=d+p*h}else{const p=(b-i-r)/i,x=p*Math.PI/2;w=l+e*Math.sin(x),T=e*Math.cos(x),C=e*Math.sin(x),L=d+h+p*d}const I=Math.max(0,Math.min(1,L/f));let M=0;b===0?M=.5/s:b===_&&(M=-.5/s);for(let p=0;p<=s;p++){const x=p/s,A=x*Math.PI*2,P=Math.sin(A),G=Math.cos(A);g.x=-T*G,g.y=w,g.z=T*P,a.push(g.x,g.y,g.z),m.set(-T*G,C,T*P),m.normalize(),c.push(m.x,m.y,m.z),u.push(x+M,I)}if(b>0){const p=(b-1)*v;for(let x=0;x<s;x++){const A=p+x,P=p+x+1,G=b*v+x,H=b*v+x+1;o.push(A,P,G),o.push(P,H,G)}}}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class iu extends dn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],u=new W,l=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=i+d/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(o[h]/e+1)/2,l.y=(o[h+1]/e+1)/2,c.push(l.x,l.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yn extends dn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],d=[],h=[],f=[];let _=0;const v=[],m=i/2;let g=0;b(),o===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(l),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2));function b(){const w=new W,T=new W;let C=0;const I=(t-e)/i;for(let M=0;M<=r;M++){const p=[],x=M/r,A=x*(t-e)+e;for(let P=0;P<=s;P++){const G=P/s,H=G*c+a,D=Math.sin(H),O=Math.cos(H);T.x=A*D,T.y=-x*i+m,T.z=A*O,d.push(T.x,T.y,T.z),w.set(D,I,O).normalize(),h.push(w.x,w.y,w.z),f.push(G,1-x),p.push(_++)}v.push(p)}for(let M=0;M<s;M++)for(let p=0;p<r;p++){const x=v[p][M],A=v[p+1][M],P=v[p+1][M+1],G=v[p][M+1];(e>0||p!==0)&&(l.push(x,A,G),C+=3),(t>0||p!==r-1)&&(l.push(A,P,G),C+=3)}u.addGroup(g,C,0),g+=C}function L(w){const T=_,C=new ot,I=new W;let M=0;const p=w===!0?e:t,x=w===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*x,0),h.push(0,x,0),f.push(.5,.5),_++;const A=_;for(let P=0;P<=s;P++){const H=P/s*c+a,D=Math.cos(H),O=Math.sin(H);I.x=p*O,I.y=m*x,I.z=p*D,d.push(I.x,I.y,I.z),h.push(0,x,0),C.x=D*.5+.5,C.y=O*.5*x+.5,f.push(C.x,C.y),_++}for(let P=0;P<s;P++){const G=T+P,H=A+P;w===!0?l.push(H,H+1,G):l.push(H+1,H,G),M+=3}u.addGroup(g,M,w===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _a extends dn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),u(i),l(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const L=new W,w=new W,T=new W;for(let C=0;C<t.length;C+=3)f(t[C+0],L),f(t[C+1],w),f(t[C+2],T),c(L,w,T,b)}function c(b,L,w,T){const C=T+1,I=[];for(let M=0;M<=C;M++){I[M]=[];const p=b.clone().lerp(w,M/C),x=L.clone().lerp(w,M/C),A=C-M;for(let P=0;P<=A;P++)P===0&&M===C?I[M][P]=p:I[M][P]=p.clone().lerp(x,P/A)}for(let M=0;M<C;M++)for(let p=0;p<2*(C-M)-1;p++){const x=Math.floor(p/2);p%2===0?(h(I[M][x+1]),h(I[M+1][x]),h(I[M][x])):(h(I[M][x+1]),h(I[M+1][x+1]),h(I[M+1][x]))}}function u(b){const L=new W;for(let w=0;w<r.length;w+=3)L.x=r[w+0],L.y=r[w+1],L.z=r[w+2],L.normalize().multiplyScalar(b),r[w+0]=L.x,r[w+1]=L.y,r[w+2]=L.z}function l(){const b=new W;for(let L=0;L<r.length;L+=3){b.x=r[L+0],b.y=r[L+1],b.z=r[L+2];const w=m(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;o.push(w,1-T)}_(),d()}function d(){for(let b=0;b<o.length;b+=6){const L=o[b+0],w=o[b+2],T=o[b+4],C=Math.max(L,w,T),I=Math.min(L,w,T);C>.9&&I<.1&&(L<.2&&(o[b+0]+=1),w<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function f(b,L){const w=b*3;L.x=e[w+0],L.y=e[w+1],L.z=e[w+2]}function _(){const b=new W,L=new W,w=new W,T=new W,C=new ot,I=new ot,M=new ot;for(let p=0,x=0;p<r.length;p+=9,x+=6){b.set(r[p+0],r[p+1],r[p+2]),L.set(r[p+3],r[p+4],r[p+5]),w.set(r[p+6],r[p+7],r[p+8]),C.set(o[x+0],o[x+1]),I.set(o[x+2],o[x+3]),M.set(o[x+4],o[x+5]),T.copy(b).add(L).add(w).divideScalar(3);const A=m(T);v(C,x+0,b,A),v(I,x+2,L,A),v(M,x+4,w,A)}}function v(b,L,w,T){T<0&&b.x===1&&(o[L]=b.x-1),w.x===0&&w.z===0&&(o[L]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.vertices,e.indices,e.radius,e.detail)}}class su extends _a{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new su(e.radius,e.detail)}}class ru extends _a{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ru(e.radius,e.detail)}}class Fi extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),u=a+1,l=c+1,d=e/a,h=t/c,f=[],_=[],v=[],m=[];for(let g=0;g<l;g++){const b=g*h-o;for(let L=0;L<u;L++){const w=L*d-r;_.push(w,-b,0),v.push(0,0,1),m.push(L/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<a;b++){const L=b+u*g,w=b+u*(g+1),T=b+1+u*(g+1),C=b+1+u*g;f.push(L,w,C),f.push(w,T,C)}this.setIndex(f),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ou extends dn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],u=[],l=[];let d=e;const h=(t-e)/s,f=new W,_=new ot;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const g=r+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),u.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,l.push(_.x,_.y)}d+=h}for(let v=0;v<s;v++){const m=v*(i+1);for(let g=0;g<i;g++){const b=g+m,L=b,w=b+i+1,T=b+i+2,C=b+1;a.push(L,w,C),a.push(w,T,C)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ou(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xs extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let u=0;const l=[],d=new W,h=new W,f=[],_=[],v=[],m=[];for(let g=0;g<=i;g++){const b=[],L=g/i,w=o+L*a,T=e*Math.cos(w),C=Math.sqrt(e*e-T*T);let I=0;g===0&&o===0?I=.5/t:g===i&&c===Math.PI&&(I=-.5/t);for(let M=0;M<=t;M++){const p=M/t,x=s+p*r;d.x=-C*Math.cos(x),d.y=T,d.z=C*Math.sin(x),_.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(p+I,1-L),b.push(u++)}l.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){const L=l[g][b+1],w=l[g][b],T=l[g+1][b],C=l[g+1][b+1];(g!==0||o>0)&&f.push(L,w,C),(g!==i-1||c<Math.PI)&&f.push(w,T,C)}this.setIndex(f),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ss extends dn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],l=[],d=[],h=new W,f=new W,_=new W;for(let v=0;v<=i;v++){const m=o+v/i*a;for(let g=0;g<=s;g++){const b=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),u.push(f.x,f.y,f.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),_.subVectors(f,h).normalize(),l.push(_.x,_.y,_.z),d.push(g/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,L=(s+1)*(v-1)+m,w=(s+1)*v+m;c.push(g,b,w),c.push(b,L,w)}this.setIndex(c),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class J0 extends dn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new W,r=new W;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,l=c.length;u<l;++u){const d=c[u],h=d.start,f=d.count;for(let _=h,v=h+f;_<v;_+=3)for(let m=0;m<3;m++){const g=a.getX(_+m),b=a.getX(_+(m+1)%3);s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,b),Ju(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let u=0;u<3;u++){const l=3*a+u,d=3*a+(u+1)%3;s.fromBufferAttribute(o,l),r.fromBufferAttribute(o,d),Ju(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new kt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Ju(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function or(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(ju(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ju(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){const e={};for(let t=0;t<n.length;t++){const i=or(n[t]);for(const s in i)e[s]=i[s]}return e}function ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function j0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const Es={clone:or,merge:Vn};var Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nf extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xi extends cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tm extends cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nm extends cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class va extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class im extends va{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const el=new nn,Qu=new W,eh=new W;class au{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tu,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===$r||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const To=new W,Ao=new lr,Si=new W;let sf=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,Ao,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(To,Ao,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const es=new W,th=new ot,nh=new ot;class Kn extends sf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sm extends au{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rf extends va{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class rm extends au{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class xa extends va{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ma extends sf{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class om extends au{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ih extends va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new om}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class am extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Ws=-90,$s=1;class lm extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kn(Ws,$s,e,t);s.layers=this.layers,this.add(s);const r=new Kn(Ws,$s,e,t);r.layers=this.layers,this.add(r);const o=new Kn(Ws,$s,e,t);o.layers=this.layers,this.add(o);const a=new Kn(Ws,$s,e,t);a.layers=this.layers,this.add(a);const c=new Kn(Ws,$s,e,t);c.layers=this.layers,this.add(c);const u=new Kn(Ws,$s,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const u of t)this.remove(u);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,u,l]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(d,h,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class cm extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class um{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function hm(){this._document.hidden===!1&&this.reset()}class Mc extends Zd{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const sh=new nn;class dm{constructor(e,t,i=0,s=1/0){this.ray=new jd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new eu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(e,t=!0,i=[]){return yc(e,this,i,t),i.sort(rh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yc(e[s],this,i,t);return i.sort(rh),i}}function rh(n,e){return n.distance-e.distance}function yc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],e,t,!0)}}class of{static{of.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}}const oh=new W,Co=new W,Xs=new W,qs=new W,tl=new W,fm=new W,pm=new W;class mm{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){oh.subVectors(e,this.start),Co.subVectors(this.end,this.start);const i=Co.dot(Co);if(i===0)return 0;let r=Co.dot(oh)/i;return t&&(r=bt(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=fm,i=pm){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,u=this.end,l=e.end;Xs.subVectors(u,a),qs.subVectors(l,c),tl.subVectors(a,c);const d=Xs.dot(Xs),h=qs.dot(qs),f=qs.dot(tl);if(d<=s&&h<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(d<=s)r=0,o=f/h,o=bt(o,0,1);else{const _=Xs.dot(tl);if(h<=s)o=0,r=bt(-_/d,0,1);else{const v=Xs.dot(qs),m=d*h-v*v;m!==0?r=bt((v*f-_*h)/m,0,1):r=0,o=(v*r+f)/h,o<0?(o=0,r=bt(-_/d,0,1)):o>1&&(o=1,r=bt((v-_)/d,0,1))}}return t.copy(a).addScaledVector(Xs,r),i.copy(c).addScaledVector(qs,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function ah(n,e,t,i){const s=gm(i);switch(t){case Hd:return n*e;case Vd:return n*e/s.components*s.byteLength;case qc:return n*e/s.components*s.byteLength;case ws:return n*e*2/s.components*s.byteLength;case Yc:return n*e*2/s.components*s.byteLength;case Gd:return n*e*3/s.components*s.byteLength;case _i:return n*e*4/s.components*s.byteLength;case Kc:return n*e*4/s.components*s.byteLength;case $o:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Xl:return Math.max(n,16)*Math.max(e,8)/4;case Vl:case $l:return Math.max(n,8)*Math.max(e,8)/2;case ql:case Yl:case Zl:case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kl:case ia:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sa:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(n){switch(n){case ii:case Od:return{byteLength:1,components:1};case Vr:case Bd:case Bn:return{byteLength:2,components:1};case $c:case Xc:return{byteLength:2,components:4};case Ni:case Wc:case Pi:return{byteLength:4,components:1};case kd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function af(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _m(n){const e=new WeakMap;function t(a,c){const u=a.array,l=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,u,l),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,u){const l=c.array,d=c.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,l);else{d.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<d.length;f++){const _=d[h],v=d[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,_=d.length;f<_;f++){const v=d[f];n.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}var vm=`#ifdef USE_ALPHAHASH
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
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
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
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
}`,wt={alphahash_fragment:vm,alphahash_pars_fragment:xm,alphamap_fragment:Mm,alphamap_pars_fragment:ym,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:wm,aomap_pars_fragment:Em,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Rm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:km,color_vertex:zm,common:Hm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:$m,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Km,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:tg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:hg,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:_g,lights_fragment_maps:vg,lights_fragment_end:xg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:wg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:Bg,normal_pars_vertex:kg,normal_vertex:zg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:$g,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:Kg,dithering_fragment:Zg,dithering_pars_fragment:Jg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:t_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:o_,skinnormal_vertex:a_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:u_,tonemapping_pars_fragment:h_,transmission_fragment:d_,transmission_pars_fragment:f_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:__,background_vert:v_,background_frag:x_,backgroundCube_vert:M_,backgroundCube_frag:y_,cube_vert:S_,cube_frag:b_,depth_vert:w_,depth_frag:E_,distance_vert:T_,distance_frag:A_,equirect_vert:C_,equirect_frag:R_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:I_,meshlambert_vert:U_,meshlambert_frag:N_,meshmatcap_vert:F_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:k_,meshphong_vert:z_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:V_,meshtoon_vert:W_,meshtoon_frag:$_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:K_,sprite_vert:Z_,sprite_frag:J_},Ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Zn={basic:{uniforms:Vn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Vn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Vn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Vn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Vn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Vn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Vn([Ge.points,Ge.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Vn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Vn([Ge.common,Ge.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Vn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Vn([Ge.sprite,Ge.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Vn([Ge.common,Ge.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Vn([Ge.lights,Ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Zn.physical={uniforms:Vn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const Ro={r:0,b:0,g:0},j_=new nn,lf=new yt;lf.set(-1,0,0,0,1,0,0,0,1);function Q_(n,e,t,i,s,r){const o=new Ze(0);let a=s===!0?0:1,c,u,l=null,d=0,h=null;function f(b){let L=b.isScene===!0?b.background:null;if(L&&L.isTexture){const w=b.backgroundBlurriness>0;L=e.get(L,w)}return L}function _(b){let L=!1;const w=f(b);w===null?m(o,a):w&&w.isColor&&(m(w,1),L=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,L){const w=f(L);w&&(w.isCubeTexture||w.mapping===ga)?(u===void 0&&(u=new mt(new Xn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:or(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=w,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(L.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(lf),u.material.toneMapped=Ot.getTransfer(w.colorSpace)!==Kt,(l!==w||d!==w.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,l=w,d=w.version,h=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new mt(new Fi(2,2),new mn({name:"BackgroundMaterial",uniforms:or(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(w.colorSpace)!==Kt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(l!==w||d!==w.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=w,d=w.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,L){b.getRGB(Ro,tf(n)),t.buffers.color.setClear(Ro.r,Ro.g,Ro.b,L,r)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,L=1){o.set(b),a=L,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:_,addToRenderList:v,dispose:g}}function ev(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(A,P,G,H,D){let O=!1;const y=d(A,H,G,P);r!==y&&(r=y,u(r.object)),O=f(A,H,G,D),O&&_(A,H,G,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,w(A,P,G,H),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function u(A){return n.bindVertexArray(A)}function l(A){return n.deleteVertexArray(A)}function d(A,P,G,H){const D=H.wireframe===!0;let O=i[P.id];O===void 0&&(O={},i[P.id]=O);const y=A.isInstancedMesh===!0?A.id:0;let F=O[y];F===void 0&&(F={},O[y]=F);let U=F[G.id];U===void 0&&(U={},F[G.id]=U);let V=U[D];return V===void 0&&(V=h(c()),U[D]=V),V}function h(A){const P=[],G=[],H=[];for(let D=0;D<t;D++)P[D]=0,G[D]=0,H[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:H,object:A,attributes:{},index:null}}function f(A,P,G,H){const D=r.attributes,O=P.attributes;let y=0;const F=G.getAttributes();for(const U in F)if(F[U].location>=0){const B=D[U];let le=O[U];if(le===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(le=A.instanceColor)),B===void 0||B.attribute!==le||le&&B.data!==le.data)return!0;y++}return r.attributesNum!==y||r.index!==H}function _(A,P,G,H){const D={},O=P.attributes;let y=0;const F=G.getAttributes();for(const U in F)if(F[U].location>=0){let B=O[U];B===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(B=A.instanceColor));const le={};le.attribute=B,B&&B.data&&(le.data=B.data),D[U]=le,y++}r.attributes=D,r.attributesNum=y,r.index=H}function v(){const A=r.newAttributes;for(let P=0,G=A.length;P<G;P++)A[P]=0}function m(A){g(A,0)}function g(A,P){const G=r.newAttributes,H=r.enabledAttributes,D=r.attributeDivisors;G[A]=1,H[A]===0&&(n.enableVertexAttribArray(A),H[A]=1),D[A]!==P&&(n.vertexAttribDivisor(A,P),D[A]=P)}function b(){const A=r.newAttributes,P=r.enabledAttributes;for(let G=0,H=P.length;G<H;G++)P[G]!==A[G]&&(n.disableVertexAttribArray(G),P[G]=0)}function L(A,P,G,H,D,O,y){y===!0?n.vertexAttribIPointer(A,P,G,D,O):n.vertexAttribPointer(A,P,G,H,D,O)}function w(A,P,G,H){v();const D=H.attributes,O=G.getAttributes(),y=P.defaultAttributeValues;for(const F in O){const U=O[F];if(U.location>=0){let V=D[F];if(V===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){const B=V.normalized,le=V.itemSize,oe=e.get(V);if(oe===void 0)continue;const De=oe.buffer,Be=oe.type,qe=oe.bytesPerElement,X=Be===n.INT||Be===n.UNSIGNED_INT||V.gpuType===Wc;if(V.isInterleavedBufferAttribute){const K=V.data,Ae=K.stride,Ke=V.offset;if(K.isInstancedInterleavedBuffer){for(let ke=0;ke<U.locationSize;ke++)g(U.location+ke,K.meshPerAttribute);A.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ke=0;ke<U.locationSize;ke++)m(U.location+ke);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ke=0;ke<U.locationSize;ke++)L(U.location+ke,le/U.locationSize,Be,B,Ae*qe,(Ke+le/U.locationSize*ke)*qe,X)}else{if(V.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)g(U.location+K,V.meshPerAttribute);A.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<U.locationSize;K++)m(U.location+K);n.bindBuffer(n.ARRAY_BUFFER,De);for(let K=0;K<U.locationSize;K++)L(U.location+K,le/U.locationSize,Be,B,le*qe,le/U.locationSize*K*qe,X)}}else if(y!==void 0){const B=y[F];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(U.location,B);break;case 3:n.vertexAttrib3fv(U.location,B);break;case 4:n.vertexAttrib4fv(U.location,B);break;default:n.vertexAttrib1fv(U.location,B)}}}}b()}function T(){p();for(const A in i){const P=i[A];for(const G in P){const H=P[G];for(const D in H){const O=H[D];for(const y in O)l(O[y].object),delete O[y];delete H[D]}}delete i[A]}}function C(A){if(i[A.id]===void 0)return;const P=i[A.id];for(const G in P){const H=P[G];for(const D in H){const O=H[D];for(const y in O)l(O[y].object),delete O[y];delete H[D]}}delete i[A.id]}function I(A){for(const P in i){const G=i[P];for(const H in G){const D=G[H];if(D[A.id]===void 0)continue;const O=D[A.id];for(const y in O)l(O[y].object),delete O[y];delete D[A.id]}}}function M(A){for(const P in i){const G=i[P],H=A.isInstancedMesh===!0?A.id:0,D=G[H];if(D!==void 0){for(const O in D){const y=D[O];for(const F in y)l(y[F].object),delete y[F];delete D[O]}delete G[H],Object.keys(G).length===0&&delete i[P]}}}function p(){x(),o=!0,r!==s&&(r=s,u(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:p,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function tv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),t.update(u,i,l))}function a(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let h=0;for(let f=0;f<l;f++)h+=u[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==_i&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const M=I===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ii&&I!==Pi&&!M&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=c(u);l!==u&&(xt("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),L=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:L,maxFragmentUniforms:w,maxSamples:T,samples:C}}function iv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new ns,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=l(d,h,0)},this.setState=function(d,h,f){const _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?l(null):u();else{const b=r?0:i,L=b*4;let w=g.clippingState||null;c.value=w,w=l(_,h,L,f);for(let T=0;T!==L;++T)w[T]=t[T];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(d,h,f,_){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,_!==!0||m===null){const g=f+v*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let L=0,w=f;L!==v;++L,w+=4)o.copy(d[L]).applyMatrix4(b,a),o.normal.toArray(m,w),m[w+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const er=4,sv=6,rv=20,ov=256,yr=new Ma,lh=new Ze;let nl=null,il=0,sl=0,rl=!1;const av=new W,ds=new W;class ch{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=av}=r;nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Bn,format:_i,colorSpace:ra,depthBuffer:!1},s=uh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lv(r)),this._blurMaterial=uv(r,e,t),this._ggxMaterial=cv(r,e,t)}return s}_compileMaterial(e){const t=new mt(new dn,e);this._renderer.compile(t,yr)}_sceneToCubeUV(e,t,i,s,r){const c=new Kn(90,1,t,i),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(lh),d.toneMapping=Ui,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new Xn,new hi({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let g=!1;const b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,g=!0):(m.color.copy(lh),g=!0);for(let L=0;L<6;L++){const w=L%3;w===0?(c.up.set(0,u[L],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[L],r.y,r.z)):w===1?(c.up.set(0,0,u[L]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[L],r.z)):(c.up.set(0,u[L],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[L]));const T=this._cubeSize;Ys(s,w*T,L>2?T:0,T,T),d.setRenderTarget(s),g&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===bs||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ys(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,yr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const c=o.uniforms,u=i/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),d=Math.sqrt(u*u-l*l),h=u*1.25,f=d*h,{_lodMax:_}=this,v=this._sizeLods[i],m=3*v*(i>_-er?i-_+er:0),g=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=_-t,Ys(r,m,g,3*v,2*v),s.setRenderTarget(r),s.render(a,yr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-i,Ys(e,m,g,3*v,2*v),s.setRenderTarget(e),s.render(a,yr)}_blur(e,t,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){const o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;const l=this._sizeLods[s],d=3*l*(s>this._lodMax-er?s-this._lodMax+er:0),h=4*(this._cubeSize-l);Ys(t,d,h,3*l,2*l),o.setRenderTarget(t),o.render(c,yr)}}function lv(n){const e=[],t=[];let i=n;const s=n-er+1+sv;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);const a=1/(o-2),c=-a,u=1+a,l=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,h=6,f=3,_=new Float32Array(f*h*d),v=new Float32Array(f*h*d);for(let g=0;g<d;g++){const b=g%3*2/3-1,L=g>2?0:-1,w=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];_.set(w,f*h*g);for(let T=0;T<h;T++){const C=l[T*2]*2-1,I=l[T*2+1]*2-1;g===0?ds.set(1,I,C):g===1?ds.set(-C,1,-I):g===2?ds.set(-C,I,1):g===3?ds.set(-1,I,-C):g===4?ds.set(-C,-1,I):ds.set(C,I,-1),ds.toArray(v,(g*h+T)*f)}}const m=new dn;m.setAttribute("position",new Jn(_,f)),m.setAttribute("outputDirection",new Jn(v,f)),t.push(new mt(m,null)),i>er&&i--}return{lodMeshes:t,sizeLods:e}}function uh(n,e,t){const i=new Dn(n,e,t);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cv(n,e,t){return new mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ov,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function uv(n,e,t){return new mn({name:"SphericalGaussianBlur",defines:{SAMPLES:rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function hh(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function dh(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ya(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class cf extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:Ii});r.uniforms.tEquirect.value=t;const o=new mt(s,r),a=t.minFilter;return t.minFilter===_s&&(t.minFilter=wn),new lm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function hv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===Ra||f===Pa)if(e.has(h)){const _=e.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new cf(_.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",u),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const f=h.mapping,_=f===Ra||f===Pa,v=f===bs||f===sr;if(_||v){let m=t.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new ch(n)),m=_?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const b=h.image;return _&&b&&b.height>0||v&&b&&c(b)?(i===null&&(i=new ch(n)),m=_?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",l),m.texture):null}}}return h}function a(h,f){return f===Ra?h.mapping=bs:f===Pa&&(h.mapping=sr),h}function c(h){let f=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&f++;return f===_}function u(h){const f=h.target;f.removeEventListener("dispose",u);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function l(h){const f=h.target;f.removeEventListener("dispose",l);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function dv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&nr("WebGLRenderer: "+i+" extension not supported."),s}}}function fv(n,e,t,i){const s={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],n.ARRAY_BUFFER)}function u(d){const h=[],f=d.index,_=d.attributes.position;let v=0;if(_===void 0)return;if(f!==null){const b=f.array;v=f.version;for(let L=0,w=b.length;L<w;L+=3){const T=b[L+0],C=b[L+1],I=b[L+2];h.push(T,C,C,I,I,T)}}else{const b=_.array;v=_.version;for(let L=0,w=b.length/3-1;L<w;L+=3){const T=L+0,C=L+1,I=L+2;h.push(T,C,C,I,I,T)}}const m=new(_.count>=65535?Kd:Yd)(h,1);m.version=v;const g=r.get(d);g&&e.remove(g),r.set(d,m)}function l(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&u(d)}else u(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function pv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function u(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),t.update(h,i,f))}function l(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function mv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gv(n,e,t){const i=new WeakMap,s=new tn;function r(o,a,c){const u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let p=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",p)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let L=0;f===!0&&(L=1),_===!0&&(L=2),v===!0&&(L=3);let w=a.attributes.position.count*L,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const C=new Float32Array(w*T*4*d),I=new Xd(C,w,T,d);I.type=Pi,I.needsUpdate=!0;const M=L*4;for(let x=0;x<d;x++){const A=m[x],P=g[x],G=b[x],H=w*T*4*x;for(let D=0;D<A.count;D++){const O=D*M;f===!0&&(s.fromBufferAttribute(A,D),C[H+O+0]=s.x,C[H+O+1]=s.y,C[H+O+2]=s.z,C[H+O+3]=0),_===!0&&(s.fromBufferAttribute(P,D),C[H+O+4]=s.x,C[H+O+5]=s.y,C[H+O+6]=s.z,C[H+O+7]=0),v===!0&&(s.fromBufferAttribute(G,D),C[H+O+8]=s.x,C[H+O+9]=s.y,C[H+O+10]=s.z,C[H+O+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:I,size:new ot(w,T)},i.set(a,h),a.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];const _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function _v(n,e,t,i,s){let r=new WeakMap;function o(u){const l=s.render.frame,d=u.geometry,h=e.get(u,d);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function c(u){const l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const vv={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function xv(n,e,t,i,s,r){const o=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const u=new dn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const l=new nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(u,l),h=new Ma(-1,1,1,-1,0,1);let f=null,_=null,v=!1,m,g=null,b=[],L=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),c!==null&&c.setSize(w,T);for(let C=0;C<b.length;C++){const I=b[C];I.setSize&&I.setSize(w,T)}},this.setEffects=function(w){b=w,L=b.length>0&&b[0].isRenderPass===!0;const T=o.width,C=o.height;b.length>0&&a===null&&(a=new Dn(T,C,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(T,C,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<b.length;I++){const M=b[I];M.setSize&&M.setSize(T,C)}},this.begin=function(w,T){if(v||w.toneMapping===Ui&&b.length===0)return!1;if(g=T,T!==null){const C=T.width,I=T.height;(o.width!==C||o.height!==I)&&this.setSize(C,I)}return L===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return L},this.end=function(w,T){w.toneMapping=m,v=!0;let C=o,I=a;for(let M=0;M<b.length;M++){const p=b[M];p.enabled!==!1&&(p.render(w,I,C,T),p.needsSwap!==!1&&(C=I,I=I===a?c:a))}if(f!==w.outputColorSpace||_!==w.toneMapping){f=w.outputColorSpace,_=w.toneMapping,l.defines={},Ot.getTransfer(f)===Kt&&(l.defines.SRGB_TRANSFER="");const M=vv[_];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(g),w.render(d,h),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),l.dispose()}}const uf=new kn,Sc=new qr(1,1),hf=new Xd,df=new D0,ff=new Qd,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function ur(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sa(n,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function wv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;_h.set(i),n.uniformMatrix2fv(this.addr,!1,_h),xn(t,i)}}function Ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;gh.set(i),n.uniformMatrix3fv(this.addr,!1,gh),xn(t,i)}}function Tv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;mh.set(i),n.uniformMatrix4fv(this.addr,!1,mh),xn(t,i)}}function Av(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function Pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function Lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Nv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sc.compareFunction=t.isReversedDepthBuffer()?Jc:Zc,r=Sc):r=uf,t.setTexture2D(e||r,s)}function Fv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||df,s)}function Ov(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ff,s)}function Bv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hf,s)}function kv(n){switch(n){case 5126:return Mv;case 35664:return yv;case 35665:return Sv;case 35666:return bv;case 35674:return wv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Iv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function zv(n,e){n.uniform1fv(this.addr,e)}function Hv(n,e){const t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Gv(n,e){const t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){const t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Wv(n,e){const t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $v(n,e){const t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xv(n,e){const t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qv(n,e){n.uniform1iv(this.addr,e)}function Yv(n,e){n.uniform2iv(this.addr,e)}function Kv(n,e){n.uniform3iv(this.addr,e)}function Zv(n,e){n.uniform4iv(this.addr,e)}function Jv(n,e){n.uniform1uiv(this.addr,e)}function jv(n,e){n.uniform2uiv(this.addr,e)}function Qv(n,e){n.uniform3uiv(this.addr,e)}function ex(n,e){n.uniform4uiv(this.addr,e)}function tx(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Sc:o=uf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function nx(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||df,r[o])}function ix(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ff,r[o])}function sx(n,e,t){const i=this.cache,s=e.length,r=Sa(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hf,r[o])}function rx(n){switch(n){case 5126:return zv;case 35664:return Hv;case 35665:return Gv;case 35666:return Vv;case 35674:return Wv;case 35675:return $v;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return jv;case 36295:return Qv;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ox{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}}class ax{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}}class lx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function vh(n,e){n.seq.push(e),n.map[e.id]=e}function cx(n,e,t){const i=n.name,s=i.length;for(ol.lastIndex=0;;){const r=ol.exec(i),o=ol.lastIndex;let a=r[1];const c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){vh(t,u===void 0?new ox(a,n,e):new ax(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new lx(a),vh(t,d)),t=d}}}class Ko{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);cx(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function xh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ux=37297;let hx=0;function dx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Mh=new yt;function fx(n){Ot._getMatrix(Mh,Ot.workingColorSpace,n);const e=`mat3( ${Mh.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case oa:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(e),a)}else return r}function px(n,e){const t=fx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const mx={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[ma]:"ACESFilmic",[Gc]:"AgX",[Vc]:"Neutral",[Hc]:"Custom"};function gx(n,e){const t=mx[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Po=new W;function _x(){Ot.getLuminanceCoefficients(Po);const n=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function xx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Dr(n){return n!==""}function Sh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(n){return n.replace(yx,bx)}const Sx=new Map;function bx(n,e){let t=wt[e];if(t===void 0){const i=Sx.get(e);if(i!==void 0)t=wt[i],xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return bc(t)}const wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(n){return n.replace(wx,Ex)}function Ex(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Tx={[Ur]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Ax(n){return Tx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cx={[bs]:"ENVMAP_TYPE_CUBE",[sr]:"ENVMAP_TYPE_CUBE",[ga]:"ENVMAP_TYPE_CUBE_UV"};function Rx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Cx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Px={[sr]:"ENVMAP_MODE_REFRACTION"};function Lx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Dx={[Nd]:"ENVMAP_BLENDING_MULTIPLY",[Kp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function Ix(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ux(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Nx(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Ax(t),u=Rx(t),l=Lx(t),d=Ix(t),h=Ux(t),f=vx(t),_=xx(r),v=s.createProgram();let m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Dr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Dr).join(`
`),g.length>0&&(g+=`
`)):(m=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),g=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?wt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,px("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),o=bc(o),o=Sh(o,t),o=bh(o,t),a=bc(a),a=Sh(a,t),a=bh(a,t),o=wh(o),a=wh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=b+m+o,w=b+g+a,T=xh(s,s.VERTEX_SHADER,L),C=xh(s,s.FRAGMENT_SHADER,w);s.attachShader(v,T),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(A){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(C)||"",D=P.trim(),O=G.trim(),y=H.trim();let F=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,C);else{const V=yh(s,T,"vertex"),B=yh(s,C,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+V+`
`+B)}else D!==""?xt("WebGLProgram: Program Info Log:",D):(O===""||y==="")&&(U=!1);U&&(A.diagnostics={runnable:F,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:y,prefix:g}})}s.deleteShader(T),s.deleteShader(C),M=new Ko(s,v),p=Mx(s,v)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let p;this.getAttributes=function(){return p===void 0&&I(this),p};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,ux)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=C,this}let Fx=0;class Ox{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Bx(e),t.set(e,i)),i}}class Bx{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}}function kx(n){return n===ws||n===ia||n===sa}function zx(n,e,t,i,s,r){const o=new eu,a=new Ox,c=new Set,u=[],l=new Map,d=i.logarithmicDepthBuffer;let h=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function v(M,p,x,A,P,G){const H=A.fog,D=P.geometry,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=e.get(M.envMap||O,y),U=F&&F.mapping===ga?F.image.height:null,V=f[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&xt("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=B!==void 0?B.length:0;let oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let De,Be,qe,X;if(V){const Vt=Zn[V];De=Vt.vertexShader,Be=Vt.fragmentShader}else{De=M.vertexShader,Be=M.fragmentShader;const Vt=a.getVertexShaderStage(M),Ct=a.getFragmentShaderStage(M);a.update(M,Vt,Ct),qe=Vt.id,X=Ct.id}const K=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ke=P.isInstancedMesh===!0,ke=P.isBatchedMesh===!0,pt=!!M.map,$t=!!M.matcap,st=!!F,Et=!!M.aoMap,Ut=!!M.lightMap,St=!!M.bumpMap&&M.wireframe===!1,Yt=!!M.normalMap,zt=!!M.displacementMap,an=!!M.emissiveMap,Xt=!!M.metalnessMap,rn=!!M.roughnessMap,Z=M.anisotropy>0,Lt=M.clearcoat>0,Dt=M.dispersion>0,k=M.retroreflectivity>0,S=M.iridescence>0,te=M.sheen>0,se=M.transmission>0,fe=Z&&!!M.anisotropyMap,Te=Lt&&!!M.clearcoatMap,Ne=Lt&&!!M.clearcoatNormalMap,de=Lt&&!!M.clearcoatRoughnessMap,ue=S&&!!M.iridescenceMap,Ie=S&&!!M.iridescenceThicknessMap,et=te&&!!M.sheenColorMap,Ce=te&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,at=!!M.specularColorMap,ht=!!M.specularIntensityMap,gt=se&&!!M.transmissionMap,J=se&&!!M.thicknessMap,Fe=!!M.gradientMap,me=!!M.alphaMap,ze=M.alphaTest>0,Ve=!!M.alphaHash,xe=!!M.extensions;let Je=Ui;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Je=n.toneMapping);const Qe={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:Be,defines:M.defines,customVertexShaderID:qe,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:ke,batchingColor:ke&&P._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&P.instanceColor!==null,instancingMorph:Ke&&P.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:pt,matcap:$t,envMap:st,envMapMode:st&&F.mapping,envMapCubeUVHeight:U,aoMap:Et,lightMap:Ut,bumpMap:St,normalMap:Yt,displacementMap:zt,emissiveMap:an,normalMapObjectSpace:Yt&&M.normalMapType===Qp,normalMapTangentSpace:Yt&&M.normalMapType===xc,packedNormalMap:Yt&&M.normalMapType===xc&&kx(M.normalMap.format),metalnessMap:Xt,roughnessMap:rn,anisotropy:Z,anisotropyMap:fe,clearcoat:Lt,clearcoatMap:Te,clearcoatNormalMap:Ne,clearcoatRoughnessMap:de,dispersion:Dt,retroreflection:k,iridescence:S,iridescenceMap:ue,iridescenceThicknessMap:Ie,sheen:te,sheenColorMap:et,sheenRoughnessMap:Ce,specularMap:Ue,specularColorMap:at,specularIntensityMap:ht,transmission:se,transmissionMap:gt,thicknessMap:J,gradientMap:Fe,opaque:M.transparent===!1&&M.blending===Nr&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:ze,alphaHash:Ve,combine:M.combine,mapUv:pt&&_(M.map.channel),aoMapUv:Et&&_(M.aoMap.channel),lightMapUv:Ut&&_(M.lightMap.channel),bumpMapUv:St&&_(M.bumpMap.channel),normalMapUv:Yt&&_(M.normalMap.channel),displacementMapUv:zt&&_(M.displacementMap.channel),emissiveMapUv:an&&_(M.emissiveMap.channel),metalnessMapUv:Xt&&_(M.metalnessMap.channel),roughnessMapUv:rn&&_(M.roughnessMap.channel),anisotropyMapUv:fe&&_(M.anisotropyMap.channel),clearcoatMapUv:Te&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:et&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(M.sheenRoughnessMap.channel),specularMapUv:Ue&&_(M.specularMap.channel),specularColorMapUv:at&&_(M.specularColorMap.channel),specularIntensityMapUv:ht&&_(M.specularIntensityMap.channel),transmissionMapUv:gt&&_(M.transmissionMap.channel),thicknessMapUv:J&&_(M.thicknessMap.channel),alphaMapUv:me&&_(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Yt||Z),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(pt||me),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Yt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:oe,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:pt&&M.map.isVideoTexture===!0&&Ot.getTransfer(M.map.colorSpace)===Kt,decodeVideoTextureEmissive:an&&M.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(M.emissiveMap.colorSpace)===Kt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ci,flipSided:M.side===jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function m(M){const p=[];if(M.shaderID?p.push(M.shaderID):(p.push(M.customVertexShaderID),p.push(M.customFragmentShaderID)),M.defines!==void 0)for(const x in M.defines)p.push(x),p.push(M.defines[x]);return M.isRawShaderMaterial===!1&&(g(p,M),b(p,M),p.push(n.outputColorSpace)),p.push(M.customProgramCacheKey),p.join()}function g(M,p){M.push(p.precision),M.push(p.outputColorSpace),M.push(p.envMapMode),M.push(p.envMapCubeUVHeight),M.push(p.mapUv),M.push(p.alphaMapUv),M.push(p.lightMapUv),M.push(p.aoMapUv),M.push(p.bumpMapUv),M.push(p.normalMapUv),M.push(p.displacementMapUv),M.push(p.emissiveMapUv),M.push(p.metalnessMapUv),M.push(p.roughnessMapUv),M.push(p.anisotropyMapUv),M.push(p.clearcoatMapUv),M.push(p.clearcoatNormalMapUv),M.push(p.clearcoatRoughnessMapUv),M.push(p.iridescenceMapUv),M.push(p.iridescenceThicknessMapUv),M.push(p.sheenColorMapUv),M.push(p.sheenRoughnessMapUv),M.push(p.specularMapUv),M.push(p.specularColorMapUv),M.push(p.specularIntensityMapUv),M.push(p.transmissionMapUv),M.push(p.thicknessMapUv),M.push(p.combine),M.push(p.fogExp2),M.push(p.sizeAttenuation),M.push(p.morphTargetsCount),M.push(p.morphAttributeCount),M.push(p.numSunLights),M.push(p.numDirLights),M.push(p.numPointLights),M.push(p.numSpotLights),M.push(p.numSpotLightMaps),M.push(p.numHemiLights),M.push(p.numRectAreaLights),M.push(p.numSunLightShadows),M.push(p.numDirLightShadows),M.push(p.numPointLightShadows),M.push(p.numSpotLightShadows),M.push(p.numSpotLightShadowsWithMaps),M.push(p.numLightProbes),M.push(p.shadowMapType),M.push(p.toneMapping),M.push(p.numClippingPlanes),M.push(p.numClipIntersection),M.push(p.depthPacking)}function b(M,p){o.disableAll(),p.instancing&&o.enable(0),p.instancingColor&&o.enable(1),p.instancingMorph&&o.enable(2),p.matcap&&o.enable(3),p.envMap&&o.enable(4),p.normalMapObjectSpace&&o.enable(5),p.normalMapTangentSpace&&o.enable(6),p.clearcoat&&o.enable(7),p.iridescence&&o.enable(8),p.alphaTest&&o.enable(9),p.vertexColors&&o.enable(10),p.vertexAlphas&&o.enable(11),p.vertexUv1s&&o.enable(12),p.vertexUv2s&&o.enable(13),p.vertexUv3s&&o.enable(14),p.vertexTangents&&o.enable(15),p.anisotropy&&o.enable(16),p.alphaHash&&o.enable(17),p.batching&&o.enable(18),p.dispersion&&o.enable(19),p.retroreflection&&o.enable(24),p.batchingColor&&o.enable(20),p.gradientMap&&o.enable(21),p.packedNormalMap&&o.enable(22),p.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),p.fog&&o.enable(0),p.useFog&&o.enable(1),p.flatShading&&o.enable(2),p.logarithmicDepthBuffer&&o.enable(3),p.reversedDepthBuffer&&o.enable(4),p.skinning&&o.enable(5),p.morphTargets&&o.enable(6),p.morphNormals&&o.enable(7),p.morphColors&&o.enable(8),p.premultipliedAlpha&&o.enable(9),p.shadowMapEnabled&&o.enable(10),p.doubleSided&&o.enable(11),p.flipSided&&o.enable(12),p.useDepthPacking&&o.enable(13),p.dithering&&o.enable(14),p.transmission&&o.enable(15),p.sheen&&o.enable(16),p.opaque&&o.enable(17),p.pointsUvs&&o.enable(18),p.decodeVideoTexture&&o.enable(19),p.decodeVideoTextureEmissive&&o.enable(20),p.alphaToCoverage&&o.enable(21),p.numLightProbeGrids>0&&o.enable(22),p.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function L(M){const p=f[M.type];let x;if(p){const A=Zn[p];x=Es.clone(A.uniforms)}else x=M.uniforms;return x}function w(M,p){let x=l.get(p);return x!==void 0?++x.usedTimes:(x=new Nx(n,p,M,s),u.push(x),l.set(p,x)),x}function T(M){if(--M.usedTimes===0){const p=u.indexOf(M);u[p]=u[u.length-1],u.pop(),l.delete(M.cacheKey),M.destroy()}}function C(M){a.remove(M)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:L,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:I}}function Hx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Th(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ah(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,_,v,m,g){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:f,material:_,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},n[e]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=_,b.materialVariant=o(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=m,b.group=g),e++,b}function c(h,f,_,v,m,g,b){b.reversedDepth===!0&&(m=-m);const L=a(h,f,_,v,m,g);_.transmission>0?i.push(L):_.transparent===!0?s.push(L):t.push(L)}function u(h,f,_,v,m,g){const b=a(h,f,_,v,m,g);_.transmission>0?i.unshift(b):_.transparent===!0?s.unshift(b):t.unshift(b)}function l(h,f){t.length>1&&t.sort(h||Gx),i.length>1&&i.sort(f||Th),s.length>1&&s.sort(f||Th)}function d(){for(let h=e,f=n.length;h<f;h++){const _=n[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:d,sort:l}}function Vx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Ah,n.set(i,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ze};break;case"SpotLight":t={position:new W,direction:new W,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function $x(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Xx=0;function qx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yx(n){const e=new Wx,t=$x(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);const s=new W,r=new nn,o=new nn;function a(u){let l=0,d=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,_=0,v=0,m=0,g=0,b=0,L=0,w=0,T=0,C=0,I=0,M=0,p=0,x=0;u.sort(qx);for(let P=0,G=u.length;P<G;P++){const H=u[P],D=H.color,O=H.intensity,y=H.distance;let F=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ws?F=H.shadow.map.texture:F=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)l+=D.r*O,d+=D.g*O,h+=D.b*O;else if(H.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(H.sh.coefficients[U],O);x++}else if(H.isSunLight){const U=e.get(H);if(U.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const V=H.shadow,B=t.get(H);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=B,i.sunShadowMap[_]=F;const le=V.getViewportCount();for(let oe=0;oe<le;oe++)i.sunShadowMatrix[v+oe]=V.getMatrix(oe),i.sunShadowCascade[v+oe]=V._cascadeData[oe];v+=le,_++}i.sun[f]=U,f++}else if(H.isDirectionalLight){const U=e.get(H);if(U.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const V=H.shadow,B=t.get(H);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=H.shadow.matrix,T++}i.directional[m]=U,m++}else if(H.isSpotLight){const U=e.get(H);U.position.setFromMatrixPosition(H.matrixWorld),U.color.copy(D).multiplyScalar(O),U.distance=y,U.coneCos=Math.cos(H.angle),U.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),U.decay=H.decay,i.spot[b]=U;const V=H.shadow;if(H.map&&(i.spotLightMap[M]=H.map,M++,V.updateMatrices(H),H.castShadow&&p++),i.spotLightMatrix[b]=V.matrix,H.castShadow){const B=t.get(H);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[b]=B,i.spotShadowMap[b]=F,I++}b++}else if(H.isRectAreaLight){const U=e.get(H);U.color.copy(D).multiplyScalar(O),U.halfWidth.set(H.width*.5,0,0),U.halfHeight.set(0,H.height*.5,0),i.rectArea[L]=U,L++}else if(H.isPointLight){const U=e.get(H);if(U.color.copy(H.color).multiplyScalar(H.intensity),U.distance=H.distance,U.decay=H.decay,H.castShadow){const V=H.shadow,B=t.get(H);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=H.shadow.matrix,C++}i.point[g]=U,g++}else if(H.isHemisphereLight){const U=e.get(H);U.skyColor.copy(H.color).multiplyScalar(O),U.groundColor.copy(H.groundColor).multiplyScalar(O),i.hemi[w]=U,w++}}L>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=h;const A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==L||A.hemiLength!==w||A.numSunShadows!==_||A.numDirectionalShadows!==T||A.numPointShadows!==C||A.numSpotShadows!==I||A.numSpotMaps!==M||A.numLightProbes!==x)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=L,i.point.length=g,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+M-p,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=p,i.numLightProbes=x,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=b,A.rectAreaLength=L,A.hemiLength=w,A.numSunShadows=_,A.numDirectionalShadows=T,A.numPointShadows=C,A.numSpotShadows=I,A.numSpotMaps=M,A.numLightProbes=x,i.version=Xx++)}function c(u,l){let d=0,h=0,f=0,_=0,v=0,m=0;const g=l.matrixWorldInverse;for(let b=0,L=u.length;b<L;b++){const w=u[b];if(w.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),d++}else if(w.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(w.isSpotLight){const T=i.spot[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),_++}else if(w.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function Ch(n){const e=new Yx(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function o(h){t.push(h)}function a(h){i.push(h)}function c(h){s.push(h)}function u(){e.setup(t)}function l(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:l,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function Kx(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ch(n),e.set(s,[a])):r>=o.length?(a=new Ch(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,jx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Qx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Rh=new nn,Sr=new W,al=new W;function e1(n,e,t){let i=new tu;const s=new ot,r=new ot,o=new tn,a=new tm,c=new nm,u={},l=t.maxTextureSize,d={[Ss]:jn,[jn]:Ss,[ci]:ci},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const _=new dn;_.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new mt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let g=this.type;this.render=function(C,I,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Pp&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);const p=n.getRenderTarget(),x=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ii),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const G=g!==this.type;G&&I.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(D=>D.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,D=C.length;H<D;H++){const O=C[H],y=O.shadow;if(y===void 0){xt("WebGLShadowMap:",O,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;s.copy(y.mapSize);const F=y.getFrameExtents();s.multiply(F),r.copy(y.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/F.x),s.x=r.x*F.x,y.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/F.y),s.y=r.y*F.y,y.mapSize.y=r.y));const U=n.state.buffers.depth.getReversed();if(y.camera._reversedDepth=U,y.map===null||G===!0){if(y.map!==null&&(y.map.depthTexture!==null&&(y.map.depthTexture.dispose(),y.map.depthTexture=null),y.map.dispose()),this.type===Lr){if(O.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}y.map=new Dn(s.x,s.y,{format:ws,type:Bn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),y.map.texture.name=O.name+".shadowMap",y.map.depthTexture=new qr(s.x,s.y,Pi),y.map.depthTexture.name=O.name+".shadowMapDepth",y.map.depthTexture.format=qi,y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=Ln,y.map.depthTexture.magFilter=Ln}else O.isPointLight?(y.map=new cf(s.x),y.map.depthTexture=new Z0(s.x,Ni)):(y.map=new Dn(s.x,s.y),y.map.depthTexture=new qr(s.x,s.y,Ni)),y.map.depthTexture.name=O.name+".shadowMap",y.map.depthTexture.format=qi,this.type===Ur?(y.map.depthTexture.compareFunction=U?Jc:Zc,y.map.depthTexture.minFilter=wn,y.map.depthTexture.magFilter=wn):(y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=Ln,y.map.depthTexture.magFilter=Ln);y.camera.updateProjectionMatrix()}y.map.isWebGLCubeRenderTarget!==!0&&(y.map.width!==s.x||y.map.height!==s.y)&&y.map.setSize(s.x,s.y);const V=y.map.isWebGLCubeRenderTarget?6:y.getViewportCount();O.isPointLight!==!0&&y.updateMatrices(O,M);for(let B=0;B<V;B++){const le=y.getCamera(B);if(O.isPointLight){const oe=y.camera,De=y.matrix,Be=O.distance||oe.far;Be!==oe.far&&(oe.far=Be,oe.updateProjectionMatrix()),Sr.setFromMatrixPosition(O.matrixWorld),oe.position.copy(Sr),al.copy(oe.position),al.add(jx[B]),oe.up.copy(Qx[B]),oe.lookAt(al),oe.updateMatrixWorld(),De.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Rh.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),y._frustum.setFromProjectionMatrix(Rh,oe.coordinateSystem,oe.reversedDepth)}if(y.map.isWebGLCubeRenderTarget)n.setRenderTarget(y.map,B),n.clear();else{B===0&&(n.setRenderTarget(y.map),n.clear());const oe=y.getViewport(B);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),P.viewport(o)}i=y.getFrustum(B),w(I,M,le,O,this.type)}y.isPointLightShadow!==!0&&this.type===Lr&&b(y,M),y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(p,x,A)};function b(C,I){const M=e.update(v);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Dn(s.x,s.y,{format:ws,type:Bn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,M,h,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,M,f,v,null)}function L(C,I,M,p){let x=null;const A=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)x=A;else if(x=M.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const P=x.uuid,G=I.uuid;let H=u[P];H===void 0&&(H={},u[P]=H);let D=H[G];D===void 0&&(D=x.clone(),H[G]=D,I.addEventListener("dispose",T)),x=D}if(x.visible=I.visible,x.wireframe=I.wireframe,p===Lr?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:d[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,M.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=n.properties.get(x);P.light=M}return x}function w(C,I,M,p,x){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Lr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);const G=e.update(C),H=C.material;if(Array.isArray(H)){const D=G.groups;for(let O=0,y=D.length;O<y;O++){const F=D[O],U=H[F.materialIndex];if(U&&U.visible){const V=L(C,U,p,x);C.onBeforeShadow(n,C,I,M,G,V,F),n.renderBufferDirect(M,null,G,V,C,F),C.onAfterShadow(n,C,I,M,G,V,F)}}}else if(H.visible){const D=L(C,H,p,x);C.onBeforeShadow(n,C,I,M,G,D,null),n.renderBufferDirect(M,null,G,D,C,null),C.onAfterShadow(n,C,I,M,G,D,null)}}const P=C.children;for(let G=0,H=P.length;G<H;G++)w(P[G],I,M,p,x)}function T(C){C.target.removeEventListener("dispose",T);for(const M in u){const p=u[M],x=C.target.uuid;x in p&&(p[x].dispose(),delete p[x])}}}function t1(n,e){function t(){let J=!1;const Fe=new tn;let me=null;const ze=new tn(0,0,0,0);return{setMask:function(Ve){me!==Ve&&!J&&(n.colorMask(Ve,Ve,Ve,Ve),me=Ve)},setLocked:function(Ve){J=Ve},setClear:function(Ve,xe,Je,Qe,Vt){Vt===!0&&(Ve*=Qe,xe*=Qe,Je*=Qe),Fe.set(Ve,xe,Je,Qe),ze.equals(Fe)===!1&&(n.clearColor(Ve,xe,Je,Qe),ze.copy(Fe))},reset:function(){J=!1,me=null,ze.set(-1,0,0,0)}}}function i(){let J=!1,Fe=!1,me=null,ze=null,Ve=null;return{setReversed:function(xe){if(Fe!==xe){const Je=e.get("EXT_clip_control");xe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Fe=xe;const Qe=Ve;Ve=null,this.setClear(Qe)}},getReversed:function(){return Fe},setTest:function(xe){xe?K(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(xe){me!==xe&&!J&&(n.depthMask(xe),me=xe)},setFunc:function(xe){if(Fe&&(xe=u0[xe]),ze!==xe){switch(xe){case Nl:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=xe}},setLocked:function(xe){J=xe},setClear:function(xe){Ve!==xe&&(Ve=xe,Fe&&(xe=1-xe),n.clearDepth(xe))},reset:function(){J=!1,me=null,ze=null,Ve=null,Fe=!1}}}function s(){let J=!1,Fe=null,me=null,ze=null,Ve=null,xe=null,Je=null,Qe=null,Vt=null;return{setTest:function(Ct){J||(Ct?K(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Ct){Fe!==Ct&&!J&&(n.stencilMask(Ct),Fe=Ct)},setFunc:function(Ct,Mn,En){(me!==Ct||ze!==Mn||Ve!==En)&&(n.stencilFunc(Ct,Mn,En),me=Ct,ze=Mn,Ve=En)},setOp:function(Ct,Mn,En){(xe!==Ct||Je!==Mn||Qe!==En)&&(n.stencilOp(Ct,Mn,En),xe=Ct,Je=Mn,Qe=En)},setLocked:function(Ct){J=Ct},setClear:function(Ct){Vt!==Ct&&(n.clearStencil(Ct),Vt=Ct)},reset:function(){J=!1,Fe=null,me=null,ze=null,Ve=null,xe=null,Je=null,Qe=null,Vt=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,u=new WeakMap;let l={},d={},h={},f=new WeakMap,_=[],v=null,m=!1,g=null,b=null,L=null,w=null,T=null,C=null,I=null,M=new Ze(0,0,0),p=0,x=!1,A=null,P=null,G=null,H=null,D=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let y=!1,F=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),y=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),y=F>=2);let V=null,B={};const le=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),De=new tn().fromArray(le),Be=new tn().fromArray(oe);function qe(J,Fe,me,ze){const Ve=new Uint8Array(4),xe=n.createTexture();n.bindTexture(J,xe),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<me;Je++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(Fe,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(Fe+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return xe}const X={};X[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Gr),St(!1),Yt(Cu),K(n.CULL_FACE),Et(Ii);function K(J){l[J]!==!0&&(n.enable(J),l[J]=!0)}function Ae(J){l[J]!==!1&&(n.disable(J),l[J]=!1)}function Ke(J,Fe){return h[J]!==Fe?(n.bindFramebuffer(J,Fe),h[J]=Fe,J===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Fe),J===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Fe),!0):!1}function ke(J,Fe){let me=_,ze=!1;if(J){me=f.get(Fe),me===void 0&&(me=[],f.set(Fe,me));const Ve=J.textures;if(me.length!==Ve.length||me[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Je=Ve.length;xe<Je;xe++)me[xe]=n.COLOR_ATTACHMENT0+xe;me.length=Ve.length,ze=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,ze=!0);ze&&n.drawBuffers(me)}function pt(J){return v!==J?(n.useProgram(J),v=J,!0):!1}const $t={[js]:n.FUNC_ADD,[Dp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};$t[Up]=n.MIN,$t[Np]=n.MAX;const st={[Fp]:n.ZERO,[Op]:n.ONE,[Bp]:n.SRC_COLOR,[Id]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[zp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[Ud]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(J,Fe,me,ze,Ve,xe,Je,Qe,Vt,Ct){if(J===Ii){m===!0&&(Ae(n.BLEND),m=!1);return}if(m===!1&&(K(n.BLEND),m=!0),J!==Lp){if(J!==g||Ct!==x){if((b!==js||T!==js)&&(n.blendEquation(n.FUNC_ADD),b=js,T=js),Ct)switch(J){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",J);break}else switch(J){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",J);break}L=null,w=null,C=null,I=null,M.set(0,0,0),p=0,g=J,x=Ct}return}Ve=Ve||Fe,xe=xe||me,Je=Je||ze,(Fe!==b||Ve!==T)&&(n.blendEquationSeparate($t[Fe],$t[Ve]),b=Fe,T=Ve),(me!==L||ze!==w||xe!==C||Je!==I)&&(n.blendFuncSeparate(st[me],st[ze],st[xe],st[Je]),L=me,w=ze,C=xe,I=Je),(Qe.equals(M)===!1||Vt!==p)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Vt),M.copy(Qe),p=Vt),g=J,x=!1}function Ut(J,Fe){J.side===ci?Ae(n.CULL_FACE):K(n.CULL_FACE);let me=J.side===jn;Fe&&(me=!me),St(me),J.blending===Nr&&J.transparent===!1?Et(Ii):Et(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);const ze=J.stencilWrite;a.setTest(ze),ze&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),an(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(J){A!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),A=J)}function Yt(J){J!==Cp?(K(n.CULL_FACE),J!==P&&(J===Cu?n.cullFace(n.BACK):J===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),P=J}function zt(J){J!==G&&(y&&n.lineWidth(J),G=J)}function an(J,Fe,me){J?(K(n.POLYGON_OFFSET_FILL),(H!==Fe||D!==me)&&(H=Fe,D=me,o.getReversed()&&(Fe=-Fe),n.polygonOffset(Fe,me))):Ae(n.POLYGON_OFFSET_FILL)}function Xt(J){J?K(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function rn(J){J===void 0&&(J=n.TEXTURE0+O-1),V!==J&&(n.activeTexture(J),V=J)}function Z(J,Fe,me){me===void 0&&(V===null?me=n.TEXTURE0+O-1:me=V);let ze=B[me];ze===void 0&&(ze={type:void 0,texture:void 0},B[me]=ze),(ze.type!==J||ze.texture!==Fe)&&(V!==me&&(n.activeTexture(me),V=me),n.bindTexture(J,Fe||X[J]),ze.type=J,ze.texture=Fe)}function Lt(){const J=B[V];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(J){Gt("WebGLState:",J)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(J){Gt("WebGLState:",J)}}function S(){try{n.texSubImage2D(...arguments)}catch(J){Gt("WebGLState:",J)}}function te(){try{n.texSubImage3D(...arguments)}catch(J){Gt("WebGLState:",J)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(J){Gt("WebGLState:",J)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(J){Gt("WebGLState:",J)}}function Te(){try{n.texStorage2D(...arguments)}catch(J){Gt("WebGLState:",J)}}function Ne(){try{n.texStorage3D(...arguments)}catch(J){Gt("WebGLState:",J)}}function de(){try{n.texImage2D(...arguments)}catch(J){Gt("WebGLState:",J)}}function ue(){try{n.texImage3D(...arguments)}catch(J){Gt("WebGLState:",J)}}function Ie(J){return d[J]!==void 0?d[J]:n.getParameter(J)}function et(J,Fe){d[J]!==Fe&&(n.pixelStorei(J,Fe),d[J]=Fe)}function Ce(J){De.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),De.copy(J))}function Ue(J){Be.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),Be.copy(J))}function at(J,Fe){let me=u.get(Fe);me===void 0&&(me=new WeakMap,u.set(Fe,me));let ze=me.get(J);ze===void 0&&(ze=n.getUniformBlockIndex(Fe,J.name),me.set(J,ze))}function ht(J,Fe){const ze=u.get(Fe).get(J);c.get(Fe)!==ze&&(n.uniformBlockBinding(Fe,ze,J.__bindingPointIndex),c.set(Fe,ze))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},d={},V=null,B={},h={},f=new WeakMap,_=[],v=null,m=!1,g=null,b=null,L=null,w=null,T=null,C=null,I=null,M=new Ze(0,0,0),p=0,x=!1,A=null,P=null,G=null,H=null,D=null,De.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:Ae,bindFramebuffer:Ke,drawBuffers:ke,useProgram:pt,setBlending:Et,setMaterial:Ut,setFlipSided:St,setCullFace:Yt,setLineWidth:zt,setPolygonOffset:an,setScissorTest:Xt,activeTexture:rn,bindTexture:Z,unbindTexture:Lt,compressedTexImage2D:Dt,compressedTexImage3D:k,texImage2D:de,texImage3D:ue,pixelStorei:et,getParameter:Ie,updateUBOMapping:at,uniformBlockBinding:ht,texStorage2D:Te,texStorage3D:Ne,texSubImage2D:S,texSubImage3D:te,compressedTexSubImage2D:se,compressedTexSubImage3D:fe,scissor:Ce,viewport:Ue,reset:gt}}function n1(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ot,l=new WeakMap,d=new Set;let h;const f=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,S){return _?new OffscreenCanvas(k,S):aa("canvas")}function m(k,S,te){let se=1;const fe=Dt(k);if((fe.width>te||fe.height>te)&&(se=te/Math.max(fe.width,fe.height)),se<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Te=Math.floor(se*fe.width),Ne=Math.floor(se*fe.height);h===void 0&&(h=v(Te,Ne));const de=S?v(Te,Ne):h;return de.width=Te,de.height=Ne,de.getContext("2d").drawImage(k,0,0,Te,Ne),xt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Te+"x"+Ne+")."),de}else return"data"in k&&xt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),k;return k}function g(k){return k.generateMipmaps}function b(k){n.generateMipmap(k)}function L(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(k,S,te,se,fe,Te=!1){if(k!==null){if(n[k]!==void 0)return n[k];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ne;se&&(Ne=e.get("EXT_texture_norm16"),Ne||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=S;if(S===n.RED&&(te===n.FLOAT&&(de=n.R32F),te===n.HALF_FLOAT&&(de=n.R16F),te===n.UNSIGNED_BYTE&&(de=n.R8),te===n.UNSIGNED_SHORT&&Ne&&(de=Ne.R16_EXT),te===n.SHORT&&Ne&&(de=Ne.R16_SNORM_EXT)),S===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.R8UI),te===n.UNSIGNED_SHORT&&(de=n.R16UI),te===n.UNSIGNED_INT&&(de=n.R32UI),te===n.BYTE&&(de=n.R8I),te===n.SHORT&&(de=n.R16I),te===n.INT&&(de=n.R32I)),S===n.RG&&(te===n.FLOAT&&(de=n.RG32F),te===n.HALF_FLOAT&&(de=n.RG16F),te===n.UNSIGNED_BYTE&&(de=n.RG8),te===n.UNSIGNED_SHORT&&Ne&&(de=Ne.RG16_EXT),te===n.SHORT&&Ne&&(de=Ne.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RG8UI),te===n.UNSIGNED_SHORT&&(de=n.RG16UI),te===n.UNSIGNED_INT&&(de=n.RG32UI),te===n.BYTE&&(de=n.RG8I),te===n.SHORT&&(de=n.RG16I),te===n.INT&&(de=n.RG32I)),S===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RGB8UI),te===n.UNSIGNED_SHORT&&(de=n.RGB16UI),te===n.UNSIGNED_INT&&(de=n.RGB32UI),te===n.BYTE&&(de=n.RGB8I),te===n.SHORT&&(de=n.RGB16I),te===n.INT&&(de=n.RGB32I)),S===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),te===n.UNSIGNED_INT&&(de=n.RGBA32UI),te===n.BYTE&&(de=n.RGBA8I),te===n.SHORT&&(de=n.RGBA16I),te===n.INT&&(de=n.RGBA32I)),S===n.RGB&&(te===n.UNSIGNED_SHORT&&Ne&&(de=Ne.RGB16_EXT),te===n.SHORT&&Ne&&(de=Ne.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),S===n.RGBA){const ue=Te?oa:Ot.getTransfer(fe);te===n.FLOAT&&(de=n.RGBA32F),te===n.HALF_FLOAT&&(de=n.RGBA16F),te===n.UNSIGNED_BYTE&&(de=ue===Kt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Ne&&(de=Ne.RGBA16_EXT),te===n.SHORT&&Ne&&(de=Ne.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function T(k,S){let te;return k?S===null||S===Ni||S===Wr?te=n.DEPTH24_STENCIL8:S===Pi?te=n.DEPTH32F_STENCIL8:S===Vr&&(te=n.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ni||S===Wr?te=n.DEPTH_COMPONENT24:S===Pi?te=n.DEPTH_COMPONENT32F:S===Vr&&(te=n.DEPTH_COMPONENT16),te}function C(k,S){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ln&&k.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function I(k){const S=k.target;S.removeEventListener("dispose",I),p(S),S.isVideoTexture&&l.delete(S),S.isHTMLTexture&&d.delete(S)}function M(k){const S=k.target;S.removeEventListener("dispose",M),A(S)}function p(k){const S=i.get(k);if(S.__webglInit===void 0)return;const te=k.source,se=f.get(te);if(se){const fe=se[S.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&x(k),Object.keys(se).length===0&&f.delete(te)}i.remove(k)}function x(k){const S=i.get(k);n.deleteTexture(S.__webglTexture);const te=k.source,se=f.get(te);delete se[S.__cacheKey],o.memory.textures--}function A(k){const S=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let fe=0;fe<S.__webglFramebuffer[se].length;fe++)n.deleteFramebuffer(S.__webglFramebuffer[se][fe]);else n.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)n.deleteFramebuffer(S.__webglFramebuffer[se]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const te=k.textures;for(let se=0,fe=te.length;se<fe;se++){const Te=i.get(te[se]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(te[se])}i.remove(k)}let P=0;function G(){P=0}function H(){return P}function D(k){P=k}function O(){const k=P;return k>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,k}function y(k){const S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function F(k,S){const te=i.get(k);if(k.isVideoTexture&&Z(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&te.__version!==k.version){const se=k.image;if(se===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(te,k,S);return}}else k.isExternalTexture&&(te.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+S)}function U(k,S){const te=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&te.__version!==k.version){Ae(te,k,S);return}else k.isExternalTexture&&(te.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+S)}function V(k,S){const te=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&te.__version!==k.version){Ae(te,k,S);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+S)}function B(k,S){const te=i.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&te.__version!==k.version){Ke(te,k,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+S)}const le={[na]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},oe={[Ln]:n.NEAREST,[Jp]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},De={[t0]:n.NEVER,[o0]:n.ALWAYS,[n0]:n.LESS,[Zc]:n.LEQUAL,[i0]:n.EQUAL,[Jc]:n.GEQUAL,[s0]:n.GREATER,[r0]:n.NOTEQUAL};function Be(k,S){if(S.type===Pi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===La||S.magFilter===so||S.magFilter===_s||S.minFilter===wn||S.minFilter===La||S.minFilter===so||S.minFilter===_s)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,le[S.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,le[S.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,le[S.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,oe[S.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,oe[S.minFilter]),S.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,De[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ln||S.minFilter!==so&&S.minFilter!==_s||S.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qe(k,S){let te=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",I));const se=S.source;let fe=f.get(se);fe===void 0&&(fe={},f.set(se,fe));const Te=y(S);if(Te!==k.__cacheKey){fe[Te]===void 0&&(fe[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),fe[Te].usedTimes++;const Ne=fe[k.__cacheKey];Ne!==void 0&&(fe[k.__cacheKey].usedTimes--,Ne.usedTimes===0&&x(S)),k.__cacheKey=Te,k.__webglTexture=fe[Te].texture}return te}function X(k,S,te){return Math.floor(Math.floor(k/te)/S)}function K(k,S,te,se){const Te=k.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,te,se,S.data);else{Te.sort((et,Ce)=>et.start-Ce.start);let Ne=0;for(let et=1;et<Te.length;et++){const Ce=Te[Ne],Ue=Te[et],at=Ce.start+Ce.count,ht=X(Ue.start,S.width,4),gt=X(Ce.start,S.width,4);Ue.start<=at+1&&ht===gt&&X(Ue.start+Ue.count-1,S.width,4)===ht?Ce.count=Math.max(Ce.count,Ue.start+Ue.count-Ce.start):(++Ne,Te[Ne]=Ue)}Te.length=Ne+1;const de=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let et=0,Ce=Te.length;et<Ce;et++){const Ue=Te[et],at=Math.floor(Ue.start/4),ht=Math.ceil(Ue.count/4),gt=at%S.width,J=Math.floor(at/S.width),Fe=ht,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,gt,J,Fe,me,te,se,S.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Ae(k,S,te){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);const fe=qe(k,S),Te=S.source;t.bindTexture(se,k.__webglTexture,n.TEXTURE0+te);const Ne=i.get(Te);if(Te.version!==Ne.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const me=Ot.getPrimaries(Ot.workingColorSpace),ze=S.colorSpace===is?null:Ot.getPrimaries(S.colorSpace),Ve=S.colorSpace===is||me===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ue=m(S.image,!1,s.maxTextureSize);ue=Lt(S,ue);const Ie=r.convert(S.format,S.colorSpace),et=r.convert(S.type);let Ce=w(S.internalFormat,Ie,et,S.normalized,S.colorSpace,S.isVideoTexture);Be(se,S);let Ue;const at=S.mipmaps,ht=S.isVideoTexture!==!0,gt=Ne.__version===void 0||fe===!0,J=Te.dataReady,Fe=C(S,ue);if(S.isDepthTexture)Ce=T(S.format===vs,S.type),gt&&(ht?t.texStorage2D(n.TEXTURE_2D,1,Ce,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ue.width,ue.height,0,Ie,et,null));else if(S.isDataTexture)if(at.length>0){ht&&gt&&t.texStorage2D(n.TEXTURE_2D,Fe,Ce,at[0].width,at[0].height);for(let me=0,ze=at.length;me<ze;me++)Ue=at[me],ht?J&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ue.width,Ue.height,Ie,et,Ue.data):t.texImage2D(n.TEXTURE_2D,me,Ce,Ue.width,Ue.height,0,Ie,et,Ue.data);S.generateMipmaps=!1}else ht?(gt&&t.texStorage2D(n.TEXTURE_2D,Fe,Ce,ue.width,ue.height),J&&K(S,ue,Ie,et)):t.texImage2D(n.TEXTURE_2D,0,Ce,ue.width,ue.height,0,Ie,et,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,Ce,at[0].width,at[0].height,ue.depth);for(let me=0,ze=at.length;me<ze;me++)if(Ue=at[me],S.format!==_i)if(Ie!==null)if(ht){if(J)if(S.layerUpdates.size>0){const Ve=ah(Ue.width,Ue.height,S.format,S.type);for(const xe of S.layerUpdates){const Je=Ue.data.subarray(xe*Ve/Ue.data.BYTES_PER_ELEMENT,(xe+1)*Ve/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,xe,Ue.width,Ue.height,1,Ie,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Ue.width,Ue.height,ue.depth,Ie,Ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Ce,Ue.width,Ue.height,ue.depth,0,Ue.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Ue.width,Ue.height,ue.depth,Ie,et,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Ce,Ue.width,Ue.height,ue.depth,0,Ie,et,Ue.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&gt&&t.texStorage2D(n.TEXTURE_2D,Fe,Ce,at[0].width,at[0].height);for(let me=0,ze=at.length;me<ze;me++)Ue=at[me],S.format!==_i?Ie!==null?ht?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Ue.width,Ue.height,Ie,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Ce,Ue.width,Ue.height,0,Ue.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?J&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ue.width,Ue.height,Ie,et,Ue.data):t.texImage2D(n.TEXTURE_2D,me,Ce,Ue.width,Ue.height,0,Ie,et,Ue.data)}else if(S.isDataArrayTexture)if(ht){if(gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,Ce,ue.width,ue.height,ue.depth),J)if(S.layerUpdates.size>0){const me=ah(ue.width,ue.height,S.format,S.type);for(const ze of S.layerUpdates){const Ve=ue.data.subarray(ze*me/ue.data.BYTES_PER_ELEMENT,(ze+1)*me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,ue.width,ue.height,1,Ie,et,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ie,et,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ue.width,ue.height,ue.depth,0,Ie,et,ue.data);else if(S.isData3DTexture)ht?(gt&&t.texStorage3D(n.TEXTURE_3D,Fe,Ce,ue.width,ue.height,ue.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ie,et,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ue.width,ue.height,ue.depth,0,Ie,et,ue.data);else if(S.isFramebufferTexture){if(gt)if(ht)t.texStorage2D(n.TEXTURE_2D,Fe,Ce,ue.width,ue.height);else{let me=ue.width,ze=ue.height;for(let Ve=0;Ve<Fe;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,Ce,me,ze,0,Ie,et,null),me>>=1,ze>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ue.parentNode!==me){me.appendChild(ue),d.add(S),me.onpaint=ze=>{const Ve=ze.changedElements;for(const xe of d)Ve.includes(xe.image)&&(xe.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{const Ve=n.RGBA,xe=n.RGBA,Je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,xe,Je,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&gt){const me=Dt(at[0]);t.texStorage2D(n.TEXTURE_2D,Fe,Ce,me.width,me.height)}for(let me=0,ze=at.length;me<ze;me++)Ue=at[me],ht?J&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ie,et,Ue):t.texImage2D(n.TEXTURE_2D,me,Ce,Ie,et,Ue);S.generateMipmaps=!1}else if(ht){if(gt){const me=Dt(ue);t.texStorage2D(n.TEXTURE_2D,Fe,Ce,me.width,me.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,et,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ce,Ie,et,ue);g(S)&&b(se),Ne.__version=Te.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function Ke(k,S,te){if(S.image.length!==6)return;const se=qe(k,S),fe=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+te);const Te=i.get(fe);if(fe.version!==Te.__version||se===!0){t.activeTexture(n.TEXTURE0+te);const Ne=Ot.getPrimaries(Ot.workingColorSpace),de=S.colorSpace===is?null:Ot.getPrimaries(S.colorSpace),ue=S.colorSpace===is||Ne===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,Ce=[];for(let xe=0;xe<6;xe++)!Ie&&!et?Ce[xe]=m(S.image[xe],!0,s.maxCubemapSize):Ce[xe]=et?S.image[xe].image:S.image[xe],Ce[xe]=Lt(S,Ce[xe]);const Ue=Ce[0],at=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),gt=w(S.internalFormat,at,ht,S.normalized,S.colorSpace),J=S.isVideoTexture!==!0,Fe=Te.__version===void 0||se===!0,me=fe.dataReady;let ze=C(S,Ue);Be(n.TEXTURE_CUBE_MAP,S);let Ve;if(Ie){J&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,gt,Ue.width,Ue.height);for(let xe=0;xe<6;xe++){Ve=Ce[xe].mipmaps;for(let Je=0;Je<Ve.length;Je++){const Qe=Ve[Je];S.format!==_i?at!==null?J?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Qe.width,Qe.height,at,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,gt,Qe.width,Qe.height,0,Qe.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Qe.width,Qe.height,at,ht,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,gt,Qe.width,Qe.height,0,at,ht,Qe.data)}}}else{if(Ve=S.mipmaps,J&&Fe){Ve.length>0&&ze++;const xe=Dt(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,gt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(et){J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ce[xe].width,Ce[xe].height,at,ht,Ce[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Ce[xe].width,Ce[xe].height,0,at,ht,Ce[xe].data);for(let Je=0;Je<Ve.length;Je++){const Vt=Ve[Je].image[xe].image;J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,Vt.width,Vt.height,at,ht,Vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,gt,Vt.width,Vt.height,0,at,ht,Vt.data)}}else{J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,at,ht,Ce[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,at,ht,Ce[xe]);for(let Je=0;Je<Ve.length;Je++){const Qe=Ve[Je];J?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,at,ht,Qe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,gt,at,ht,Qe.image[xe])}}}g(S)&&b(n.TEXTURE_CUBE_MAP),Te.__version=fe.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function ke(k,S,te,se,fe,Te){const Ne=r.convert(te.format,te.colorSpace),de=r.convert(te.type),ue=w(te.internalFormat,Ne,de,te.normalized,te.colorSpace),Ie=i.get(S),et=i.get(te);if(et.__renderTarget=S,!Ie.__hasExternalTextures){const Ce=Math.max(1,S.width>>Te),Ue=Math.max(1,S.height>>Te);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Te,ue,Ce,Ue,S.depth,0,Ne,de,null):t.texImage2D(fe,Te,ue,Ce,Ue,0,Ne,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),rn(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,fe,et.__webglTexture,0,Xt(S)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,fe,et.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(k,S,te){if(n.bindRenderbuffer(n.RENDERBUFFER,k),S.depthBuffer){const se=S.depthTexture,fe=se&&se.isDepthTexture?se.type:null,Te=T(S.stencilBuffer,fe),Ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;rn(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(S),Te,S.width,S.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(S),Te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Te,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,k)}else{const se=S.textures;for(let fe=0;fe<se.length;fe++){const Te=se[fe],Ne=r.convert(Te.format,Te.colorSpace),de=r.convert(Te.type),ue=w(Te.internalFormat,Ne,de,Te.normalized,Te.colorSpace);rn(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(S),ue,S.width,S.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(S),ue,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ue,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(k,S,te){const se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(S.depthTexture);if(fe.__renderTarget=S,(!fe.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),se){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,S.depthTexture.addEventListener("dispose",I)),fe.__webglTexture===void 0){fe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Be(n.TEXTURE_CUBE_MAP,S.depthTexture);const Ie=r.convert(S.depthTexture.format),et=r.convert(S.depthTexture.type);let Ce;S.depthTexture.format===qi?Ce=n.DEPTH_COMPONENT24:S.depthTexture.format===vs&&(Ce=n.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ce,S.width,S.height,0,Ie,et,null)}}else F(S.depthTexture,0);const Te=fe.__webglTexture,Ne=Xt(S),de=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,ue=S.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===qi)rn(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,de,Te,0,Ne):n.framebufferTexture2D(n.FRAMEBUFFER,ue,de,Te,0);else if(S.depthTexture.format===vs)rn(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,de,Te,0,Ne):n.framebufferTexture2D(n.FRAMEBUFFER,ue,de,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(k){const S=i.get(k),te=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){const se=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){const fe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",fe)};se.addEventListener("dispose",fe),S.__depthDisposeCallback=fe}S.__boundDepthTexture=se}if(k.depthTexture&&!S.__autoAllocateDepthBuffer)if(te)for(let se=0;se<6;se++)$t(S.__webglFramebuffer[se],k,se);else{const se=k.texture.mipmaps;se&&se.length>0?$t(S.__webglFramebuffer[0],k,0):$t(S.__webglFramebuffer,k,0)}else if(te){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=n.createRenderbuffer(),pt(S.__webglDepthbuffer[se],k,!1);else{const fe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=S.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Te)}}else{const se=k.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),pt(S.__webglDepthbuffer,k,!1);else{const fe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(k,S,te){const se=i.get(k);S!==void 0&&ke(se.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&st(k)}function Ut(k){const S=k.texture,te=i.get(k),se=i.get(S);k.addEventListener("dispose",M);const fe=k.textures,Te=k.isWebGLCubeRenderTarget===!0,Ne=fe.length>1;if(Ne||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,o.memory.textures++),Te){te.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){te.__webglFramebuffer[de]=[];for(let ue=0;ue<S.mipmaps.length;ue++)te.__webglFramebuffer[de][ue]=n.createFramebuffer()}else te.__webglFramebuffer[de]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){te.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)te.__webglFramebuffer[de]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let de=0,ue=fe.length;de<ue;de++){const Ie=i.get(fe[de]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&rn(k)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let de=0;de<fe.length;de++){const ue=fe[de];te.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[de]);const Ie=r.convert(ue.format,ue.colorSpace),et=r.convert(ue.type),Ce=w(ue.internalFormat,Ie,et,ue.normalized,ue.colorSpace,k.isXRRenderTarget===!0),Ue=Xt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Ce,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,te.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(te.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Be(n.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)ke(te.__webglFramebuffer[de][ue],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue);else ke(te.__webglFramebuffer[de],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(S)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let de=0,ue=fe.length;de<ue;de++){const Ie=fe[de],et=i.get(Ie);let Ce=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ce=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,et.__webglTexture),Be(Ce,Ie),ke(te.__webglFramebuffer,k,Ie,n.COLOR_ATTACHMENT0+de,Ce,0),g(Ie)&&b(Ce)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(de=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,se.__webglTexture),Be(de,S),S.mipmaps&&S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)ke(te.__webglFramebuffer[ue],k,S,n.COLOR_ATTACHMENT0,de,ue);else ke(te.__webglFramebuffer,k,S,n.COLOR_ATTACHMENT0,de,0);g(S)&&b(de),t.unbindTexture()}k.depthBuffer&&st(k)}function St(k){const S=k.textures;for(let te=0,se=S.length;te<se;te++){const fe=S[te];if(g(fe)){const Te=L(k),Ne=i.get(fe).__webglTexture;t.bindTexture(Te,Ne),b(Te),t.unbindTexture()}}}const Yt=[],zt=[];function an(k){if(k.samples>0){if(rn(k)===!1){const S=k.textures,te=k.width,se=k.height;let fe=n.COLOR_BUFFER_BIT;const Te=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(k),de=S.length>1;if(de)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const ue=k.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const et=i.get(S[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,te,se,0,0,te,se,fe,n.NEAREST),c===!0&&(Yt.length=0,zt.length=0,Yt.push(n.COLOR_ATTACHMENT0+Ie),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&(Yt.push(Te),zt.push(Te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const et=i.get(S[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){const S=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Xt(k){return Math.min(s.maxSamples,k.samples)}function rn(k){const S=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Z(k){const S=o.render.frame;l.get(k)!==S&&(l.set(k,S),k.update())}function Lt(k,S){const te=k.colorSpace,se=k.format,fe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||te!==ra&&te!==is&&(Ot.getTransfer(te)===Kt?(se!==_i||fe!==ii)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",te)),S}function Dt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(u.width=k.naturalWidth||k.width,u.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(u.width=k.displayWidth,u.height=k.displayHeight):(u.width=k.width,u.height=k.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=G,this.getTextureUnits=H,this.setTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=Et,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=rn,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function i1(n,e){function t(i,s=is){let r;const o=Ot.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===Vr)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===Gd)return n.RGB;if(i===_i)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Vd)return n.RED;if(i===qc)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===$o||i===Xo||i===qo||i===Yo)if(o===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Wl||i===$l||i===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ql||i===Yl||i===Kl||i===Zl||i===Jl||i===ia||i===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ql||i===Yl)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zl)return r.COMPRESSED_R11_EAC;if(i===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ia)return r.COMPRESSED_RG11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===pc||i===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fc)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===_c||i===sa||i===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`;class o1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ef(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new mn({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends Ts{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,u=null,l=null,d=null,h=null,f=null,_=null;const v=typeof XRWebGLBinding<"u",m=new o1,g={},b=t.getContextAttributes();let L=null,w=null;const T=[],C=[],I=new ot;let M=null,p=null;const x=new Kn;x.viewport=new tn;const A=new Kn;A.viewport=new tn;const P=[x,A],G=new cm;let H=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=T[X];return K===void 0&&(K=new Ba,T[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=T[X];return K===void 0&&(K=new Ba,T[X]=K),K.getGripSpace()},this.getHand=function(X){let K=T[X];return K===void 0&&(K=new Ba,T[X]=K),K.getHandSpace()};function O(X){const K=C.indexOf(X.inputSource);if(K===-1)return;const Ae=T[K];Ae!==void 0&&(Ae.update(X.inputSource,X.frame,u||o),Ae.dispatchEvent({type:X.type,data:X.inputSource}))}function y(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",y),s.removeEventListener("inputsourceschange",F);for(let X=0;X<T.length;X++){const K=C[X];K!==null&&(C[X]=null,T[X].disconnect(K))}H=null,D=null,m.reset();for(const X in g)delete g[X];if(e.setRenderTarget(L),f=null,h=null,d=null,s=null,w=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(I.width,I.height,!1),p!==null){const X=p.camera;X.fov=p.fov,X.zoom=p.zoom,X.updateProjectionMatrix(),p=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",y),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ke=null,ke=null;b.depth&&(ke=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?vs:qi,Ke=b.stencil?Wr:Ni);const pt={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(pt),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Dn(h.textureWidth,h.textureHeight,{format:_i,type:ii,depthTexture:new qr(h.textureWidth,h.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Dn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(X){for(let K=0;K<X.removed.length;K++){const Ae=X.removed[K],Ke=C.indexOf(Ae);Ke>=0&&(C[Ke]=null,T[Ke].disconnect(Ae))}for(let K=0;K<X.added.length;K++){const Ae=X.added[K];let Ke=C.indexOf(Ae);if(Ke===-1){for(let pt=0;pt<T.length;pt++)if(pt>=C.length){C.push(Ae),Ke=pt;break}else if(C[pt]===null){C[pt]=Ae,Ke=pt;break}if(Ke===-1)break}const ke=T[Ke];ke&&ke.connect(Ae)}}const U=new W,V=new W;function B(X,K,Ae){U.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(Ae.matrixWorld);const Ke=U.distanceTo(V),ke=K.projectionMatrix.elements,pt=Ae.projectionMatrix.elements,$t=ke[14]/(ke[10]-1),st=ke[14]/(ke[10]+1),Et=(ke[9]+1)/ke[5],Ut=(ke[9]-1)/ke[5],St=(ke[8]-1)/ke[0],Yt=(pt[8]+1)/pt[0],zt=$t*St,an=$t*Yt,Xt=Ke/(-St+Yt),rn=Xt*-St;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(rn),X.translateZ(Xt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ke[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Z=$t+Xt,Lt=st+Xt,Dt=zt-rn,k=an+(Ke-rn),S=Et*st/Lt*Z,te=Ut*st/Lt*Z;X.projectionMatrix.makePerspective(Dt,k,S,te,Z,Lt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function le(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let K=X.near,Ae=X.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),G.near=A.near=x.near=K,G.far=A.far=x.far=Ae,(H!==G.near||D!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),H=G.near,D=G.far),G.layers.mask=X.layers.mask|6,x.layers.mask=G.layers.mask&-5,A.layers.mask=G.layers.mask&-3;const Ke=X.parent,ke=G.cameras;le(G,Ke);for(let pt=0;pt<ke.length;pt++)le(ke[pt],Ke);ke.length===2?B(G,x,A):G.projectionMatrix.copy(x.projectionMatrix),p===null&&X.isPerspectiveCamera&&(p={camera:X,fov:X.fov,zoom:X.zoom}),oe(X,G,Ke)};function oe(X,K,Ae){Ae===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(Ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(X){return g[X]};let De=null;function Be(X,K){if(l=K.getViewerPose(u||o),_=K,l!==null){const Ae=l.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ke=!1;Ae.length!==G.cameras.length&&(G.cameras.length=0,Ke=!0);for(let st=0;st<Ae.length;st++){const Et=Ae[st];let Ut=null;if(f!==null)Ut=f.getViewport(Et);else{const Yt=d.getViewSubImage(h,Et);Ut=Yt.viewport,st===0&&(e.setRenderTargetTextures(w,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(w))}let St=P[st];St===void 0&&(St=new Kn,St.layers.enable(st),St.viewport=new tn,P[st]=St),St.matrix.fromArray(Et.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Et.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),st===0&&(G.matrix.copy(St.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ke===!0&&G.cameras.push(St)}const ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const st=d.getDepthInformation(Ae[0]);st&&st.isValid&&st.texture&&m.init(st,s.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let st=0;st<Ae.length;st++){const Et=Ae[st].camera;if(Et){let Ut=g[Et];Ut||(Ut=new ef,g[Et]=Ut);const St=d.getCameraImage(Et);Ut.sourceTexture=St}}}}for(let Ae=0;Ae<T.length;Ae++){const Ke=C[Ae],ke=T[Ae];Ke!==null&&ke!==void 0&&ke.update(Ke,K,u||o)}De&&De(X,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),_=null}const qe=new af;qe.setAnimationLoop(Be),this.setAnimationLoop=function(X){De=X},this.dispose=function(){}}}const l1=new nn,pf=new yt;pf.set(-1,0,0,0,1,0,0,0,1);function c1(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,tf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,L,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),l(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,b,L):g.isSpriteMaterial?u(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const b=e.get(g),L=b.envMap,w=b.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(w)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,L){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=L*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u1(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){const C=T.program;i.uniformBlockBinding(w,C)}function u(w,T){let C=s[w.id];C===void 0&&(m(w),C=l(w),s[w.id]=C,w.addEventListener("dispose",b));const I=T.program;i.updateUBOMapping(w,I);const M=e.render.frame;r[w.id]!==M&&(h(w),r[w.id]=M)}function l(w){const T=d();w.__bindingPointIndex=T;const C=n.createBuffer(),I=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,I,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,C),C}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return Gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const T=s[w.id],C=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,p=C.length;M<p;M++){const x=C[M];if(Array.isArray(x))for(let A=0,P=x.length;A<P;A++)f(x[A],M,A,I);else f(x,M,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,T,C,I){if(v(w,T,C,I)===!0){const M=w.__offset,p=w.value;if(Array.isArray(p)){let x=0;for(let A=0;A<p.length;A++){const P=p[A],G=g(P);_(P,w.__data,x),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(x+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(p,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,w.__data)}}function _(w,T,C){typeof w=="number"||typeof w=="boolean"?T[0]=w:w.isMatrix3?(T[0]=w.elements[0],T[1]=w.elements[1],T[2]=w.elements[2],T[3]=0,T[4]=w.elements[3],T[5]=w.elements[4],T[6]=w.elements[5],T[7]=0,T[8]=w.elements[6],T[9]=w.elements[7],T[10]=w.elements[8],T[11]=0):ArrayBuffer.isView(w)?T.set(new w.constructor(w.buffer,w.byteOffset,T.length)):w.toArray(T,C)}function v(w,T,C,I){const M=w.value,p=T+"_"+C;if(I[p]===void 0)return typeof M=="number"||typeof M=="boolean"?I[p]=M:ArrayBuffer.isView(M)?I[p]=M.slice():I[p]=M.clone(),!0;{const x=I[p];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return I[p]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(x.equals(M)===!1)return x.copy(M),!0}}return!1}function m(w){const T=w.uniforms;let C=0;const I=16;for(let p=0,x=T.length;p<x;p++){const A=Array.isArray(T[p])?T[p]:[T[p]];for(let P=0,G=A.length;P<G;P++){const H=A[P],D=Array.isArray(H.value)?H.value:[H.value];for(let O=0,y=D.length;O<y;O++){const F=D[O],U=g(F),V=C%I,B=V%U.boundary,le=V+B;C+=B,le!==0&&I-le<U.storage&&(C+=I-le),H.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=C,C+=U.storage}}}const M=C%I;return M>0&&(C+=I-M),w.__size=C,w.__cache={},this}function g(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",w),T}function b(w){const T=w.target;T.removeEventListener("dispose",b);const C=o.indexOf(T.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function L(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:u,dispose:L}}const h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function d1(){return bi===null&&(bi=new Y0(h1,16,16,ws,Bn),bi.name="DFG_LUT",bi.minFilter=wn,bi.magFilter=wn,bi.wrapS=Wi,bi.wrapT=Wi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class f1{constructor(e={}){const{canvas:t=l0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const v=f,m=new Set([Kc,Yc,qc]),g=new Set([ii,Ni,Vr,Wr,$c,Xc]),b=new Uint32Array(4),L=new Int32Array(4),w=new W;let T=null,C=null;const I=[],M=[];let p=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1,P=null,G=null,H=null,D=null;this._outputColorSpace=_n;let O=0,y=0,F=null,U=-1,V=null;const B=new tn,le=new tn;let oe=null;const De=new Ze(0);let Be=0,qe=t.width,X=t.height,K=1,Ae=null,Ke=null;const ke=new tn(0,0,qe,X),pt=new tn(0,0,qe,X);let $t=!1;const st=new tu;let Et=!1,Ut=!1;const St=new nn,Yt=new W,zt=new tn,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function rn(){return F===null?K:1}let Z=i;function Lt(E,$){return t.getContext(E,$)}let Dt,k,S,te,se,fe,Te,Ne,de,ue,Ie,et,Ce,Ue,at,ht,gt,J,Fe,me,ze,Ve,xe;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",Vt,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",Mn,!1),Z===null){const $="webgl2";if(Z=Lt($,E),Z===null)throw Lt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",Vt,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Gt("WebGLRenderer: "+E.message),E}function Je(){Dt=new dv(Z),Dt.init(),ze=new i1(Z,Dt),k=new nv(Z,Dt,e,ze),S=new t1(Z,Dt),k.reversedDepthBuffer&&h&&S.buffers.depth.setReversed(!0),G=Z.createFramebuffer(),H=Z.createFramebuffer(),D=Z.createFramebuffer(),te=new mv(Z),se=new Hx,fe=new n1(Z,Dt,S,se,k,ze,te),Te=new hv(x),Ne=new _m(Z),Ve=new ev(Z,Ne),de=new fv(Z,Ne,te,Ve),ue=new _v(Z,de,Ne,Ve,te),J=new gv(Z,k,fe),at=new iv(se),Ie=new zx(x,Te,Dt,k,Ve,at),et=new c1(x,se),Ce=new Vx,Ue=new Kx(Dt),gt=new Q_(x,Te,S,ue,_,c),ht=new e1(x,ue,k),xe=new u1(Z,te,k,S),Fe=new tv(Z,Dt,te),me=new pv(Z,Dt,te),te.programs=Ie.programs,x.capabilities=k,x.extensions=Dt,x.properties=se,x.renderLists=Ce,x.shadowMap=ht,x.state=S,x.info=te}v!==ii&&(p=new xv(v,t.width,t.height,a,s,r));const Qe=new a1(x,Z);this.xr=Qe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const E=Dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(qe,X,!1))},this.getSize=function(E){return E.set(qe,X)},this.setSize=function(E,$,re=!0){if(Qe.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=E,X=$,t.width=Math.floor(E*K),t.height=Math.floor($*K),re===!0&&(t.style.width=E+"px",t.style.height=$+"px"),p!==null&&p.setSize(t.width,t.height),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(qe*K,X*K).floor()},this.setDrawingBufferSize=function(E,$,re){qe=E,X=$,K=re,t.width=Math.floor(E*re),t.height=Math.floor($*re),this.setViewport(0,0,E,$)},this.setEffects=function(E){if(v===ii){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let $=0;$<E.length;$++)if(E[$].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}p.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,$,re,Y){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,$,re,Y),S.viewport(B.copy(ke).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(pt)},this.setScissor=function(E,$,re,Y){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,$,re,Y),S.scissor(le.copy(pt).multiplyScalar(K).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){S.setScissorTest($t=E)},this.setOpaqueSort=function(E){Ae=E},this.setTransparentSort=function(E){Ke=E},this.getClearColor=function(E){return E.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(E=!0,$=!0,re=!0){let Y=0;if(E){let j=!1;if(F!==null){const ae=F.texture.format;j=m.has(ae)}if(j){const ae=F.texture.type,Se=g.has(ae),pe=gt.getClearColor(),be=gt.getClearAlpha(),Pe=pe.r,We=pe.g,Xe=pe.b;Se?(b[0]=Pe,b[1]=We,b[2]=Xe,b[3]=be,Z.clearBufferuiv(Z.COLOR,0,b)):(L[0]=Pe,L[1]=We,L[2]=Xe,L[3]=be,Z.clearBufferiv(Z.COLOR,0,L))}else Y|=Z.COLOR_BUFFER_BIT}$&&(Y|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Y|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&Z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Vt,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),gt.dispose(),Ce.dispose(),Ue.dispose(),se.dispose(),Te.dispose(),ue.dispose(),Ve.dispose(),xe.dispose(),Ie.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",Oe),Qe.removeEventListener("sessionend",Q),Me.stop()};function Vt(E){E.preventDefault(),la("WebGLRenderer: Context Lost."),A=!0}function Ct(){la("WebGLRenderer: Context Restored."),A=!1;const E=te.autoReset,$=ht.enabled,re=ht.autoUpdate,Y=ht.needsUpdate,j=ht.type;Je(),te.autoReset=E,ht.enabled=$,ht.autoUpdate=re,ht.needsUpdate=Y,ht.type=j}function Mn(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function En(E){const $=E.target;$.removeEventListener("dispose",En),as($)}function as(E){si(E),se.remove(E)}function si(E){const $=se.get(E).programs;$!==void 0&&($.forEach(function(re){Ie.releaseProgram(re)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,re,Y,j,ae){$===null&&($=an);const Se=j.isMesh&&j.matrixWorld.determinantAffine()<0,pe=on(E,$,re,Y,j);S.setMaterial(Y,Se);let be=re.index,Pe=1;if(Y.wireframe===!0){if(be=de.getWireframeAttribute(re),be===void 0)return;Pe=2}const We=re.drawRange,Xe=re.attributes.position;let Re=We.start*Pe,dt=(We.start+We.count)*Pe;ae!==null&&(Re=Math.max(Re,ae.start*Pe),dt=Math.min(dt,(ae.start+ae.count)*Pe)),be!==null?(Re=Math.max(Re,0),dt=Math.min(dt,be.count)):Xe!=null&&(Re=Math.max(Re,0),dt=Math.min(dt,Xe.count));const Nt=dt-Re;if(Nt<0||Nt===1/0)return;Ve.setup(j,Y,pe,re,be);let Pt,Tt=Fe;if(be!==null&&(Pt=Ne.get(be),Tt=me,Tt.setIndex(Pt)),j.isMesh)Y.wireframe===!0?(S.setLineWidth(Y.wireframeLinewidth*rn()),Tt.setMode(Z.LINES)):Tt.setMode(Z.TRIANGLES);else if(j.isLine){let en=Y.linewidth;en===void 0&&(en=1),S.setLineWidth(en*rn()),j.isLineSegments?Tt.setMode(Z.LINES):j.isLineLoop?Tt.setMode(Z.LINE_LOOP):Tt.setMode(Z.LINE_STRIP)}else j.isPoints?Tt.setMode(Z.POINTS):j.isSprite&&Tt.setMode(Z.TRIANGLES);if(j.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const en=j._multiDrawStarts,Le=j._multiDrawCounts,Ft=j._multiDrawCount,_t=be?Ne.get(be).bytesPerElement:1,Tn=se.get(Y).currentProgram.getUniforms();for(let Mt=0;Mt<Ft;Mt++)Tn.setValue(Z,"_gl_DrawID",Mt),Tt.render(en[Mt]/_t,Le[Mt])}else if(j.isInstancedMesh)Tt.renderInstances(Re,Nt,j.count);else if(re.isInstancedBufferGeometry){const en=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Le=Math.min(re.instanceCount,en);Tt.renderInstances(Re,Nt,Le)}else Tt.render(Re,Nt)};function z(E,$,re,Y){P!==null&&E.isNodeMaterial&&P.setObject(Y,E),Et===!0&&at.setState(E,re,!1),E.transparent===!0&&E.side===ci&&E.forceSinglePass===!1?(E.side=jn,E.needsUpdate=!0,Ye(E,$,Y),E.side=Ss,E.needsUpdate=!0,Ye(E,$,Y),E.side=ci):Ye(E,$,Y)}this.compile=function(E,$,re=null){re===null&&(re=E),P!==null&&P.renderStart(E,$,re),C=Ue.get(re),C.init($),M.push(C),re.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),E!==re&&E.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),C.setupLights(),P!==null&&P.updateLights(C.state.lightsArray),Ut=this.localClippingEnabled,Et=at.init(this.clippingPlanes,Ut),Et===!0&&at.setGlobalState(this.clippingPlanes,$),P!==null&&ht.render(C.state.shadowsArray,re,$);const Y=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ae=j.material;if(ae)if(Array.isArray(ae))for(let Se=0;Se<ae.length;Se++){const pe=ae[Se];z(pe,re,$,j),Y.add(pe)}else z(ae,re,$,j),Y.add(ae)}),C=M.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(E,$,re=null){const Y=this.compile(E,$,re);return new Promise(j=>{function ae(){if(Y.forEach(function(Se){const be=se.get(Se).currentProgram;(be===void 0||be.isReady())&&Y.delete(Se)}),Y.size===0){j(E);return}setTimeout(ae,10)}Dt.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ie=null;function ge(E){ie&&ie(E)}function Oe(){Me.stop()}function Q(){Me.start()}const Me=new af;Me.setAnimationLoop(ge),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(E){ie=E,Qe.setAnimationLoop(E),E===null?Me.stop():Me.start()},Qe.addEventListener("sessionstart",Oe),Qe.addEventListener("sessionend",Q),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(E,$);const re=Qe.enabled===!0&&Qe.isPresenting===!0,Y=p!==null&&(F===null||re)&&p.begin(x,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(p===null||p.isCompositing()===!1)&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera($),$=Qe.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,$,F),C=Ue.get(E,M.length),C.init($),C.state.textureUnits=fe.getTextureUnits(),M.push(C),St.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),st.setFromProjectionMatrix(St,Li,$.reversedDepth),Ut=this.localClippingEnabled,Et=at.init(this.clippingPlanes,Ut),T=Ce.get(E,I.length),T.init(),I.push(T),Qe.enabled===!0&&Qe.isPresenting===!0){const Se=x.xr.getDepthSensingMesh();Se!==null&&we(Se,$,-1/0,x.sortObjects)}we(E,$,0,x.sortObjects),T.finish(),P!==null&&P.updateLights(C.state.lightsArray),x.sortObjects===!0&&T.sort(Ae,Ke),Xt=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,Xt&&gt.addToRenderList(T,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Et===!0&&at.beginShadows();const j=C.state.shadowsArray;if(ht.render(j,E,$),Et===!0&&at.endShadows(),(Y&&p.hasRenderPass())===!1){const Se=T.opaque,pe=T.transmissive;if(C.setupLights(),$.isArrayCamera){const be=$.cameras;if(pe.length>0)for(let Pe=0,We=be.length;Pe<We;Pe++){const Xe=be[Pe];ye(Se,pe,E,Xe)}Xt&&gt.render(E);for(let Pe=0,We=be.length;Pe<We;Pe++){const Xe=be[Pe];Ee(T,E,Xe,Xe.viewport)}}else pe.length>0&&ye(Se,pe,E,$),Xt&&gt.render(E),Ee(T,E,$)}F!==null&&y===0&&(fe.updateMultisampleRenderTarget(F),fe.updateRenderTargetMipmap(F)),Y&&p.end(x),E.isScene===!0&&E.onAfterRender(x,E,$),Ve.resetDefaultState(),U=-1,V=null,M.pop(),M.length>0?(C=M[M.length-1],fe.setTextureUnits(C.state.textureUnits),Et===!0&&at.setGlobalState(x.clippingPlanes,C.state.camera)):C=null,I.pop(),I.length>0?T=I[I.length-1]:T=null,P!==null&&P.renderEnd()};function we(E,$,re,Y){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLightProbeGrid)C.pushLightProbeGrid(E);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(st)){Y&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const Se=ue.update(E),pe=E.material;pe.visible&&T.push(E,Se,pe,re,zt.z,null,$)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(st))){const Se=ue.update(E),pe=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),zt.copy(Se.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(pe)){const be=Se.groups;for(let Pe=0,We=be.length;Pe<We;Pe++){const Xe=be[Pe],Re=pe[Xe.materialIndex];Re&&Re.visible&&T.push(E,Se,Re,re,zt.z,Xe,$)}}else pe.visible&&T.push(E,Se,pe,re,zt.z,null,$)}}const ae=E.children;for(let Se=0,pe=ae.length;Se<pe;Se++)we(ae[Se],$,re,Y)}function Ee(E,$,re,Y){const{opaque:j,transmissive:ae,transparent:Se}=E;C.setupLightsView(re),Et===!0&&at.setGlobalState(x.clippingPlanes,re),Y&&S.viewport(B.copy(Y)),j.length>0&&rt(j,$,re),ae.length>0&&rt(ae,$,re),Se.length>0&&rt(Se,$,re),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function ye(E,$,re,Y){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Y.id]===void 0){const Re=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Y.id]=new Dn(1,1,{generateMipmaps:!0,type:Re?Bn:ii,minFilter:_s,samples:Math.max(4,k.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}const ae=C.state.transmissionRenderTarget[Y.id],Se=Y.viewport||B;ae.setSize(Se.z*x.transmissionResolutionScale,Se.w*x.transmissionResolutionScale);const pe=x.getRenderTarget(),be=x.getActiveCubeFace(),Pe=x.getActiveMipmapLevel();x.setRenderTarget(ae),x.getClearColor(De),Be=x.getClearAlpha(),Be<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&gt.render(re);const We=x.toneMapping;x.toneMapping=Ui;const Xe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),C.setupLightsView(Y),Et===!0&&at.setGlobalState(x.clippingPlanes,Y),rt(E,re,Y),fe.updateMultisampleRenderTarget(ae),fe.updateRenderTargetMipmap(ae),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let dt=0,Nt=$.length;dt<Nt;dt++){const Pt=$[dt],{object:Tt,geometry:en,material:Le,group:Ft}=Pt;if(Le.side===ci&&Tt.layers.test(Y.layers)){const _t=Le.side;Le.side=jn,Le.needsUpdate=!0,tt(Tt,re,Y,en,Le,Ft),Le.side=_t,Le.needsUpdate=!0,Re=!0}}Re===!0&&(fe.updateMultisampleRenderTarget(ae),fe.updateRenderTargetMipmap(ae))}x.setRenderTarget(pe,be,Pe),x.setClearColor(De,Be),Xe!==void 0&&(Y.viewport=Xe),x.toneMapping=We}function rt(E,$,re){const Y=$.isScene===!0?$.overrideMaterial:null;for(let j=0,ae=E.length;j<ae;j++){const Se=E[j],{object:pe,geometry:be,group:Pe}=Se;let We=Se.material;We.allowOverride===!0&&Y!==null&&(We=Y),pe.layers.test(re.layers)&&tt(pe,$,re,be,We,Pe)}}function tt(E,$,re,Y,j,ae){P!==null&&j.isNodeMaterial&&P.setObject(E,j),E.onBeforeRender(x,$,re,Y,j,ae),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(x,$,re,Y,E,ae),j.transparent===!0&&j.side===ci&&j.forceSinglePass===!1?(j.side=jn,j.needsUpdate=!0,x.renderBufferDirect(re,$,Y,j,E,ae),j.side=Ss,j.needsUpdate=!0,x.renderBufferDirect(re,$,Y,j,E,ae),j.side=ci):x.renderBufferDirect(re,$,Y,j,E,ae),E.onAfterRender(x,$,re,Y,j,ae)}function Ye(E,$,re){$.isScene!==!0&&($=an);const Y=se.get(E),j=C.state.lights,ae=C.state.shadowsArray,Se=j.state.version,pe=Ie.getParameters(E,j.state,ae,$,re,C.state.lightProbeGridArray),be=Ie.getProgramCacheKey(pe);let Pe=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?$.environment:null,Y.fog=$.fog;const We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=Te.get(E.envMap||Y.environment,We),Y.envMapRotation=Y.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",En),Pe=new Map,Y.programs=Pe);let Xe=Pe.get(be);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===Se)return It(E,pe),Xe}else pe.uniforms=Ie.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,re,pe),E.onBeforeCompile(pe,x),Xe=Ie.acquireProgram(pe,be),Pe.set(be,Xe),Y.uniforms=pe.uniforms;const Re=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=at.uniform),It(E,pe),Y.needsLights=Wt(E),Y.lightsStateVersion=Se,Y.needsLights&&(Re.ambientLightColor.value=j.state.ambient,Re.lightProbe.value=j.state.probe,Re.sunLights.value=j.state.sun,Re.sunLightShadows.value=j.state.sunShadow,Re.directionalLights.value=j.state.directional,Re.directionalLightShadows.value=j.state.directionalShadow,Re.spotLights.value=j.state.spot,Re.spotLightShadows.value=j.state.spotShadow,Re.rectAreaLights.value=j.state.rectArea,Re.ltc_1.value=j.state.rectAreaLTC1,Re.ltc_2.value=j.state.rectAreaLTC2,Re.pointLights.value=j.state.point,Re.pointLightShadows.value=j.state.pointShadow,Re.hemisphereLights.value=j.state.hemi,Re.sunShadowMatrix.value=j.state.sunShadowMatrix,Re.sunShadowCascade.value=j.state.sunShadowCascade,Re.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Re.spotLightMatrix.value=j.state.spotLightMatrix,Re.spotLightMap.value=j.state.spotLightMap,Re.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.lightProbeGrid=C.state.lightProbeGridArray.length>0,Y.currentProgram=Xe,Y.uniformsList=null,Xe}function Rt(E){if(E.uniformsList===null){const $=E.currentProgram.getUniforms();E.uniformsList=Ko.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function It(E,$){const re=se.get(E);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function qt(E,$){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;w.setFromMatrixPosition($.matrixWorld);for(let re=0,Y=E.length;re<Y;re++){const j=E[re];if(j.texture!==null&&j.boundingBox.containsPoint(w))return j}return null}function on(E,$,re,Y,j){$.isScene!==!0&&($=an),fe.resetTextureUnits();const ae=$.fog,Se=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?$.environment:null,pe=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ot.workingColorSpace,be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Pe=Te.get(Y.envMap||Se,be),We=Y.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Xe=!!re.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Re=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,Nt=!!re.morphAttributes.color;let Pt=Ui;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Pt=x.toneMapping);const Tt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,en=Tt!==void 0?Tt.length:0,Le=se.get(Y),Ft=C.state.lights;if(Et===!0&&(Ut===!0||E!==V)){const Ht=E===V&&Y.id===U;at.setState(Y,E,Ht)}let _t=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ft.state.version||Le.outputColorSpace!==pe||j.isBatchedMesh&&Le.batching===!1||!j.isBatchedMesh&&Le.batching===!0||j.isBatchedMesh&&Le.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Le.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Le.instancing===!1||!j.isInstancedMesh&&Le.instancing===!0||j.isSkinnedMesh&&Le.skinning===!1||!j.isSkinnedMesh&&Le.skinning===!0||j.isInstancedMesh&&Le.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Le.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Le.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Le.instancingMorph===!1&&j.morphTexture!==null||Le.envMap!==Pe||Y.fog===!0&&Le.fog!==ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==at.numPlanes||Le.numIntersection!==at.numIntersection)||Le.vertexAlphas!==We||Le.vertexTangents!==Xe||Le.morphTargets!==Re||Le.morphNormals!==dt||Le.morphColors!==Nt||Le.toneMapping!==Pt||Le.morphTargetsCount!==en||!!Le.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(_t=!0):(_t=!0,Le.__version=Y.version);let Tn=Le.currentProgram;_t===!0&&(Tn=Ye(Y,$,j),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,Tn,Le));let Mt=!1,Zt=!1,yn=!1;const Bt=Tn.getUniforms(),Jt=Le.uniforms;if(S.useProgram(Tn.program)&&(Mt=!0,Zt=!0,yn=!0),Y.id!==U&&(U=Y.id,Zt=!0),Le.needsLights){const Ht=qt(C.state.lightProbeGridArray,j);Le.lightProbeGrid!==Ht&&(Le.lightProbeGrid=Ht,Zt=!0)}if(Mt||V!==E){S.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Bt.setValue(Z,"projectionMatrix",E.projectionMatrix),Bt.setValue(Z,"viewMatrix",E.matrixWorldInverse);const Mi=Bt.map.cameraPosition;Mi!==void 0&&Mi.setValue(Z,Yt.setFromMatrixPosition(E.matrixWorld)),k.logarithmicDepthBuffer&&Bt.setValue(Z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Bt.setValue(Z,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,Zt=!0,yn=!0)}if(Le.needsLights&&(Ft.state.sunShadowMap.length>0&&Bt.setValue(Z,"sunShadowMap",Ft.state.sunShadowMap,fe),Ft.state.directionalShadowMap.length>0&&Bt.setValue(Z,"directionalShadowMap",Ft.state.directionalShadowMap,fe),Ft.state.spotShadowMap.length>0&&Bt.setValue(Z,"spotShadowMap",Ft.state.spotShadowMap,fe),Ft.state.pointShadowMap.length>0&&Bt.setValue(Z,"pointShadowMap",Ft.state.pointShadowMap,fe)),j.isSkinnedMesh){Bt.setOptional(Z,j,"bindMatrix"),Bt.setOptional(Z,j,"bindMatrixInverse");const Ht=j.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Bt.setValue(Z,"boneTexture",Ht.boneTexture,fe))}j.isBatchedMesh&&(Bt.setOptional(Z,j,"batchingTexture"),Bt.setValue(Z,"batchingTexture",j._matricesTexture,fe),Bt.setOptional(Z,j,"batchingIdTexture"),Bt.setValue(Z,"batchingIdTexture",j._indirectTexture,fe),Bt.setOptional(Z,j,"batchingColorTexture"),j._colorsTexture!==null&&Bt.setValue(Z,"batchingColorTexture",j._colorsTexture,fe));const In=re.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&J.update(j,re,Tn),(Zt||Le.receiveShadow!==j.receiveShadow)&&(Le.receiveShadow=j.receiveShadow,Bt.setValue(Z,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&$.environment!==null&&(Jt.envMapIntensity.value=$.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=d1()),Zt){if(Bt.setValue(Z,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&un(Jt,yn),ae&&Y.fog===!0&&et.refreshFogUniforms(Jt,ae),et.refreshMaterialUniforms(Jt,Y,K,X,C.state.transmissionRenderTarget[E.id]),Le.needsLights&&Le.lightProbeGrid){const Ht=Le.lightProbeGrid;Jt.probesSH.value=Ht.texture,Jt.probesMin.value.copy(Ht.boundingBox.min),Jt.probesMax.value.copy(Ht.boundingBox.max),Jt.probesResolution.value.copy(Ht.resolution)}Ko.upload(Z,Rt(Le),Jt,fe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ko.upload(Z,Rt(Le),Jt,fe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Bt.setValue(Z,"center",j.center),Bt.setValue(Z,"modelViewMatrix",j.modelViewMatrix),Bt.setValue(Z,"normalMatrix",j.normalMatrix),Bt.setValue(Z,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){const Ht=Y.uniformsGroups;for(let Mi=0,yi=Ht.length;Mi<yi;Mi++){const As=Ht[Mi];xe.update(As,Tn),xe.bind(As,Tn)}}return Tn}function un(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.sunLights.needsUpdate=$,E.sunLightShadows.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function Wt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,$,re){const Y=se.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=$,se.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:re,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,$){const re=se.get(E);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,re=0){F=E,O=$,y=re;let Y=null,j=!1,ae=!1;if(E){const pe=se.get(E);if(pe.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(Z.FRAMEBUFFER,pe.__webglFramebuffer),B.copy(E.viewport),le.copy(E.scissor),oe=E.scissorTest,S.viewport(B),S.scissor(le),S.setScissorTest(oe),U=-1;return}else if(pe.__webglFramebuffer===void 0)fe.setupRenderTarget(E);else if(pe.__hasExternalTextures)fe.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const We=E.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&se.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(E)}}const be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ae=!0);const Pe=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[$])?Y=Pe[$][re]:Y=Pe[$],j=!0):E.samples>0&&fe.useMultisampledRTT(E)===!1?Y=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?Y=Pe[re]:Y=Pe,B.copy(E.viewport),le.copy(E.scissor),oe=E.scissorTest}else B.copy(ke).multiplyScalar(K).floor(),le.copy(pt).multiplyScalar(K).floor(),oe=$t;if(re!==0&&(Y=G),S.bindFramebuffer(Z.FRAMEBUFFER,Y)&&S.drawBuffers(E,Y),S.viewport(B),S.scissor(le),S.setScissorTest(oe),j){const pe=se.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe.__webglTexture,re)}else if(ae){const pe=$;for(let be=0;be<E.textures.length;be++){const Pe=se.get(E.textures[be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+be,Pe.__webglTexture,re,pe)}}else if(E!==null&&re!==0){const pe=se.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,pe.__webglTexture,re)}U=-1};function $e(E){const $=se.get(E);return($.__readFormat!==E.format||$.__readType!==E.type)&&($.__readFormat=E.format,$.__readType=E.type,$.__formatReadable=k.textureFormatReadable(E.format),$.__typeReadable=k.textureTypeReadable(E.type)),$}this.readRenderTargetPixels=function(E,$,re,Y,j,ae,Se,pe=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),be){S.bindFramebuffer(Z.FRAMEBUFFER,be);try{const Pe=E.textures[pe],We=Pe.format,Xe=Pe.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+pe);const Re=$e(Pe);if(Re.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-Y&&re>=0&&re<=E.height-j&&Z.readPixels($,re,Y,j,ze.convert(We),ze.convert(Xe),ae)}finally{const Pe=F!==null?se.get(F).__webglFramebuffer:null;S.bindFramebuffer(Z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,$,re,Y,j,ae,Se,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),be)if($>=0&&$<=E.width-Y&&re>=0&&re<=E.height-j){S.bindFramebuffer(Z.FRAMEBUFFER,be);const Pe=E.textures[pe],We=Pe.format,Xe=Pe.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+pe);const Re=$e(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.bufferData(Z.PIXEL_PACK_BUFFER,ae.byteLength,Z.STREAM_READ),Z.readPixels($,re,Y,j,ze.convert(We),ze.convert(Xe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const Nt=F!==null?se.get(F).__webglFramebuffer:null;S.bindFramebuffer(Z.FRAMEBUFFER,Nt);const Pt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await c0(Z,Pt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ae),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(dt),Z.deleteSync(Pt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,$=null,re=0){const Y=Math.pow(2,-re),j=Math.floor(E.image.width*Y),ae=Math.floor(E.image.height*Y),Se=$!==null?$.x:0,pe=$!==null?$.y:0;fe.setTexture2D(E,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,Se,pe,j,ae),S.unbindTexture()},this.copyTextureToTexture=function(E,$,re=null,Y=null,j=0,ae=0){let Se,pe,be,Pe,We,Xe,Re,dt,Nt;const Pt=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(re!==null)Se=re.max.x-re.min.x,pe=re.max.y-re.min.y,be=re.isBox3?re.max.z-re.min.z:1,Pe=re.min.x,We=re.min.y,Xe=re.isBox3?re.min.z:0;else{const Jt=Math.pow(2,-j);Se=Math.floor(Pt.width*Jt),pe=Math.floor(Pt.height*Jt),E.isDataArrayTexture?be=Pt.depth:E.isData3DTexture?be=Math.floor(Pt.depth*Jt):be=1,Pe=0,We=0,Xe=0}Y!==null?(Re=Y.x,dt=Y.y,Nt=Y.z):(Re=0,dt=0,Nt=0);const Tt=ze.convert($.format),en=ze.convert($.type);let Le;$.isData3DTexture?(fe.setTexture3D($,0),Le=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(fe.setTexture2DArray($,0),Le=Z.TEXTURE_2D_ARRAY):(fe.setTexture2D($,0),Le=Z.TEXTURE_2D),S.activeTexture(Z.TEXTURE0),S.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),S.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),S.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);const Ft=S.getParameter(Z.UNPACK_ROW_LENGTH),_t=S.getParameter(Z.UNPACK_IMAGE_HEIGHT),Tn=S.getParameter(Z.UNPACK_SKIP_PIXELS),Mt=S.getParameter(Z.UNPACK_SKIP_ROWS),Zt=S.getParameter(Z.UNPACK_SKIP_IMAGES);S.pixelStorei(Z.UNPACK_ROW_LENGTH,Pt.width),S.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt.height),S.pixelStorei(Z.UNPACK_SKIP_PIXELS,Pe),S.pixelStorei(Z.UNPACK_SKIP_ROWS,We),S.pixelStorei(Z.UNPACK_SKIP_IMAGES,Xe);const yn=E.isDataArrayTexture||E.isData3DTexture,Bt=$.isDataArrayTexture||$.isData3DTexture;if(E.isDepthTexture){const Jt=se.get(E),In=se.get($),Ht=se.get(Jt.__renderTarget),Mi=se.get(In.__renderTarget);S.bindFramebuffer(Z.READ_FRAMEBUFFER,Ht.__webglFramebuffer),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let yi=0;yi<be;yi++)yn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,se.get(E).__webglTexture,j,Xe+yi),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,se.get($).__webglTexture,ae,Nt+yi)),Z.blitFramebuffer(Pe,We,Se,pe,Re,dt,Se,pe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);S.bindFramebuffer(Z.READ_FRAMEBUFFER,null),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||se.has(E)){const Jt=se.get(E),In=se.get($);S.bindFramebuffer(Z.READ_FRAMEBUFFER,H),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,D);for(let Ht=0;Ht<be;Ht++)yn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.__webglTexture,j,Xe+Ht):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Jt.__webglTexture,j),Bt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,In.__webglTexture,ae,Nt+Ht):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,In.__webglTexture,ae),j!==0?Z.blitFramebuffer(Pe,We,Se,pe,Re,dt,Se,pe,Z.COLOR_BUFFER_BIT,Z.NEAREST):Bt?Z.copyTexSubImage3D(Le,ae,Re,dt,Nt+Ht,Pe,We,Se,pe):Z.copyTexSubImage2D(Le,ae,Re,dt,Pe,We,Se,pe);S.bindFramebuffer(Z.READ_FRAMEBUFFER,null),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Bt?E.isDataTexture||E.isData3DTexture?Z.texSubImage3D(Le,ae,Re,dt,Nt,Se,pe,be,Tt,en,Pt.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(Le,ae,Re,dt,Nt,Se,pe,be,Tt,Pt.data):Z.texSubImage3D(Le,ae,Re,dt,Nt,Se,pe,be,Tt,en,Pt):E.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ae,Re,dt,Se,pe,Tt,en,Pt.data):E.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ae,Re,dt,Pt.width,Pt.height,Tt,Pt.data):Z.texSubImage2D(Z.TEXTURE_2D,ae,Re,dt,Se,pe,Tt,en,Pt);S.pixelStorei(Z.UNPACK_ROW_LENGTH,Ft),S.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,_t),S.pixelStorei(Z.UNPACK_SKIP_PIXELS,Tn),S.pixelStorei(Z.UNPACK_SKIP_ROWS,Mt),S.pixelStorei(Z.UNPACK_SKIP_IMAGES,Zt),ae===0&&$.generateMipmaps&&Z.generateMipmap(Le),S.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?fe.setTextureCube(E,0):E.isData3DTexture?fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?fe.setTexture2DArray(E,0):fe.setTexture2D(E,0),S.unbindTexture()},this.resetState=function(){O=0,y=0,F=null,S.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}}const Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const p1=new Ma(-1,1,1,-1,0,1);class m1 extends dn{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const g1=new m1;class ba{constructor(e){this._mesh=new mt(g1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,p1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class _1 extends hr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Es.clone(e.uniforms),this.material=new mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ba(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ph extends hr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class v1 extends hr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class x1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ot);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _1(Zo),this.copyPass.material.blending=Ii,this.timer=new um}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ph!==void 0&&(o instanceof Ph?i=!0:o instanceof v1&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class M1 extends hr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const y1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ar extends hr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ot(e.x,e.y):new ot(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,o,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const d=new Dn(r,o,{type:Bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+l,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Dn(r,o,{type:Bn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+l,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}const a=y1;this.highPassUniforms=Es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Es.clone(Zo.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,premultipliedAlpha:!0,blending:ta,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new ba(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=ar.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ar.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],c=o+1<e?t[o+1]:0,u=a+c;s.push((o*a+(o+1)*c)/u),r.push(u)}return new mn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ar.BlurDirectionX=new ot(1,0);ar.BlurDirectionY=new ot(0,1);const Lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class S1 extends hr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Es.clone(Lo.uniforms),this.material=new nf({name:Lo.name,uniforms:this.uniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this._fsQuad=new ba(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const br=new W;function ai(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;br.copy(e),br[i]=0,br.normalize();const u=.5*o/(o+a),l=1-br.angleTo(n)/c;return Math.sign(br[t])===1?l*u:a/(o+a)+u+u*(1-l)}class lu extends Xn{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new W,u=new W,l=new W(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,v=new W,m=.5/o;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(c.fromArray(d,g),u.copy(c),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),d[g+0]=l.x*Math.sign(c.x)+u.x*r,d[g+1]=l.y*Math.sign(c.y)+u.y*r,d[g+2]=l.z*Math.sign(c.z)+u.z*r,h[g+0]=u.x,h[g+1]=u.y,h[g+2]=u.z,Math.floor(g/_)){case 0:v.set(1,0,0),f[b+0]=ai(v,u,"z","y",r,i),f[b+1]=1-ai(v,u,"y","z",r,t);break;case 1:v.set(-1,0,0),f[b+0]=1-ai(v,u,"z","y",r,i),f[b+1]=1-ai(v,u,"y","z",r,t);break;case 2:v.set(0,1,0),f[b+0]=1-ai(v,u,"x","z",r,e),f[b+1]=ai(v,u,"z","x",r,i);break;case 3:v.set(0,-1,0),f[b+0]=1-ai(v,u,"x","z",r,e),f[b+1]=1-ai(v,u,"z","x",r,i);break;case 4:v.set(0,0,1),f[b+0]=1-ai(v,u,"x","y",r,e),f[b+1]=1-ai(v,u,"y","x",r,t);break;case 5:v.set(0,0,-1),f[b+0]=ai(v,u,"x","y",r,e),f[b+1]=1-ai(v,u,"y","x",r,t);break}}static fromJSON(e){return new lu(e.width,e.height,e.depth,e.segments,e.radius)}}const Lh=new Map,cu=new WeakSet,b1=n=>cu.has(n);function ce(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:r=1}={}){const o=[n,e,t,i,s,r].join("|");let a=Lh.get(o);return a||(a=new xi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new Ze(i),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),cu.add(a),Lh.set(o,a)),a}function _e(n,e,t,i,{r:s=.02}={}){const r=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),o=r>.002?new lu(n,e,t,2,r):new Xn(n,e,t);return o.translate(0,e/2,0),new mt(o,i)}function ft(n,e,t,i,s=28){const r=new Yn(n,e,t,s);return r.translate(0,t/2,0),new mt(r,i)}function ee(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function ua(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Dh=2.4;function mf(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new os(t);return i.wrapS=i.wrapT=na,i.colorSpace=_n,i.anisotropy=8,i}function gf(n,e){const t=new Ze(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Ih(n){return mf(1024,(e,t)=>{const i=ua(n.length*97+n.charCodeAt(3)),s=16,r=t/s;for(let o=0;o<s;o++){let a=-i()*t*.5;for(;a<t;){const c=t*(.35+i()*.35);e.fillStyle=gf(n,(i()-.5)*.09),e.fillRect(a,o*r,c,r),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,o*r,1.5,r),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const l=o*r+i()*r;e.beginPath(),e.moveTo(a,l),e.lineTo(a+c,l+(i()-.5)*3),e.stroke()}a+=c}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,o*r,t,1.5)}})}function Uh(n,e,t){return mf(512,(i,s)=>{const r=ua(e*31+n.charCodeAt(2)),o=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let c=0;c<e;c++)i.fillStyle=gf(n,(r()-.5)*.05),i.fillRect(a*o+2,c*o+2,o-4,o-4)})}const Nh={oak:()=>Ih("#c7a47c"),walnut:()=>Ih("#94705a"),tile:()=>Uh("#d5dade",4,"#aab0b8"),stone:()=>Uh("#a2a7ae",3,"#7c828b")},Do=new Map;function w1(n){const e=Nh[n]?n:"oak";return Do.has(e)||(Do.set(e,new xi({map:Nh[e](),roughness:e==="tile"||e==="stone"?.55:.75})),cu.add(Do.get(e))),Do.get(e)}function E1(n,e){const t=new Fi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let o=0;o<i.count;o++)s.setXY(o,i.getX(o)/Dh,i.getZ(o)/Dh);const r=new mt(t,w1(e));return r.receiveShadow=!0,r}const Qs=.2,_f=.1,Fh=.14,Ks=1e-4,Oh=.15,Bh=.05,T1=.28,wr=n=>Math.round(n*1e3);function A1(n){const e=new Map,t=(a,c)=>{const u=`${a}:${wr(c)}`;return e.has(u)||e.set(u,{axis:a,c,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const c=a.from[1]===a.to[1],u=c?`x:${wr(a.from[1])}`:`z:${wr(a.from[0])}`,l=e.get(u);if(!l)continue;const d=c?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];l.openings.push({...a,a:Math.min(...d),b:Math.max(...d)})}const i=[];for(const a of e.values()){const c=[...new Set([...a.edges,...a.openings].flatMap(l=>[wr(l.a),wr(l.b)]))].sort((l,d)=>l-d).map(l=>l/1e3),u=[];for(let l=0;l<c.length-1;l++){const d=(c[l]+c[l+1])/2,h=a.edges.filter(v=>v.a<d&&d<v.b);if(!h.length||h.length>1&&h.every(v=>v.room===h[0].room))continue;const f={axis:a.axis,c:a.c,a:c[l],b:c[l+1],kind:h.length>1?"interior":"exterior",inside:h[0].inside,opening:a.openings.find(v=>v.a<d&&d<v.b)||null},_=u[u.length-1];_&&Math.abs(_.b-f.a)<Ks&&_.kind===f.kind&&_.inside===f.inside&&_.opening===f.opening?_.b=f.b:u.push(f)}u.forEach((l,d)=>{l.freeA=!(u[d-1]&&Math.abs(u[d-1].b-l.a)<Ks),l.freeB=!(u[d+1]&&Math.abs(u[d+1].a-l.b)<Ks)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",r=a=>(a.kind==="exterior"?Qs:_f)/2,o=(a,c)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-c)<Ks&&u.a-Ks<=a.c&&a.c<=u.b+Ks);for(const a of i)a.extA=a.freeA?Math.max(0,...o(a,a.a).map(r)):0,a.extB=a.freeB?Math.max(0,...o(a,a.b).map(r)):0;return i}function C1(n){const e=[];for(const{x:i,z:s,w:r,d:o}of n){const a=[[i,s,i+r,s,"h",-1],[i,s+o,i+r,s+o,"h",1],[i,s,i,s+o,"v",-1],[i+r,s,i+r,s+o,"v",1]];for(const[c,u,l,d,h,f]of a){const _=h==="h"?u:c;let v=[[h==="h"?c:u,h==="h"?l:d]];for(const m of n){if(!(h==="h"?f<0?Math.abs(m.z+m.d-_)<1e-6:Math.abs(m.z-_)<1e-6:f<0?Math.abs(m.x+m.w-_)<1e-6:Math.abs(m.x-_)<1e-6))continue;const[b,L]=h==="h"?[m.x,m.x+m.w]:[m.z,m.z+m.d];v=v.flatMap(([w,T])=>[[w,Math.min(T,b)],[Math.max(w,L),T]].filter(([C,I])=>I-C>1e-6))}for(const[m,g]of v)e.push(h==="h"?[m,_,g,_]:[_,m,_,g])}}return e}function R1(n,e=n.levels[0]){const t=new Qt,i=[],s=e.wallHeight,r=Math.min(n.interiorWallHeight,s),o=n.roomParts.filter(p=>p.level===e.id),a=n.openings.filter(p=>p.level===e.id),{minX:c,minZ:u,maxX:l,maxZ:d}=e.bounds;if(e.elevation===0){const p=_e(l-c+.7,.3,d-u+.7,ce("#141927",{rough:.9}),{r:.12});ee(p,(c+l)/2,-.305,(u+d)/2),p.receiveShadow=!0,t.add(p)}else{const p=ce("#1d2232",{rough:.9});for(const x of o){const A=_e(x.w+Qs,ea-.01,x.d+Qs,p,{r:0});ee(A,x.x+x.w/2,-ea,x.z+x.d/2),A.receiveShadow=!0,t.add(A)}}for(const p of o){const x=E1(p,p.floor);x.userData={kind:"room",id:p.id},i.push(x),t.add(x)}const h=new hi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ci}),f=r+.06;for(const p of new Set(o.filter(x=>x.active===!1).map(x=>x.id))){const x=o.filter(A=>A.id===p);for(const A of x){const P=new mt(new Fi(A.w,A.d),h);P.rotation.x=-Math.PI/2,P.position.set(A.x+A.w/2,f+.002,A.z+A.d/2),P.renderOrder=5,t.add(P)}for(const[A,P,G,H]of C1(x)){const D=Math.hypot(G-A,H-P),O=new mt(new Fi(D,f),h);O.position.set((A+G)/2,f/2+.002,(P+H)/2),P===H?O.rotation.y=0:O.rotation.y=Math.PI/2,O.renderOrder=5,t.add(O)}}const _=ce("#e7e3db",{rough:.95}),v=ce("#262b3a",{rough:.8}),m=[_,_,v,_,_,_],g=new hi({colorWrite:!1,depthWrite:!1}),b=new xi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),L=ce("#2c3142",{rough:.6}),w=(p,x,A,P,G,H,D=m,O=t)=>{const y=A-x,F=p.axis==="x"?new Xn(y,G-P,H):new Xn(H,G-P,y),U=new mt(F,D),V=(x+A)/2;return U.position.set(p.axis==="x"?V:p.c,(P+G)/2,p.axis==="x"?p.c:V),U.castShadow=U.receiveShadow=!0,O.add(U),U},T=new Map,C=(p,x)=>{const A=`${p},${x}`;if(!T.has(A)){const P={nx:p,nz:x,tall:new Qt,curb:new Qt,near:null,up:1};t.add(P.tall,P.curb),T.set(A,P)}return T.get(A)};for(const p of A1({roomParts:o,openings:a})){const x=p.kind==="exterior",A=x?Qs:_f,P=p.a-p.extA,G=p.b+p.extB,H=p.opening?.type;let D=t;if(x&&H!=="open"){const y=(F,U)=>{const V=w(p,P,G,F,U,A+.02,g,t);V.receiveShadow=!1};H==="window"?(y(0,p.opening.sill),y(Math.min(p.opening.head,s),s+.05)):y(0,s+.05)}if(x){const y=C(p.axis==="z"?-p.inside:0,p.axis==="x"?-p.inside:0);H!=="door"&&w(p,P,G,0,Fh,A,m,y.curb),D=y.tall}if(H==="door"||H==="open")continue;const O=x?s:r;if(H==="window"&&x){const{sill:y,head:F}=p.opening;w(p,P,G,0,y,A,m,D),w(p,P,G,Math.min(F,s),s,A,m,D);const U=w(p,P,G,y,F,.03,b,D);U.castShadow=!1;const V=.05,B=[[P,P+V,y,F],[G-V,G,y,F],[P,G,y,y+V],[P,G,F-V,F]];G-P>1.2&&B.push([(P+G)/2-V/2,(P+G)/2+V/2,y,F]);for(const[le,oe,De,Be]of B)w(p,le,oe,De,Be,.07,L,D);continue}H!=="window"&&(w(p,P,G,0,O,A,m,D),!x&&r<s&&(w(p,P,G,r,s,.04,g).receiveShadow=!1))}for(const p of o){const x=new mt(new Xn(p.w+Qs,.06,p.d+Qs),g);x.position.set(p.x+p.w/2,s+.03,p.z+p.d/2),x.castShadow=!0,t.add(x)}const I=Fh/s,M=p=>{const x=p.up===0;p.curb.visible=x,p.tall.visible=!x,p.tall.scale.y=I+(1-I)*p.up*p.up*(3-2*p.up)};return{group:t,floors:i,glass:b,view(p,x){for(const A of T.values()){const P=A.nx*p+A.nz*x;A.near===null?(A.near=P>Oh,A.up=A.near?0:1,M(A)):A.near=P>Oh+(A.near?-Bh:Bh)}},update(p){let x=!1,A=!1;for(const P of T.values()){const G=P.near?0:1;if(P.up===G)continue;const H=p/T1;P.up=G>P.up?Math.min(G,P.up+H):Math.max(G,P.up-H),M(P),P.up===G?A=!0:x=!0}return x?"moving":A?"stopped":null}}}const fs="#a98459",Zs="#5a4334",ts="#eceae5",bn="#1b1c21",Er="#9a9fa8",hn=(...n)=>{const e=new Qt;return e.add(...n.flat().filter(Boolean)),e};function Jo(n,e=.75){return`#${new Ze(n).multiplyScalar(e).getHexString()}`}function Ti(n,e,t,i,s=.06,r=.022){const o=[];for(const a of[-1,1])for(const c of[-1,1])o.push(ee(ft(r,r*.8,t,i,10),a*(n/2-s),0,c*(e/2-s)));return o}function kh(n,e,t,i){const s=ce(t,{rough:1}),r=ce(Jo(t,.82),{rough:1}),o=.2,a=n-o*2,c=[...Ti(n,e,.1,ce(bn,{rough:.5}),.08),ee(_e(n,.2,e,r,{r:.05}),0,.1,0),ee(_e(a,.52,.24,r,{r:.09}),0,.3,-e/2+.12)];for(const l of[-1,1])c.push(ee(_e(o,.36,e,r,{r:.08}),l*(n/2-o/2),.3,0));const u=a/i;for(let l=0;l<i;l++){const d=-a/2+u*(l+.5);c.push(ee(_e(u-.02,.17,e-.3,s,{r:.06}),d,.3,.1));const h=ee(_e(u-.04,.36,.16,s,{r:.07}),d,.46,-e/2+.3);h.rotation.x=-.14,c.push(h)}return hn(c)}function zh(n=bn){const e=ce(n,{rough:.7}),t=ee(_e(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,hn(...Ti(.42,.42,.44,e,.04,.015),ee(_e(.44,.05,.44,e,{r:.02}),0,.42,0),t)}function ps(n,e,t,i,s,r){const o=[];for(let a=1;a<s;a++)o.push(ee(_e(.008,e,.006,r,{r:0}),-n/2+n/s*a,t,i));return o}const vf={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=hn(ee(_e(n[0],.016,n[1],ce(e,{rough:1}),{r:.006}),0,0,0),ee(_e(n[0]-.24,.018,n[1]-.24,ce(Jo(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=kh(n,.95,e,n>2?3:2),i=ee(_e(.36,.36,.12,ce("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return kh(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=ce(fs,{rough:.6});return hn(ee(_e(n,.04,.58,e,{r:.015}),0,.36,0),ee(_e(n-.16,.02,.44,ce(bn,{rough:.5}),{r:.008}),0,.14,0),...Ti(n,.58,.36,ce(bn,{rough:.5}),.07,.015),ee(_e(.24,.035,.17,ce("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),ee(ft(.05,.04,.09,ce(ts,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new xi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return hn(ee(_e(n,.36,.4,ce(Zs,{rough:.6}),{r:.015}),0,.1,0),...Ti(n,.4,.1,ce(bn),.08,.015),...ps(n,.3,.13,.2,3,ce(bn)),ee(_e(e+.03,t+.03,.035,ce(bn,{rough:.4}),{r:.008}),0,.72,-.15),ee(_e(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),ee(_e(.5,.07,.09,ce("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return hn(ee(_e(n,.36,.4,ce(Zs,{rough:.6}),{r:.015}),0,.1,0),...Ti(n,.4,.1,ce(bn),.08,.015),...ps(n,.3,.13,.2,3,ce(bn)))},sideboard({width:n=1.6}){return hn(...Ti(n,.42,.16,ce(bn),.07,.015),ee(_e(n,.6,.42,ce(fs,{rough:.6}),{r:.015}),0,.16,0),...ps(n,.54,.19,.21,4,ce(Zs)),ee(ft(.07,.05,.26,ce("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),ee(_e(.3,.05,.2,ce("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=ce("#b48d63",{rough:.55}),s=hn(ee(_e(n,.05,.95,i,{r:.02}),0,.71,0),...Ti(n,.95,.71,ce(bn,{rough:.5}),.1,.028),ee(ft(.16,.1,.07,ce(ts,{rough:.4})),0,.76,0)),r=Math.ceil(e/2);for(let o=0;o<e;o++){const a=o<r?1:-1,c=o<r?o:o-r,u=o<r?r:e-r,l=zh("#2b2e37");l.position.set(-n/2+n/u*(c+.5),0,a*(.95/2+.12)),l.rotation.y=a>0?Math.PI:0,s.add(l)}return s},island({width:n=2,stools:e=3}){const t=hn(ee(_e(n-.12,.88,.62,ce("#39424f",{rough:.7}),{r:.015}),0,0,-.04),ee(_e(n,.05,.86,ce("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(hn(ee(ft(.16,.16,.012,ce(bn,{rough:.4})),s,0,.62),ee(ft(.015,.015,.64,ce(Er,{rough:.3,metal:.8}),10),s,0,.62),ee(ft(.17,.15,.05,ce("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=ce("#e4e1da",{rough:.6}),i=ce("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),r=hn(ee(_e(n,.86,.6,t,{r:.008}),0,0,0),...ps(n,.78,.06,.3,s,i),ee(_e(n+.02,.04,.63,ce("#33363d",{rough:.35}),{r:.008}),0,.86,.005),ee(_e(.58,.012,.5,ce("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),ee(_e(.5,.012,.38,ce(Er,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),ee(ft(.015,.015,.24,ce(Er,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&r.add(ee(_e(n,.72,.35,t,{r:.008}),0,1.48,-.125),...ps(n,.66,1.51,.05,s,i),ee(_e(.7,.1,.42,ce("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),r},fridge(){const n=ce("#c5c9d0",{rough:.35,metal:.5});return hn(ee(_e(.7,1.92,.68,n,{r:.025}),0,0,0),ee(_e(.66,.008,.005,ce("#7c8088"),{r:0}),0,1.25,.34),ee(_e(.02,.5,.03,ce("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),ee(_e(.02,.4,.03,ce("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=ce("#f1efea",{rough:1}),s=hn(ee(_e(n+.1,.26,2.1+.04,ce(Zs,{rough:.7}),{r:.03}),0,.04,0),ee(_e(n+.16,1.02,.1,ce(Jo(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),ee(_e(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),ee(_e(n+.05,.13,2.1*.63,ce(e,{rough:1}),{r:.06}),0,.4,2.1*.17),ee(_e(n+.06,.05,.3,ce(Jo(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const r of[-1,1]){const o=ee(_e(n/2-.14,.13,.42,i,{r:.06}),r*n/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return hn(ee(_e(.46,.44,.4,ce(fs,{rough:.6}),{r:.015}),0,.06,0),...Ti(.46,.4,.06,ce(bn),.06,.014),ee(_e(.4,.006,.005,ce(Zs),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=hn(...Ti(n,.45,.1,ce(bn),.06,.015),ee(_e(n,.74,.45,ce(ts,{rough:.6}),{r:.015}),0,.1,0),ee(ft(.09,.07,.18,ce("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(ee(_e(n-.06,.006,.005,ce("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=ua(Math.round(n*1e3)),t=[ce("#3f7d52",{rough:.9}),ce("#4f9462",{rough:.9}),ce("#35694a",{rough:.9})],i=hn(ee(ft(.17,.12,.3,ce("#d7d0c4",{rough:.8})),0,0,0),ee(ft(.15,.15,.02,ce("#3a2c22",{rough:1})),0,.285,0),ee(ft(.015,.02,n*.55,ce("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let r=0;r<s;r++){const o=r/(s-1),a=.5+o*(n-.62),c=.28*Math.sin(Math.PI*(.25+o*.7)),u=e()*Math.PI*2,l=new mt(new su(.13+e()*.1,1),t[r%3]);l.position.set(Math.cos(u)*c*e(),a,Math.sin(u)*c*e()),l.scale.y=.75+e()*.3,i.add(l)}return i},vanity({width:n=1}){const e=new xi({color:"#b9c7dc",roughness:.12,metalness:.9});return hn(ee(_e(n,.62,.48,ce(fs,{rough:.6}),{r:.012}),0,.2,0),...ps(n,.56,.23,.24,2,ce(Zs)),ee(_e(n+.03,.04,.5,ce(ts,{rough:.25}),{r:.012}),0,.82,0),ee(ft(.19,.15,.1,ce(ts,{rough:.2})),0,.86,.02),ee(ft(.012,.012,.2,ce(Er,{rough:.2,metal:.9}),10),0,.86,-.18),ee(_e(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return hn(ee(_e(1.7,.56,.78,ce(ts,{rough:.25}),{r:.1}),0,0,0),ee(_e(1.5,.02,.58,ce("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),ee(ft(.014,.014,.2,ce(Er,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=ce(ts,{rough:.25}),e=ee(ft(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=ee(ft(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,hn(ee(_e(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4}){const e=zh("#2b2e37");return e.position.z=.5,e.rotation.y=Math.PI,hn(ee(_e(n,.04,.65,ce(fs,{rough:.55}),{r:.012}),0,.72,0),...Ti(n,.65,.72,ce(bn),.06,.02),ee(_e(.56,.34,.025,ce(bn,{rough:.3}),{r:.008}),0,.86,-.18),ee(_e(.2,.1,.12,ce(bn),{r:.008}),0,.76,-.18),e)},wardrobe({width:n=1.6,height:e=2.1}){return hn(ee(_e(n,e,.6,ce(ts,{rough:.6}),{r:.015}),0,0,0),...ps(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),ce("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=ua(Math.round(n*100+e*7)),i=ce(fs,{rough:.6}),s=hn(ee(_e(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(ee(_e(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const r=Math.round(e/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){const c=(e-.03)*(a/r);if(s.add(ee(_e(n,.03,.32,i,{r:0}),0,c,0)),a===r)break;let u=-n/2+.06;for(;u<n/2-.12;){const l=.03+t()*.04,d=.2+t()*.1;s.add(ee(_e(l,d,.2,ce(o[Math.floor(t()*o.length)],{rough:.9}),{r:0}),u+l/2,c+.03,0)),u+=l+.004,t()<.12&&(u+=.12)}}return s},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,r=e/i,o=ce("#d9d4cb",{rough:.9}),a=ce(fs,{rough:.6}),c=new Qt;for(let f=0;f<i;f++){const _=e/2-r*(f+.5);c.add(ee(_e(n,s*f+s-.03,r,o,{r:0}),0,0,_)),c.add(ee(_e(n+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,_))}const u=ce(bn,{rough:.5}),l=Math.atan2(t,e),d=Math.hypot(t,e),h=ee(_e(.04,.04,d,u,{r:.015}),n/2-.03,t/2+.9,0);h.rotation.x=l,c.add(h);for(const f of[.1,.5,.9])c.add(ee(_e(.025,.9,.025,u,{r:0}),n/2-.03,t*f,e/2-e*f));return c}},ha=Object.keys(vf);function P1(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];default:return[.6,.6]}}function L1(n){const e=new Qt;for(const t of n){const i=vf[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=Yi.degToRad(t.rot||0);const r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),e.add(s)}return e}const ll=n=>n==null?[]:Array.isArray(n)?n:[n],cl=n=>n.split(".")[1]||"",D1=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),I1={s:1,sec:1,min:60,h:3600};function Hh(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function U1(n){const e=zn(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},r=new Map;for(const[m,g]of Object.entries(s))g?.device_id&&r.set(g.device_id,[...r.get(g.device_id)||[],m]);const o=m=>s[m]?.device_id?r.get(s[m].device_id)||[]:[],a=m=>s[m]?.translation_key,c=new Map,u=Object.keys(i).filter(m=>m.startsWith("automation.")),l=await Promise.all(u.map(m=>e.callWS?.({type:"automation/config",entity_id:m}).then(g=>[m,g?.config],()=>[m,null])));let d=null;if(l.some(([,m])=>m&&JSON.stringify(m).includes('"device_id"')))try{d=new Map((await e.callWS({type:"config/entity_registry/list"})).map(m=>[m.id,m.entity_id]))}catch{d=new Map}const f=m=>typeof m!="string"?null:m.includes(".")?m:d?.get(m)||null,_=m=>ll(m).map(f).filter(Boolean),v=(m,g)=>{const b=m.action??m.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[..._(m.target?.entity_id),..._(m.entity_id),..._(m.data?.entity_id)].includes(g):m.type==="turn_off"&&f(m.entity_id)===g};for(const[m,g]of l){if(!g)continue;const b=ll(g.actions??g.action).filter(L=>L&&L.enabled!==!1);for(const L of ll(g.triggers??g.trigger)){if(!L||L.enabled===!1)continue;const w=L.trigger??L.platform;if(w==="state"&&String(L.to)==="on"||w==="device"&&L.type==="turned_on")for(const C of _(L.entity_id)){const I=b.findIndex(x=>v(x,C));if(I<0)continue;const M=Hh(L.for);let p=null;if(M)p={mode:"for",delay:M};else{const x=b.slice(0,I).filter(A=>A.delay!=null).reduce((A,P)=>A+(Hh(P.delay)??NaN),0);x>0&&(p={mode:"delay",delay:x})}p&&c.set(C,[...c.get(C)||[],{...p,automation:m,name:i[m]?.attributes?.friendly_name||g.alias||m}])}}}for(const m of n.lights){const g=m.link?.service==="homeassistant"?m.link.id:null;if(!g)continue;const b=o(g),L=cl(g),w=(x,A)=>b.find(P=>a(P)===x)||(i[A]?A:null),T={entity:g,autos:c.get(g)||[]},C=w("auto_off_at",`sensor.${L}_auto_off_at`);C&&(T.tplink={at:C,enabled:w("auto_off_enabled",`switch.${L}_auto_off_enabled`),minutes:w("auto_off_minutes",`number.${L}_turn_off_in`)});const I=b.filter(x=>x.startsWith("number.")&&/timer|countdown/i.test(`${x} ${s[x]?.name||""}`)),M=(x,A)=>{let P=0;for(;P<x.length&&x[P]===A[P];)P++;return P},p=I.sort((x,A)=>M(cl(A),L)-M(cl(x),L))[0];p&&(T.countdown=p),(T.tplink||T.countdown||T.autos.length)&&t.set(m.id,T)}return t}function N1(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!D1(s))return null;const r=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const c=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);c>t&&r.push({ends:c,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const c=e[n.countdown],u=Number(c?.state)*(I1[c?.attributes?.unit_of_measurement]||1);if(u>0){const l=Date.parse(c.last_updated)+u*1e3,d=i.get(n.countdown),h=d&&d.since===s.last_changed?Math.max(d.total,u):u;i.set(n.countdown,{since:s.last_changed,total:h}),l>t&&r.push({ends:l,total:h,how:"Timer"})}}for(const c of n.autos){const u=e[c.automation];if(!u||u.state!=="on")continue;let l=null;if(c.mode==="for")l=Date.parse(s.last_changed)+c.delay*1e3;else if(u.attributes?.current>0){const d=Date.parse(u.attributes.last_triggered);d>=Date.parse(s.last_changed)-1e4&&(l=d+c.delay*1e3)}l>t&&r.push({ends:l,total:c.delay,how:c.name})}if(!r.length)return null;const o=r.sort((c,u)=>c.ends-u.ends)[0],a=(o.ends-t)/1e3;return{left:a,total:Math.max(o.total,a),how:o.how}}function xf(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function F1(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=r=>String(r).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function ul(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function O1(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const r=new Map;let o=!1;const a=async()=>{try{s=await U1(n)}catch{s=new Map}o||e?.(s)};a();const c=setInterval(a,600*1e3),u=setInterval(()=>{const l=zn()?.states;if(!l||!s.size)return;const d=new Map;for(const[h,f]of s){const _=N1(f,l,Date.now(),r);_&&d.set(h,_)}t?.(d)},i);return()=>{o=!0,clearInterval(u),clearInterval(c)}}const Io=128,B1=.024;function k1(){const n=document.createElement("canvas");n.width=n.height=Io;const e=n.getContext("2d"),t=new os(n);t.colorSpace=_n;const i=new ca(new Xr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(B1),i.renderOrder=11,i.visible=!1;let s="";function r(o){const a=Math.max(0,Math.min(1,o.left/(o.total||o.left||1))),c=xf(o.left),u=o.left<60,l=`${c}|${Math.round(a*240)}|${u}`;if(l===s)return!1;s=l;const d=Io/2;return e.clearRect(0,0,Io,Io),e.beginPath(),e.arc(d,d,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(d,d,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(d,d,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${c.length>3?30:36}px system-ui, sans-serif`,e.fillText(c,d,d-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",d,d+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:r}}const lt=384,it=216,z1=20,Gh=12,Js=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),hl=n=>n*n*(3-2*n);function An(n){const e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)}class H1{constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=lt,this.canvas.height=it,this.g=this.canvas.getContext("2d"),this.texture=new os(this.canvas),this.texture.colorSpace=_n,this.clock=0,this.last=0,this.color=new Ze("#203040"),this.draw(0)}tick(){const e=performance.now()/1e3;return e-this.last<1/Gh?!1:(this.last=e,this.clock=e%z1,this.draw(this.clock),!0)}draw(e){const t=this.g;t.save();let i;e<4?i=this.city(e):e<8?i=this.chase(e-4):e<11?i=this.blast(e-8):e<15?i=this.rooftop(e-11):e<18?i=this.alert(e-15):i=this.title(e-18),t.restore();const r=Math.min(...[0,4,8,11,15,18,20].map(o=>Math.abs(e-o)));r<.12&&(t.fillStyle=`rgba(0,0,0,${1-r/.12})`,t.fillRect(0,0,lt,it)),this.grade(e),this.color.set(i),this.texture.needsUpdate=!0}city(e){const t=this.g,i=t.createLinearGradient(0,0,0,it);i.addColorStop(0,"#04070f"),i.addColorStop(1,"#0f2433"),t.fillStyle=i,t.fillRect(0,0,lt,it);const s=1+e*.03;t.translate(lt/2,it),t.scale(s,s),t.translate(-lt/2,-it);for(let u=0;u<26;u++){const l=12+An(u)*22,d=u/26*lt*1.1-10,h=50+An(u+9)*110;t.fillStyle="#060a12",t.fillRect(d,it-h,l,h);for(let f=it-h+6;f<it-6;f+=7)for(let _=d+3;_<d+l-3;_+=5)An(_*3.1+f)>.72&&(t.fillStyle=An(_+f)>.5?"#f2c46b":"#7fd3ff",t.fillRect(_,f,2,3))}const r=lt*.2+e*40,o=34+Math.sin(e*2)*3,a=1.2+Math.sin(e*1.3)*.5,c=t.createLinearGradient(r,o,r+Math.cos(a)*200,o+Math.sin(a)*200);c.addColorStop(0,"rgba(220,240,255,0.55)"),c.addColorStop(1,"rgba(220,240,255,0)"),t.fillStyle=c,t.beginPath(),t.moveTo(r,o),t.lineTo(r+Math.cos(a-.12)*220,o+Math.sin(a-.12)*220),t.lineTo(r+Math.cos(a+.12)*220,o+Math.sin(a+.12)*220),t.fill(),t.fillStyle="#0b0f16",t.fillRect(r-10,o-4,20,7),t.fillRect(r-18,o-7,36,1.5),t.fillStyle=An(Math.floor(e*4))>.5?"#ff3b3b":"#330000",t.fillRect(r+9,o-2,2,2),t.strokeStyle="rgba(170,200,230,0.35)",t.lineWidth=1;for(let u=0;u<90;u++){const l=(An(u)*lt+e*60)%lt,d=(An(u+50)*it+e*420)%it;t.beginPath(),t.moveTo(l,d),t.lineTo(l-3,d+10),t.stroke()}return"#2e5a78"}chase(e){const t=this.g;t.fillStyle="#05080d",t.fillRect(0,0,lt,it);const i=it*.42,s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#071019"),s.addColorStop(1,"#173246"),t.fillStyle=s,t.fillRect(0,0,lt,i),t.fillStyle="#0e1116",t.beginPath(),t.moveTo(lt/2-8,i),t.lineTo(lt/2+8,i),t.lineTo(lt+60,it),t.lineTo(-60,it),t.fill(),t.fillStyle="#d8c48a";for(let c=0;c<8;c++){const u=(c/8+e*1.6)%1,l=i+(it-i)*u*u,d=.5+u*6;t.fillRect(lt/2-d/2,l,d,d*3)}for(let c=0;c<4;c++){const u=(c/4+e*1.2)%1,l=i-u*u*80;for(const d of[-1,1]){const h=lt/2+d*(12+u*u*260),f=t.createRadialGradient(h,l,0,h,l,4+u*26);f.addColorStop(0,"rgba(255,190,110,0.9)"),f.addColorStop(1,"rgba(255,190,110,0)"),t.fillStyle=f,t.fillRect(h-40,l-40,80,80)}}const r=lt/2+Math.sin(e*2.4)*40,o=i+38-e*3;t.fillStyle="#020305",t.fillRect(r-26,o-12,52,18);for(const c of[-1,1]){const u=t.createRadialGradient(r+c*20,o-2,0,r+c*20,o-2,14);u.addColorStop(0,"rgba(255,40,30,1)"),u.addColorStop(1,"rgba(255,40,30,0)"),t.fillStyle=u,t.fillRect(r+c*20-14,o-16,28,28)}const a=t.createRadialGradient(lt*.3,it,0,lt*.3,it,160);a.addColorStop(0,"rgba(210,235,255,0.35)"),a.addColorStop(1,"rgba(210,235,255,0)"),t.fillStyle=a,t.fillRect(0,0,lt,it),t.strokeStyle="rgba(255,255,255,0.08)";for(let c=0;c<24;c++){const u=An(c)*Math.PI*2,l=40+(An(c+3)+e*2)%1*200;t.beginPath(),t.moveTo(lt/2+Math.cos(u)*l,i+Math.sin(u)*l*.6),t.lineTo(lt/2+Math.cos(u)*(l+40),i+Math.sin(u)*(l+40)*.6),t.stroke()}return"#7a3a30"}blast(e){const t=this.g,i=Js(1-e/2);t.translate((An(e*37)-.5)*10*i,(An(e*53)-.5)*8*i),t.fillStyle="#120a06",t.fillRect(-10,-10,lt+20,it+20),t.fillStyle="#060404",t.fillRect(0,it*.62,lt,it),t.fillRect(lt*.3,it*.45,lt*.4,it*.2);const s=lt/2,r=it*.5,o=20+hl(Js(e/1.2))*150;for(const[a,c]of[[1,"rgba(120,30,10,0.9)"],[.75,"rgba(255,110,20,0.95)"],[.45,"rgba(255,210,90,1)"],[.2,"rgba(255,255,230,1)"]]){const u=o*a*(1-Js((e-1.6)/1.4)*(a<.5?1:.4));if(u<=0)continue;const l=t.createRadialGradient(s,r,0,s,r,u);l.addColorStop(0,c),l.addColorStop(1,"rgba(255,80,0,0)"),t.fillStyle=l,t.beginPath(),t.arc(s,r,u,0,Math.PI*2),t.fill()}t.strokeStyle=`rgba(255,220,170,${Js(.8-e*.5)})`,t.lineWidth=3,t.beginPath(),t.ellipse(s,it*.64,o*1.6,o*.25,0,0,Math.PI*2),t.stroke(),t.fillStyle="#1a0d06";for(let a=0;a<30;a++){const c=An(a)*Math.PI*2,u=60+An(a+7)*140,l=s+Math.cos(c)*u*e,d=r+Math.sin(c)*u*e+60*e*e;t.fillRect(l,d,3,3)}return e<.25&&(t.fillStyle=`rgba(255,250,235,${1-e/.25})`,t.fillRect(-10,-10,lt+20,it+20)),"#ff8a2a"}rooftop(e){const t=this.g,i=t.createLinearGradient(0,0,0,it);i.addColorStop(0,"#2a1630"),i.addColorStop(.6,"#c2502a"),i.addColorStop(1,"#f0a050"),t.fillStyle=i,t.fillRect(0,0,lt,it);const s=t.createRadialGradient(lt*.7,it*.62,0,lt*.7,it*.62,60);s.addColorStop(0,"rgba(255,230,170,1)"),s.addColorStop(1,"rgba(255,200,120,0)"),t.fillStyle=s,t.fillRect(0,0,lt,it),t.fillStyle="#3a1c22";for(let d=0;d<12;d++){const h=((d*47-e*30)%(lt+60)+lt+60)%(lt+60)-30,f=40+An(d)*70;t.fillRect(h,it*.72-f,26,f)}t.fillStyle="#0d0608";const r=e*220%140;for(let d=-1;d<5;d++){const h=d*140-r;t.fillRect(h,it*.72,118,it),t.fillRect(h+20,it*.72-10,8,10)}const o=e*220%140/140,a=o>.78?Math.sin((o-.78)/.22*Math.PI)*22:0,c=lt*.38,u=it*.72-30-a,l=Math.sin(e*18);if(t.fillStyle="#050304",t.beginPath(),t.arc(c,u-4,5,0,Math.PI*2),t.fill(),t.save(),t.translate(c,u+8),t.rotate(.25),t.fillRect(-4,-8,8,18),t.restore(),t.lineWidth=3.5,t.strokeStyle="#050304",t.lineCap="round",t.beginPath(),t.moveTo(c+1,u+18),t.lineTo(c+1+l*9,u+30),t.stroke(),t.beginPath(),t.moveTo(c-1,u+18),t.lineTo(c-1-l*9,u+30),t.stroke(),t.beginPath(),t.moveTo(c+2,u+4),t.lineTo(c+14,u+2+l*3),t.stroke(),An(Math.floor(e*6))>.55){const h=it*.6,f=t.createRadialGradient(18,h,0,18,h,18);f.addColorStop(0,"rgba(255,240,180,1)"),f.addColorStop(1,"rgba(255,160,60,0)"),t.fillStyle=f,t.fillRect(0,h-20,40,40)}return"#d0703a"}alert(e){const t=this.g,i=Math.sin(e*9)>0;t.fillStyle=i?"#2a0306":"#100103",t.fillRect(0,0,lt,it);const s=e*5,r=t.createRadialGradient(lt/2,-20,0,lt/2,-20,300);r.addColorStop(0,"rgba(255,40,40,0.6)"),r.addColorStop(1,"rgba(255,40,40,0)"),t.fillStyle=r,t.beginPath(),t.moveTo(lt/2,-20),t.arc(lt/2,-20,320,s%(Math.PI*2),s%(Math.PI*2)+.5),t.fill(),t.fillStyle="#060708",t.fillRect(lt/2-92,it/2-30,184,60),t.strokeStyle="#ff3b3b",t.lineWidth=2,t.strokeRect(lt/2-92,it/2-30,184,60);const o=Math.max(0,3-e),a=Math.floor(o),c=Math.floor((o-a)*100);return t.fillStyle="#ff4b4b",t.font="bold 38px ui-monospace, Menlo, Consolas, monospace",t.textAlign="center",t.textBaseline="middle",t.fillText(`00:0${a}:${String(c).padStart(2,"0")}`,lt/2,it/2+2),t.lineWidth=3,t.strokeStyle="#2f6bff",t.beginPath(),t.moveTo(40,it-30),t.bezierCurveTo(120,it-60,200,it,lt-40,it-40),t.stroke(),t.strokeStyle="#ff2a2a",t.beginPath(),t.moveTo(40,it-44),t.bezierCurveTo(140,it-10,220,it-70,lt-40,it-52),t.stroke(),"#c2202a"}title(e){const t=this.g;t.fillStyle="#020306",t.fillRect(0,0,lt,it);const i=hl(Js(e/.8))*(1-hl(Js((e-1.5)/.5))),s=-60+e*260,r=t.createRadialGradient(s,it/2,0,s,it/2,120);return r.addColorStop(0,`rgba(140,200,255,${.5*i})`),r.addColorStop(1,"rgba(140,200,255,0)"),t.fillStyle=r,t.fillRect(0,0,lt,it),t.fillStyle=`rgba(150,210,255,${.6*i})`,t.fillRect(0,it/2-.5,lt,1),t.textAlign="center",t.textBaseline="middle",t.font='bold 44px "Arial Black", Impact, system-ui, sans-serif',t.fillStyle=`rgba(235,240,245,${i})`,t.fillText("ZERO HOUR",lt/2,it/2-4),t.font="12px system-ui, sans-serif",t.fillStyle=`rgba(180,190,200,${i*.8})`,t.fillText("COMING SOON",lt/2,it/2+30),"#3a5a80"}grade(e){const t=this.g;t.globalCompositeOperation="soft-light",t.fillStyle="rgba(20,90,110,0.35)",t.fillRect(0,0,lt,it),t.globalCompositeOperation="source-over";const i=t.createRadialGradient(lt/2,it/2,it*.3,lt/2,it/2,lt*.7);i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,0.55)"),t.fillStyle=i,t.fillRect(0,0,lt,it);const s=Math.floor(e*Gh);t.fillStyle="rgba(255,255,255,0.05)";for(let r=0;r<160;r++)t.fillRect(An(r+s*31)*lt,An(r*7+s)*it,1,1);t.fillStyle="#000",t.fillRect(0,0,lt,22),t.fillRect(0,it-22,lt,22)}}const Tr=[[2200,new Ze("#ff9438")],[3e3,new Ze("#ffbd7a")],[4200,new Ze("#ffe2c2")],[6500,new Ze("#dfe9ff")]];function G1(n,e=new Ze){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<Tr.length-1;i++){const[s,r]=Tr[i],[o,a]=Tr[i+1];if(t<=o)return e.copy(r).lerp(a,(t-s)/(o-s))}return e.copy(Tr[Tr.length-1][1])}function jo(n,e=new Ze){return n.color?e.set(n.color):G1(n.temp,e)}const Gi="#23262e";function cn(){return new xi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Uo(n,e){const t=new rf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function li(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:r=0}={}){const o=new xa(16777215,0,i,2);return o.position.set(s,e,r),t&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=n,o.userData.canShadow=o.castShadow,o}const V1={ceiling(n,e){const t=n.y??e-.14;return{parts:[ee(ft(.012,.012,e-t-.05,ce(Gi),8),0,t+.05,0)],glow:[ee(ft(.27,.27,.055,cn(),40),0,t,0)],lights:[Uo(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new mt(new xs(.17,32,20),cn());return i.position.set(0,t,0),{parts:[ee(ft(.006,.006,e-t-.15,ce(Gi),6),0,t+.15,0),ee(ft(.04,.05,.05,ce(Gi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[Uo(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>ee(ft(.055,.045,.1,cn(),20),s,t-.05,0));return{parts:[ee(_e(.95,.03,.05,ce(Gi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[Uo(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=ft(.14,.19,.3,cn(),32);return{parts:[ee(ft(.15,.16,.025,ce(Gi,{rough:.4,metal:.5})),0,0,0),ee(ft(.011,.011,1.3,ce(Gi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[ee(e,0,1.28,0)],lights:[li(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[ee(ft(.065,.075,.02,ce(Gi,{rough:.4,metal:.5})),0,e,0),ee(ft(.01,.01,.18,ce(Gi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[ee(ft(.085,.125,.17,cn(),28),0,e+.18,0)],lights:[li(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(li((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[ee(_e(t,.022,.022,cn(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=ce("#c9a25a",{rough:.28,metal:.85}),s=cn(),r=[ee(ft(.008,.008,e-t-.12,i,8),0,t+.12,0),ee(ft(.07,.03,.06,i,20),0,e-.06,0),ee(new mt(new xs(.075,24,16),i),0,t+.05,0),ee(ft(.02,.05,.12,i,16),0,t-.1,0)],o=new mt(new ss(.4,.008,8,64),i);o.rotation.x=Math.PI/2,r.push(ee(o,0,t-.02,0));const a=[],c=6;for(let u=0;u<c;u++){const l=u/c*Math.PI*2,d=Math.cos(l)*.4,h=Math.sin(l)*.4,f=_e(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-l,r.push(ee(f,0,t+.03,0)),r.push(ee(ft(.028,.02,.05,i,14),d,t+.03,h));const _=new mt(new xs(.038,16,12),s);_.scale.y=1.35,a.push(ee(_,d,t+.12,h))}for(let u=0;u<12;u++){const l=(u+.5)/12*Math.PI*2,d=new mt(new ru(.022),s);d.scale.y=1.8,a.push(ee(d,Math.cos(l)*.4,t-.09,Math.sin(l)*.4))}return{parts:r,glow:a,lights:[li(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=ce("#b8925a",{rough:.35,metal:.75});return{parts:[ee(_e(.07,.16,.02,t,{r:.006}),0,e-.08,.11),ee(_e(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[ee(ft(.05,.05,.2,cn(),24),0,e-.1,.2)],lights:[li(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),li(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(li((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:o,z:.35}))}return{parts:[ee(_e(t,.045,.04,ce("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[ee(_e(t-.02,.014,.012,cn(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=ce("#1d1f24",{rough:.45,metal:.4}),r=Math.max(2,Math.round(i/.55)),o=[ee(_e(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let l=0;l<r;l++){const d=-i/2+i/r*(l+.5);o.push(ee(ft(.008,.008,.05,s,8),d,t-.085,0)),o.push(ee(ft(.035,.04,.12,s,18),d,t-.2,0)),a.push(ee(ft(.03,.03,.006,cn(),18),d,t-.206,0))}const c=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let l=0;l<c;l++){const d=-i/2+i/c*(l+.5),h=Uo((n.intensity??18)/c,t-.22);h.position.x=d,h.target.position.x=d,l>0&&(h.castShadow=!1,h.userData.canShadow=!1),u.push(h)}return{parts:o,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(li((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[ee(_e(i,.02,.07,ce("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[ee(_e(i-.02,.008,.05,cn(),{r:.002}),0,t-.026,0)],lights:r,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),r=[];for(let o=0;o<s;o++){const a=-i/2+i/s*(o+.5);r.push(li((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[ee(_e(i,.1,.035,ce("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),ee(_e(i,.02,.16,ce("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[ee(_e(i-.04,.012,.012,cn(),{r:.003}),0,t+.03,-.02)],lights:r,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=ce("#2b2e33",{rough:.55,metal:.35});return{parts:[ee(ft(.05,.06,.5,t,20),0,e,0),ee(ft(.075,.075,.025,t,24),0,e+.58,0)],glow:[ee(ft(.052,.052,.08,cn(),20),0,e+.5,0)],lights:[li(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},switch(n){const e=n.y??1.2;return{parts:[ee(_e(.085,.125,.012,ce("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[ee(_e(.032,.062,.014,cn(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=ce("#3a3d44",{rough:.6});return{parts:[ee(_e(.075,.12,.012,ce("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),ee(_e(.03,.028,.004,t,{r:.003}),0,e+.014,.118),ee(_e(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[ee(_e(.012,.012,.006,cn(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=ce("#9aa0a8",{rough:.35,metal:.7}),s=new Qt;for(let r=0;r<4;r++){const o=ee(_e(.62,.012,.13,ce("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Qt;a.add(o),a.rotation.y=r*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[ee(ft(.012,.012,e-t-.12,i,8),0,t+.12,0),ee(ft(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[ee(new mt(new xs(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),cn()),0,t+.04,0)],lights:n.hasLight===!1?[]:[li(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=ce("#1c1e22",{rough:.55}),r=ce("#2c3036",{rough:.45,metal:.3}),o=(v,m,g,b,L)=>{const w=new mt(v,m);return w.position.set(g,b,L),w},a=(v,m,g,b=r)=>o(new ss(v,m,6,48),b,0,t,g),c=o(new Yn(i,i,.11,48,1,!0),s,0,t,0);c.rotation.x=Math.PI/2,c.material=s.clone(),c.material.side=ci;const u=v=>Array.from({length:8},(m,g)=>{const b=o(new Yn(.0025,.0025,i*2-.01,4),r,0,t,v);return b.rotation.z=g*Math.PI/8,b}),l=o(new Yn(.065,.075,.07,28),s,0,t,-.085);l.rotation.x=Math.PI/2;const d=o(new Yn(.035,.035,.008,24),ce("#3a3e46",{rough:.4,metal:.4}),0,t,.06);d.rotation.x=Math.PI/2;const h=new Qt;for(let v=0;v<3;v++){const m=new Qt;m.add(ee(_e(.12,.075,.006,ce("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),m.rotation.z=v*Math.PI*2/3,h.add(m)}h.position.set(0,t,.012);const f=v=>ee(_e(.022,t-e+.01,.035,s,{r:.008}),v,e+.02,0),_=v=>{const m=o(new Yn(.026,.026,.02,20),r,v,t,0);return m.rotation.z=Math.PI/2,m};return{parts:[ee(_e(.38,.035,.2,s,{r:.016}),0,e,-.01),ee(ft(.022,.022,.014,r,20),.12,e+.035,.05),f(-i-.014),f(i+.014),_(-i-.03),_(i+.03),c,l,d,h,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:h,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=ce(Gi,{rough:.5,metal:.3}),t=new Qt;for(let i=0;i<3;i++){const s=new Qt;s.add(ee(_e(.16,.06,.01,ce("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[ee(ft(.16,.18,.03,e,24),0,0,0),ee(ft(.015,.015,.97,e,8),0,.03,0),ee(ft(.07,.07,.12,e,20),0,1,0),ee(new mt(new ss(.2,.008,6,40),e),0,1.05,.09),t],glow:[ee(_e(.02,.02,.01,cn()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new xi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new H1;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[ee(_e(t+.03,t*.58,.04,ce("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[ee(_e(.3,.02,.18,ce("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),ee(_e(.06,.03,.03,ce("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[ee(_e(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?1.1:.3,lights:[li(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[ee(_e(t,.065,.12,ce("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),ee(_e(t-.04,.045,.004,ce("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[ee(_e(.05,.008,.004,cn(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=ce("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[ee(ft(.11,.12,.02,t,20),0,0,0),ee(ft(.012,.012,e-.1,t,8),0,.02,0)],ee(_e(.14,.2,.13,t,{r:.015}),0,e-.1,0),ee(ft(.045,.045,.006,ce("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),ee(ft(.018,.018,.006,ce("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[ee(_e(.012,.012,.004,cn()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return Vh(n,"#9cc8ff")},fridge(){const n=ce("#c5c9d0",{rough:.35,metal:.5}),e=ce("#70747c",{metal:.7,rough:.3});return{parts:[ee(_e(.7,1.92,.68,n,{r:.025}),0,0,0),ee(_e(.66,.008,.005,ce("#7c8088"),{r:0}),0,1.25,.34),ee(_e(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),ee(_e(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[ee(_e(.06,.02,.006,cn(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Vh(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[ee(_e(.07,.05,.025,ce("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[ee(_e(.012,.012,.004,cn(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=ce("#2b3038",{rough:.35,metal:.6}),e=ce("#15171b",{rough:.8}),t=ce("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,r=.57,o=(C,I,M=.022,p=n)=>{const x=new W(0,C[0],C[1]),A=new W(0,I[0],I[1]),P=new mt(new Yn(M,M,x.distanceTo(A),12),p);return P.position.copy(x).add(A).multiplyScalar(.5),P.quaternion.setFromUnitVectors(new W(0,1,0),A.clone().sub(x).normalize()),P},a=C=>{const I=[],M=new mt(new ss(i,.03,10,48),e),p=new mt(new ss(i-.035,.011,8,48),t);for(const A of[M,p])A.rotation.y=Math.PI/2,A.position.set(0,s,C),I.push(A);for(let A=0;A<8;A++){const P=new mt(new Yn(.003,.003,(i-.04)*2,4),t);P.rotation.x=A*Math.PI/8,P.position.set(0,s,C),I.push(P)}const x=new mt(new Yn(.03,.03,.1,16),t);return x.rotation.z=Math.PI/2,x.position.set(0,s,C),I.push(x),I},c=[.3,-.05],u=[.8,-.2],l=[.9,.4],d=[.7,.46],h=new mt(new Yn(.075,.075,.07,24),ce("#3a3f48",{rough:.5,metal:.4}));h.rotation.z=Math.PI/2,h.position.set(0,s,-r);const f=new mt(new Yn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,c[0],c[1]);const _=o([c[0]+.16,c[1]+.03],[c[0]-.16,c[1]-.03],.012,t);_.position.x=.07;const v=Math.atan2(d[1]-c[1],d[0]-c[0]),m=[(c[0]+d[0])/2,(c[1]+d[1])/2],g=[Math.sin(v)*.06,-Math.cos(v)*.06],b=new mt(new Xn(.09,.4,.085),ce("#1d2026",{rough:.45}));b.rotation.x=v,b.position.set(0,m[0]+g[0]*.9,m[1]+g[1]*.9);const L=new mt(new Xn(.094,.16,.012),cn());L.rotation.x=v,L.position.set(0,m[0]+g[0]*1.55,m[1]+g[1]*1.55);const w=ee(_e(.15,.05,.26,e,{r:.02}),0,.93,-.28),T=new mt(new Yn(.014,.014,.62,12),e);return T.rotation.z=Math.PI/2,T.position.set(0,1.02,.34),{parts:[...a(-r),...a(r),h,f,_,b,w,T,o(c,d,.03),o(c,u,.024),o(u,l,.022),o(d,l,.03),o(c,[s,-r],.015),o([u[0]-.03,u[1]-.01],[s,-r],.014),o(d,[s,r],.018),o(u,[.93,-.25],.014,t),o(l,[1.02,.34],.016)],glow:[L],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[ee(_e(e,e,e,ce("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[ee(_e(.03,.03,.006,cn()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function Vh(n,e){const r=ce("#eef0f2",{rough:.45}),o=ce("#b9bec7",{rough:.25,metal:.8}),a=ce("#2a2e36",{rough:.5}),c=new Qt,u=new xi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),l=ee(new mt(new iu(.14,32),u),0,.4,.6/2+.01);for(let h=0;h<3;h++){const f=ee(_e(.025,.1,.01,ce("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),_=new Qt;_.add(f),_.rotation.z=h*Math.PI*2/3,c.add(_)}c.position.set(0,.4,.6/2+.012);const d=new mt(new ss(.17,.022,10,40),o);return d.position.set(0,.4,.6/2+.012),{parts:[ee(_e(.6,.85,.6,r,{r:.03}),0,0,0),ee(_e(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),ee(ft(.03,.03,.02,o,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),d,c],glow:[l,ee(_e(.03,.012,.006,cn(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:c,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Ar=null;function W1(){if(Ar)return Ar;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Ar=new os(n),Ar.userData.shared=!0,Ar}const Wh=new Ze,$h={switch:.14,outlet:.14,sconce:.2,mirror:.15};class $1{constructor(e,t){this.cfg=e,this.id=e.id;const i=V1[e.type](e,t);this.group=new Qt,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=Yi.degToRad(e.rot||0),this.model=new Qt,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const c of[...i.parts,...i.glow])c.position.y-=this.pivotY,c.castShadow=!1,c.receiveShadow=!1,this.model.add(c);this.group.add(this.model),this.glow=i.glow.map(c=>c.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const c of this.glow)c.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new ca(new Xr({map:W1(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],$h[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,$h[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const c of this.lights)this.group.add(c),c.target&&this.group.add(c.target);const[s,r,o,a]=i.hit;this.hit=new mt(new Xn(s,r,o),new hi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Ze("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,jo(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=k1(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&this.lightOn&&this.level>.02&&this.movie.tick(e)){for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(Wh.set("#5b6b93")),s.color.copy(Wh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}const Xh=new vi,No=new W;class Mf extends am{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new kt(e,3)),this.setAttribute("uv",new kt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Mc(t,6,1);return this.setAttribute("instanceStart",new Di(i,3,0)),this.setAttribute("instanceEnd",new Di(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Mc(t,6,1);return this.setAttribute("instanceColorStart",new Di(i,3,0)),this.setAttribute("instanceColorEnd",new Di(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new J0(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Xh.setFromBufferAttribute(t),this.boundingBox.union(Xh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)No.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(No)),No.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(No));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ot},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Zn.line={uniforms:Es.merge([Ge.common,Ge.fog,Ge.line]),vertexShader:`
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
		`};class yf extends mn{constructor(e){super({type:"LineMaterial",uniforms:Es.clone(Zn.line.uniforms),vertexShader:Zn.line.vertexShader,fragmentShader:Zn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const dl=new tn,qh=new W,Yh=new W,Cn=new tn,Rn=new tn,wi=new tn,fl=new W,pl=new nn,Pn=new mm,Kh=new W,Fo=new vi,Oo=new Yr,Ei=new tn;let Ci,Ms;function Zh(n,e,t){return Ei.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Ei.multiplyScalar(1/Ei.w),Ei.x=Ms/t.width,Ei.y=Ms/t.height,Ei.applyMatrix4(n.projectionMatrixInverse),Ei.multiplyScalar(1/Ei.w),Math.abs(Math.max(Ei.x,Ei.y))}function X1(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Pn.start.fromBufferAttribute(s,a),Pn.end.fromBufferAttribute(r,a),Pn.applyMatrix4(t);const u=new W,l=new W;Ci.distanceSqToSegment(Pn.start,Pn.end,l,u),l.distanceTo(u)<Ms*.5&&e.push({point:l,pointOnLine:u,distance:Ci.origin.distanceTo(l),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function q1(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,u=a.attributes.instanceEnd,l=Math.min(a.instanceCount,c.count),d=-e.near;Ci.at(1,wi),wi.w=1,wi.applyMatrix4(e.matrixWorldInverse),wi.applyMatrix4(i),wi.multiplyScalar(1/wi.w),wi.x*=r.x/2,wi.y*=r.y/2,wi.z=0,fl.copy(wi),pl.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,f=l;h<f;h++){if(Cn.fromBufferAttribute(c,h),Rn.fromBufferAttribute(u,h),Cn.w=1,Rn.w=1,Cn.applyMatrix4(pl),Rn.applyMatrix4(pl),Cn.z>d&&Rn.z>d)continue;if(Cn.z>d){const L=Cn.z-Rn.z,w=(Cn.z-d)/L;Cn.lerp(Rn,w)}else if(Rn.z>d){const L=Rn.z-Cn.z,w=(Rn.z-d)/L;Rn.lerp(Cn,w)}Cn.applyMatrix4(i),Rn.applyMatrix4(i),Cn.multiplyScalar(1/Cn.w),Rn.multiplyScalar(1/Rn.w),Cn.x*=r.x/2,Cn.y*=r.y/2,Rn.x*=r.x/2,Rn.y*=r.y/2,Pn.start.copy(Cn),Pn.start.z=0,Pn.end.copy(Rn),Pn.end.z=0;const v=Pn.closestPointToPointParameter(fl,!0);Pn.at(v,Kh);const m=Yi.lerp(Cn.z,Rn.z,v),g=m>=-1&&m<=1,b=fl.distanceTo(Kh)<Ms*.5;if(g&&b){Pn.start.fromBufferAttribute(c,h),Pn.end.fromBufferAttribute(u,h),Pn.start.applyMatrix4(o),Pn.end.applyMatrix4(o);const L=new W,w=new W;Ci.distanceSqToSegment(Pn.start,Pn.end,w,L),t.push({point:w,pointOnLine:L,distance:Ci.origin.distanceTo(w),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}class Y1 extends mt{constructor(e=new Mf,t=new yf({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)qh.fromBufferAttribute(t,o),Yh.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+qh.distanceTo(Yh);const r=new Mc(s,2,1);return e.setAttribute("instanceDistanceStart",new Di(r,1,0)),e.setAttribute("instanceDistanceEnd",new Di(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ci=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;Ms=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Oo.copy(a.boundingSphere).applyMatrix4(o);let u;if(i)u=Ms*.5;else{const d=Math.max(s.near,Oo.distanceToPoint(Ci.origin));u=Zh(s,d,c.resolution)}if(Oo.radius+=u,Ci.intersectsSphere(Oo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Fo.copy(a.boundingBox).applyMatrix4(o);let l;if(i)l=Ms*.5;else{const d=Math.max(s.near,Fo.distanceToPoint(Ci.origin));l=Zh(s,d,c.resolution)}Fo.expandByScalar(l),Ci.intersectsBox(Fo)!==!1&&(i?X1(this,t):q1(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(dl),this.material.uniforms.resolution.value.set(dl.z,dl.w))}}const Wn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},ml={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},K1={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Sf={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Bo=72,Z1=2.5,J1=.02;class j1{constructor(e){this.cfg=e,this.id=e.id,this.group=new Qt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=Sf[e.wall];const t=new Qt;t.position.z=.1+.105;const i=ce("#f3f4f6",{rough:.35});this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=_e(.8,.012,.075,ce("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Qt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new os(this.canvas),this.tex.colorSpace=_n;const s=ce("#fbfbfc",{rough:.18}),r=ce("#d9dce1",{rough:.5}),o=[];for(let c=0;c<7;c++)o.push(ee(_e(.84,.004,.008,r,{r:0}),0,.145,-.075+c*.022));this.screen=new mt(new Fi(.1,.0375),new hi({map:this.tex,toneMapped:!1})),t.add(ee(_e(.94,.29,.21,i,{r:.05}),0,-.145,0),ee(_e(.9,.2,.012,s,{r:.006}),0,-.075,.104),ee(_e(.82,.03,.09,ce("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),ee(_e(.94,.006,.012,ce("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...o,ee(_e(.115,.05,.004,ce("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),ee(this.screen,.3,.005,.1135),ee(_e(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot),this.shown=null,this.drawScreen({on:!1}),t.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new xa(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const a=new Mf;a.setPositions(new Float32Array(Bo*6)),a.setColors(new Float32Array(Bo*6)),this.flowPos=a.attributes.instanceStart.data,this.flowCol=a.attributes.instanceColorStart.data,this.flowPos.setUsage(Lu),this.flowCol.setUsage(Lu),this.flow=new Y1(a,new yf({linewidth:2.4,vertexColors:!0,blending:ta,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=J1-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.seeds=Array.from({length:Bo},(c,u)=>({phase:u*.618034%1,u:u*.381966%1*2-1,speed:.8+u*.7548%1*.5,wobble:u*2.399%(Math.PI*2)})),this.hit=new mt(new Xn(1.2,.6,.6),new hi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Ze(Wn.cool),this.goalColor=this.color.clone(),this.speed=ml.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new Ze(Wn[e.mode]||Wn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Wn[e.mode]||Wn.cool),this.speed=ml[e.fan]??ml.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:K1[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=Yi.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;return this.flow.visible=i,i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=Yi.degToRad(this.angle),s=Math.sin(i),r=Math.cos(i),{r:o,g:a,b:c}=this.color,u=(l,d,h,f)=>{const _=Z1*d,v=.36+.5*d,m=Math.sin(this.clock*1.6+l.wobble+d*5)*.035*d,g=-s*_-.35*d*d,b=Math.max(0,this.floorY-g);h[f]=l.u*(v+b*.5)+m,h[f+1]=g+b,h[f+2]=r*_+b*.6};for(let l=0;l<Bo;l++){const d=this.seeds[l],h=(d.phase+this.clock*this.speed*d.speed)%1,f=Math.max(0,h-.085);u(d,h,e.array,l*6),u(d,f,e.array,l*6+3);const _=Math.pow(Math.sin(Math.PI*h),.7)*this.power*1.25;t.array[l*6]=o*_,t.array[l*6+1]=a*_,t.array[l*6+2]=c*_,t.array[l*6+3]=o*_*.1,t.array[l*6+4]=a*_*.1,t.array[l*6+5]=c*_*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class Q1{constructor(e){this.cfg=e,this.id=e.id,this.group=new Qt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=Sf[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new os(this.canvas),this.tex.colorSpace=_n;const t=new Qt;t.position.z=.11,this.led=new xi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(ee(_e(.11,.14,.022,ce("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),ee(new mt(new Fi(.084,.105),new hi({map:this.tex,toneMapped:!1})),0,.008,.0125),ee(_e(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new xa(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new mt(new Xn(.45,.45,.4),new hi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Ze(Wn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new Ze(Wn[e.mode]||Wn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Wn[e.mode]||Wn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const eM=n=>n.type==="thermostat"?new Q1(n):new j1(n),da=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Fn=.04,tM=1/0,nM=.45,Jh=.6;function jh(n,e,t,i){const s=2*i+1;let r=Float32Array.from(n);const o=new Float32Array(e*t);for(let a=0;a<3;a++){for(let c=0;c<t;c++){const u=c*e;let l=0;for(let d=0;d<=i&&d<e;d++)l+=r[u+d];for(let d=0;d<e;d++)o[u+d]=l/s,d+i+1<e&&(l+=r[u+d+i+1]),d-i>=0&&(l-=r[u+d-i])}for(let c=0;c<e;c++){let u=0;for(let l=0;l<=i&&l<t;l++)u+=o[l*e+c];for(let l=0;l<t;l++)r[l*e+c]=u/s,l+i+1<t&&(u+=o[(l+i+1)*e+c]),l-i>=0&&(u-=o[(l-i)*e+c])}}return r}const Qh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function iM(n,e,t){const i=new Qt,s=new Map,{minX:r,minZ:o,maxX:a,maxZ:c}=t.bounds,u=Math.max(1,Math.ceil((a-r)/Fn)),l=Math.max(1,Math.ceil((c-o)/Fn)),d=n.roomParts.filter(T=>T.level===t.id),h=[...new Set(d.map(T=>T.id))],f=new Int16Array(u*l).fill(-1);for(const T of d){const C=h.indexOf(T.id),I=Math.max(0,Math.floor((T.x-r)/Fn)),M=Math.min(u,Math.ceil((T.x+T.w-r)/Fn)),p=Math.max(0,Math.floor((T.z-o)/Fn)),x=Math.min(l,Math.ceil((T.z+T.d-o)/Fn));for(let A=p;A<x;A++)f.fill(C,A*u+I,A*u+M)}const _=new Set(e.flatMap(T=>T.members)),v=n.lights.filter(T=>T.level===t.id&&!T.plate&&(_.has(T.id)||!T.dumb&&!T.device));if(!v.length)return{group:i,meshes:s};const m=v.map(T=>h.indexOf(T.room)),g=h.map((T,C)=>v.map((I,M)=>M).filter(I=>m[I]===C)),b=new Int16Array(u*l).fill(-1),L=new Float32Array(u*l).fill(1/0);for(let T=0;T<l;T++){const C=o+(T+.5)*Fn;for(let I=0;I<u;I++){const M=f[T*u+I];if(M<0)continue;const p=r+(I+.5)*Fn;let x=1/0,A=-1;for(const P of g[M]){const G=p-v[P].pos[0],H=C-v[P].pos[1],D=G*G+H*H;D<x&&(x=D,A=P)}b[T*u+I]=A,L[T*u+I]=Math.sqrt(x)}}const w=Math.max(1,Math.round(nM/Fn));return e.forEach((T,C)=>{const I=new Set(v.map((X,K)=>T.members.includes(X.id)?K:-1).filter(X=>X>=0));if(!I.size)return;const M=new Set([...I].map(X=>h.indexOf(v[X].room)));let p=0;const x=[...I];for(let X=0;X<x.length;X++)for(let K=X+1;K<x.length;K++)p=Math.max(p,Math.hypot(v[x[X]].pos[0]-v[x[K]].pos[0],v[x[X]].pos[1]-v[x[K]].pos[1]));const A=Math.max(Jh+.3,Math.min(tM,1.05*p/2)),P=new Float32Array(u*l);for(let X=0;X<u*l;X++)I.has(b[X])&&L[X]<A&&M.has(f[X])&&(P[X]=1);for(const X of I){const[K,Ae]=v[X].pos,Ke=Math.ceil(Jh/Fn),ke=Math.round((K-r)/Fn),pt=Math.round((Ae-o)/Fn);for(let $t=Math.max(0,pt-Ke);$t<Math.min(l,pt+Ke+1);$t++)for(let st=Math.max(0,ke-Ke);st<Math.min(u,ke+Ke+1);st++)(st-ke)**2+($t-pt)**2<=Ke*Ke&&M.has(f[$t*u+st])&&(P[$t*u+st]=1)}const G=new Float32Array(u*l);for(let X=0;X<u*l;X++)M.has(f[X])&&(G[X]=1);const H=jh(P,u,l,w),D=jh(G,u,l,w),O=new Float32Array(u*l);for(let X=0;X<u*l;X++)O[X]=G[X]&&D[X]>.001?H[X]/D[X]:0;const y=document.createElement("canvas");y.width=u,y.height=l;const F=y.getContext("2d"),U=F.createImageData(u,l),V=new Ze(T.color||da[C%da.length]),[B,le,oe]=[V.r*255,V.g*255,V.b*255];for(let X=0;X<u*l;X++){const K=O[X],Ae=Qh(.4,.5,K),Ke=Ae*(1-Qh(.5,.62,K)),ke=Ae*.32+Ke*.68;U.data[X*4]=B,U.data[X*4+1]=le,U.data[X*4+2]=oe,U.data[X*4+3]=Math.round(ke*255)}F.putImageData(U,0,0);const De=new os(y);De.colorSpace=_n;const Be=new mt(new Fi(u*Fn,l*Fn),new hi({map:De,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Be.rotation.x=-Math.PI/2,Be.position.set(r+u*Fn/2,.008+(e.length-C)*.002,o+l*Fn/2),Be.renderOrder=2+e.length-C;const qe=new Uint8Array(u*l);for(let X=0;X<u*l;X++)qe[X]=O[X]>.45?1:0;Be.userData={kind:"zone",id:T.id,level:0,goal:0,mask:qe,W:u,H:l},i.add(Be),s.set(T.id,Be)}),{group:i,meshes:s}}const sM=4;function rM(){const n=new xi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new mt(new nu(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new mt(new xs(.12,20,14),n);t.position.y=1.08+.12;const i=new Qt;i.add(e,t);const s=new mt(new ou(.22,.3,40),new hi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ci}));s.rotation.x=-Math.PI/2,s.position.y=.01;const r=new Qt;return r.add(i,s),r.visible=!1,{g:r,person:i,mat:n,ring:s}}function oM(n,e){const t=new Map,i=n.furniture.filter(c=>c.type==="bed"&&Array.isArray(c.pos)),s=c=>n.roomParts.filter(u=>u.id===c),r=new Set(n.rooms.filter(c=>c.showHuman===!1).map(c=>c.id)),o=(c,u,l)=>c.find(d=>u>=d.x&&u<=d.x+d.w&&l>=d.z&&l<=d.z+d.d);for(const c of n.lights.filter(u=>u.type==="presence")){const u=rM();e(c.level)?.add(u.g),t.set(c.id,{cfg:c,...u,state:null,level:0,goal:0,clock:0,target:new W,lying:!1})}function a(c,u){const{cfg:l}=c,d=s(l.room);if(u.inBed){const m=i.filter(g=>o(d,g.pos[0],g.pos[1])).sort((g,b)=>Math.hypot(g.pos[0]-l.pos[0],g.pos[1]-l.pos[1])-Math.hypot(b.pos[0]-l.pos[0],b.pos[1]-l.pos[1]))[0];if(m)return c.lying=!0,c.target.set(m.pos[0],.5,m.pos[1]),c.yaw=Yi.degToRad(m.rot||0),!0}c.lying=!1;const h=Yi.degToRad(l.rot||0);let f,_;if(Number.isFinite(u.distance)&&u.distance>0)f=l.pos[0]+Math.sin(h)*u.distance,_=l.pos[1]+Math.cos(h)*u.distance;else{const m=d[0];f=m?m.x+m.w/2:l.pos[0],_=m?m.z+m.d/2:l.pos[1]}let v=null;for(const m of d){const g=Math.min(Math.max(f,m.x+.3),m.x+m.w-.3),b=Math.min(Math.max(_,m.z+.3),m.z+m.d-.3),L=Math.hypot(g-f,b-_);(!v||L<v.d)&&(v={d:L,cx:g,cz:b})}return v&&(f=v.cx,_=v.cz),c.target.set(f,0,_),c.yaw=Math.atan2(l.pos[0]-f,l.pos[1]-_),!0}return{figures:t,set(c,u){const l=t.get(c);if(!l)return;l.state=u;const d=!r.has(l.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(l,u);l.goal=d?1:0,d&&l.level<.01&&l.g.position.copy(l.target)},update(c){let u=!1;for(const l of t.values()){const d=1-Math.exp(-c*sM);if(Math.abs(l.goal-l.level)>.003?(l.level+=(l.goal-l.level)*d,u=!0):l.level=l.goal,l.g.visible=l.level>.01,!l.g.visible)continue;l.mat.opacity=.85*l.level,l.ring.material.opacity=(l.lying?0:.55)*l.level;const h=l.target.clone().sub(l.g.position);h.length()>.005&&(l.g.position.addScaledVector(h,1-Math.exp(-c*3)),u=!0),l.g.rotation.y=l.yaw||0,l.person.rotation.x=l.lying?-Math.PI/2:0,l.person.position.set(0,l.lying?.18:0,l.lying?.66:0),l.state?.moving&&!l.lying?(l.clock+=c,l.person.rotation.z=Math.sin(l.clock*3.2)*.06,l.person.position.y=Math.abs(Math.sin(l.clock*3.2))*.03,u=!0):l.person.rotation.z=0}return u}}}const bf=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],aM=n=>bf.some(e=>n[e]),lM=n=>n.userData?.live===!0;function wf(n){return!lM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function cM(n){return wf(n)?["bake",n.type,...bf.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function gl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=h=>{for(let f=h.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(h,f)=>{for(let _=h;_&&_!==f;_=_.parent)if(!_.visible)return!1;return!0},r=[];n.traverse(h=>{h.isMesh&&!h.isInstancedMesh&&!h.isSkinnedMesh&&!h.isBatchedMesh&&!h.morphTargetInfluences&&r.push(h)});const o=new Map,a=[],c=[],u=new nn;for(const h of r){if(e(h)||t(h)||h.userData.batched)continue;const f=i(h);if(!s(h,f))continue;const _=h.geometry;if(!_?.attributes?.position||_.attributes.position.itemSize!==3||_.isInstancedBufferGeometry)continue;const v=_.index?_.toNonIndexed():_.clone();c.push(v),v.attributes.normal||v.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(h.matrixWorld),v.applyMatrix4(u);const m=u.determinant()<0,g=v.attributes.position.count,b=[].concat(h.material),L=Array.isArray(h.material)&&v.groups.length?v.groups:[{start:0,count:g,materialIndex:0}];let w=!1;for(const T of L){const C=b[T.materialIndex];if(!C)continue;const I=Math.min(T.count,g-T.start);if(I<=0)continue;const M=`${cM(C)}|${h.castShadow}|${h.receiveShadow}|${h.renderOrder}|${h.layers.mask}`;o.has(f)||o.set(f,new Map);const p=o.get(f);p.has(M)||p.set(M,{mat:C,bake:wf(C),cast:h.castShadow,recv:h.receiveShadow,order:h.renderOrder,layers:h.layers.mask,parts:[]}),p.get(M).parts.push({g:v,start:T.start,count:I,color:C.color,vc:C.vertexColors,flip:m}),w=!0}w&&a.push(h)}const l=[],d=[];for(const[h,f]of o)for(const _ of f.values()){const v=_.parts.reduce((p,x)=>p+x.count,0),m=aM(_.mat),g=new Float32Array(v*3),b=new Float32Array(v*3),L=m?new Float32Array(v*2):null,w=_.bake?new Float32Array(v*3):null;let T=0;for(const p of _.parts){const x=p.g.attributes.position,A=p.g.attributes.normal,P=p.g.attributes.uv,G=p.g.attributes.color;for(let H=0;H<p.count;H++){let D=p.start+H;if(p.flip){const y=H%3;y&&(D+=y===1?1:-1)}const O=T+H;if(g[O*3]=x.getX(D),g[O*3+1]=x.getY(D),g[O*3+2]=x.getZ(D),b[O*3]=A.getX(D),b[O*3+1]=A.getY(D),b[O*3+2]=A.getZ(D),L&&(L[O*2]=P?P.getX(D):0,L[O*2+1]=P?P.getY(D):0),w){let y=p.color.r,F=p.color.g,U=p.color.b;p.vc&&G&&(y*=G.getX(D),F*=G.getY(D),U*=G.getZ(D)),w[O*3]=y,w[O*3+1]=F,w[O*3+2]=U}}T+=p.count}const C=new dn;C.setAttribute("position",new Jn(g,3)),C.setAttribute("normal",new Jn(b,3)),L&&C.setAttribute("uv",new Jn(L,2)),w&&C.setAttribute("color",new Jn(w,3)),C.computeBoundingSphere(),C.computeBoundingBox(),d.push(C);let I=_.mat;_.bake&&(I=_.mat.clone(),I.vertexColors=!0,I.color.setRGB(1,1,1),d.push(I));const M=new mt(C,I);M.castShadow=_.cast,M.receiveShadow=_.recv,M.renderOrder=_.order,M.layers.mask=_.layers,M.userData.batched=!0,_.mat.colorWrite===!1&&(M.userData.blocker=!0),M.matrixAutoUpdate=!1,h.add(M),l.push(M)}for(const h of c)h.dispose();for(const h of a)h.visible=!1,h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1;return{made:l,originals:a,dispose(){for(const h of l)h.removeFromParent();for(const h of a)h.visible=!0,h.matrixAutoUpdate=!0,h.matrixWorldAutoUpdate=!0;for(const h of d)h.dispose();l.length=0}}}const _l=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,uM=`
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
}`,hM=`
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
}`,ko=(n,e,t={})=>new Dn(Math.max(1,n),Math.max(1,e),{type:Bn,minFilter:wn,magFilter:wn,depthBuffer:!1,...t});class fM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:r=0}={}){this.renderer=e,this.samples=r,this.sceneA=ko(4,4,{depthBuffer:!0,samples:r}),this.sceneB=ko(4,4,{depthBuffer:!0,samples:r}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:ko(4,4),b:ko(4,4)})),this.down=new mn({uniforms:{tex:{value:null},texel:{value:new ot},threshold:{value:i},knee:{value:s}},vertexShader:_l,fragmentShader:uM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new mn({uniforms:{tex:{value:null},dir:{value:new ot}},vertexShader:_l,fragmentShader:hM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new mn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:_l,fragmentShader:dM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new ba(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),r=Math.ceil(t/4);for(const o of this.levels)o.a.setSize(s,r),o.b.setSize(s,r),s=Math.max(1,Math.ceil(s/2)),r=Math.max(1,Math.ceil(r/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const r=this.down.uniforms,o=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const l=this.levels[u],d=u===0?this.scene:this.levels[u-1].a;r.tex.value=d.texture,r.texel.value.set(1/d.width,1/d.height),r.threshold.value=u===0?this.threshold:0,this.pass(this.down,l.a),o.tex.value=l.a.texture,o.dir.value.set(1/l.a.width,0),this.pass(this.blur,l.b),o.tex.value=l.b.texture,o.dir.value.set(0,1/l.b.height),this.pass(this.blur,l.a)}const a=this.comp.uniforms;let c=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:c=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=c,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let wc=null;const Ec={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},ed="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function pM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const r=n.indexOf("#pragma unroll_loop_end",s),o=n.indexOf(t,s),a=n.indexOf(ed,o);if(r<0||o<0||o>r||a<0||a>r)return null;const c=o+t.length,u=a+ed.length;return`${n.slice(0,c)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(c,u)}
		} /* house3d */${n.slice(u)}`}function mM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(wc)return;wc={lightCull:n,oneTapLampShadows:e};const t=wt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[r,o,a,c]of s){const u=pM(i,o,a,c);u?(i=u,Ec[r]=!0):console.warn(`[house3d] lightCull: ${r} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),r=s<0?-1:i.indexOf("float getPointShadow(",s+10),o=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=o<0?-1:i.indexOf(") * 0.2;",o);o>0&&a>o&&(r<0||a<r)?(t.shadowmap_pars_fragment=`${i.slice(0,o)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Ec.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const gM=()=>wc,Tc="house3d.quality",_M=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function vM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function xM(){try{const n=localStorage.getItem(Tc);return n==="low"||n==="high"?n:null}catch{return null}}function MM(n){try{n==="low"||n==="high"?localStorage.setItem(Tc,n):localStorage.removeItem(Tc)}catch{}}function yM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&MM(n==="auto"?null:n);const e=vM(),t=xM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:_M.test(e)||i,source:"auto",gpu:e}}const ys=yM();console.info(`[house3d] quality: ${ys.low?"low":"high"} (${ys.source}; GPU: ${ys.gpu||"unknown"})`);const Ef="house3d:layout",uu="house3d.gfx",Tf=n=>{try{return localStorage.getItem(n)}catch{return null}},hu=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function Af(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=Tf(Ef);return e==="split"||e==="stack"?e:null}function SM(n){hu(Ef,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Cf={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Rf={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},bM=ys.low?{...Cf}:{...Rf},td={low:{...Cf},full:{...Rf}};function du(){try{return JSON.parse(Tf(uu)||"{}")||{}}catch{return{}}}const ti=()=>({...bM,...du()});function nd(n){return hu(uu,JSON.stringify({...du(),...n})),ti()}function wM(){return hu(uu,null),ti()}const EM=()=>Object.keys(du()).length>0;function Ac(){document.documentElement.classList.toggle("lowpower",!!ti().flatUI)}const TM="#0a0e1a",Gn=Yi.degToRad,zo=Yi.clamp,AM=6,CM=89,RM=.3,PM=1.2,Ho=1,LM=.35;function Pf(n,e,t,{onHover:i,onPick:s,onHold:r=null,onAmbiguous:o=null,onLevel:a=()=>{},onView:c=()=>{},level:u,background:l=TM,renderer:d=null,graphics:h=null}){const f={...ti(),...h};mM({lightCull:!!f.lightCull,oneTapLampShadows:!!f.fastShaders});const _=gM(),v=d||new f1({canvas:n,antialias:f.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,g=(R,q,ne={})=>n.addEventListener(R,q,{...ne,signal:m.signal});v.setPixelRatio(Math.min(window.devicePixelRatio||1,f.pixelRatio)),v.toneMapping=ma,v.toneMappingExposure=1.05,v.shadowMap.enabled=!0,v.shadowMap.type=Ur,v.shadowMap.autoUpdate=!1;const b=new z0;b.background=new Ze(l);const L=new Kn(24,1,.5,120),{minX:w,minZ:T,maxX:C,maxZ:I}=e.bounds,M=new W((w+C)/2,0,(T+I)/2),p=Math.max(C-w,I-T),x=new Map(e.levels.map(R=>[R.id,R]));let A=x.get(u)||e.levels[0];const P=e.camera.azimuth,G=e.camera.elevation,H=[];let D=null,O=3,y=!1;const F=new Map,U=new Map;let V=null;const B=.15;for(const R of e.levels){const q=new Qt;q.position.y=R.elevation;const ne=R1(e,R),he=L1(e.furniture.filter(ve=>ve.level===R.id));q.add(ne.group,he),b.add(q),F.set(R.id,{group:q,house:ne}),f.batch&&(H.push(gl(ne.group,{isScope:ve=>ve.parent===ne.group&&ve.isGroup})),H.push(gl(he)))}const le=H.flatMap(R=>R.made.filter(q=>q.userData.blocker));for(const R of le)R.visible=!1;const oe=new Map,De=oM(e,R=>F.get(R)?.group),Be=[],qe=[];for(const R of e.lights){const q=new $1(R,x.get(R.level).wallHeight);oe.set(R.id,q),F.get(R.level).group.add(q.group);for(const ne of q.lights)ne.userData.canShadow&&(ne.shadow.autoUpdate=!1,Be.push(ne.shadow),qe.push(ne))}const X={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},K=Math.max(1,Math.min(8,v.capabilities.maxTextures-7)),Ae=()=>f.lampShadows?Math.max(0,Math.min(K,f.lampShadowCap??K)):0,Ke=R=>R.lights.some(q=>q.intensity>0);function ke(R){if(f.shadowMix!==!1)return null;if(D?.castShadow)return"SpotLight";for(const q of R){const ne=q.lights.find(he=>he.userData.canShadow);if(ne)return ne.type}return null}const pt=(R,q)=>R.lights.some(ne=>ne.userData.canShadow&&(!q||ne.type===q));function $t(){const R=[...oe.values()].filter(ve=>ve.cfg.level===A.id).sort((ve,He)=>(f.lightBudget?Ke(He)-Ke(ve):0)||(X[ve.cfg.type]??9)-(X[He.cfg.type]??9)),q=ke(R),ne=[],he=new Set;for(const ve of R){if(ne.length>=Ae())break;pt(ve,q)&&!he.has(ve.cfg.room)&&(ne.push(ve),he.add(ve.cfg.room))}for(const ve of R){if(ne.length>=Ae())break;pt(ve,q)&&!ne.includes(ve)&&ne.push(ve)}for(const ve of oe.values()){const He=ne.includes(ve);for(const je of ve.lights)je.userData.canShadow&&(je.castShadow=He&&(!q||je.type===q))}}const st=new Map;for(const R of e.acs){const q=eM(R);st.set(R.id,q),F.get(R.level).group.add(q.group)}if(f.batch){const R=q=>q.userData?.anim===!0;for(const q of[...oe.values(),...st.values()])H.push(gl(q.group,{isScope:R}))}let Et=[];function Ut(){for(const[R,{group:q}]of F)q.visible=x.get(R).elevation<=A.elevation;for(const R of[...oe.values(),...st.values()])R.group.visible=R.cfg.level===A.id;Et=[...[...oe.values()].filter(R=>R.group.visible).map(R=>R.hit),...[...st.values()].filter(R=>R.group.visible).map(R=>R.hit),...F.get(A.id).house.floors],$t(),zt.target.position.set(M.x,A.elevation,M.z),V?.(),O=3}function St(R){const q=Gn(P),ne=Math.sin(q)*3.2+1.5,he=Math.cos(q)*3.2-1.5,ve=Gn(R-P),He=Math.cos(ve),je=Math.sin(ve);zt.position.set(M.x+ne*He+he*je,A.elevation+10,M.z+he*He-ne*je)}const Yt=new im(9348863,724503,.42);b.add(Yt);const zt=new ih(11124991,.6);zt.castShadow=!1,zt.shadow.mapSize.set(2048,2048);const an=zt.shadow.camera;an.left=an.bottom=-p*.85,an.right=an.top=p*.85,an.near=1,an.far=30,Ut(),zt.shadow.bias=-8e-4,zt.shadow.normalBias=.04,zt.shadow.radius=4,b.add(zt,zt.target);const Xt=Gn(e.north||0),rn=new W(Math.sin(Xt),0,-Math.cos(Xt)),Z=new W(Math.cos(Xt),0,Math.sin(Xt)),Lt=new ih(16771010,0);Lt.castShadow=!0,D=Lt,Lt.shadow.mapSize.setScalar(f.sunDetail),Object.assign(Lt.shadow.camera,{left:-p*.85,bottom:-p*.85,right:p*.85,top:p*.85,near:1,far:40}),Lt.shadow.bias=-8e-4,Lt.shadow.normalBias=.04,Lt.shadow.radius=3,b.add(Lt,Lt.target);const Dt=new Map;for(const R of e.openings){if(R.type!=="window")continue;const q=R.from[1]===R.to[1],ne=Math.abs(q?R.to[0]-R.from[0]:R.to[1]-R.from[1]),he=[(R.from[0]+R.to[0])/2,(R.from[1]+R.to[1])/2],ve=(He,je)=>e.roomParts.find(nt=>nt.level===R.level&&He>nt.x&&He<nt.x+nt.w&&je>nt.z&&je<nt.z+nt.d);for(const He of[1,-1]){const je=q?0:He,nt=q?He:0,ut=ve(he[0]-je*.15,he[1]-nt*.15);!ut||ve(he[0]+je*.15,he[1]+nt*.15)||(Dt.has(ut.id)||Dt.set(ut.id,[]),Dt.get(ut.id).push({nx:je,nz:nt,area:ne*Math.max(.3,(R.head??2.1)-(R.sill??.85)),level:R.level,mid:he,len:ne,sill:R.sill??.85,head:R.head??2.1}))}}const k=[];for(const[R,q]of Dt){const ne=e.roomParts.filter(At=>At.id===R),he=Math.min(...ne.map(At=>At.x)),ve=Math.max(...ne.map(At=>At.x+At.w)),He=Math.min(...ne.map(At=>At.z)),je=Math.max(...ne.map(At=>At.z+At.d)),nt=x.get(ne[0].level),ut=new xa(16773596,0,Math.max(ve-he,je-He)*1.3,1.4);ut.position.set((he+ve)/2,nt.elevation+nt.wallHeight*.75,(He+je)/2),b.add(ut),k.push({light:ut,wins:q,level:nt.id})}const S=[];for(const R of Dt.values())for(const q of R){const ne=x.get(q.level),he=ne.elevation+(q.sill+q.head)/2,ve=new rf(14674687,0,7,1.05,1,1.6);ve.position.set(q.mid[0]+q.nx*.25,he,q.mid[1]+q.nz*.25),ve.target.position.set(q.mid[0]-q.nx*2.4,ne.elevation,q.mid[1]-q.nz*2.4),ve.castShadow=!1,ve.visible=f.windowLight,b.add(ve,ve.target),S.push({beam:ve,w:q,level:ne.id})}const te=(R,q=null)=>{const ne=document.createElement("canvas");ne.width=ne.height=128;const he=ne.getContext("2d");if(q)he.fillStyle="rgba(10,14,24,.75)",he.beginPath(),he.arc(64,64,46,0,Math.PI*2),he.fill(),he.fillStyle=R,he.font="bold 64px system-ui, sans-serif",he.textAlign="center",he.textBaseline="middle",he.fillText(q,64,68);else{const He=he.createRadialGradient(64,64,0,64,64,64);He.addColorStop(0,R),He.addColorStop(.25,R),He.addColorStop(1,"rgba(255,200,120,0)"),he.fillStyle=He,he.fillRect(0,0,128,128)}const ve=new os(ne);return ve.colorSpace=_n,ve},se=new ca(new Xr({map:te("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));se.scale.setScalar(p*.16),se.visible=!1,b.add(se);const fe=new ca(new Xr({map:te("#ff6b5a","N"),transparent:!0,depthWrite:!1}));fe.scale.setScalar(.9),b.add(fe);let Te=null;function Ne(){const R=new W(M.x,A.elevation,M.z);fe.position.copy(R).addScaledVector(rn,p*.5+.45).setY(A.elevation+.35);const q=Te?Gn(Te.elevation):-1,ne=Math.max(0,Math.sin(q)),he=Math.min(1,Math.max(0,Te?Te.elevation/25:0)),ve=Te?Gn(Te.azimuth):0,He=rn.clone().multiplyScalar(Math.cos(ve)).addScaledVector(Z,Math.sin(ve)).multiplyScalar(Math.cos(q)).setY(Math.sin(q)).normalize();Lt.position.copy(R).addScaledVector(He,18),Lt.target.position.copy(R),Lt.intensity=ne>0?.6+2.6*he:0;for(const je of k){let nt=0,ut=0;for(const At of je.wins)nt+=At.area,ut+=At.area*Math.max(0,At.nx*He.x+At.nz*He.z);je.light.intensity=ne>0&&je.level===A.id?he*(.2*nt+.8*ut):0,je.light.color.set("#dfe9ff").lerp(new Ze("#ffe2b8"),Math.min(1,ut/Math.max(nt,.01)))}Lt.color.set("#ff9a52").lerp(new Ze("#fff3dc"),he),zt.intensity=.6*(1-he),Yt.intensity=.42+.3*he;for(const{beam:je,w:nt,level:ut}of S){const At=Math.max(0,nt.nx*He.x+nt.nz*He.z)*Math.cos(q);je.intensity=ne>0&&ut===A.id?he*nt.area*(2.2+9*At):0,je.color.set("#dfeaff").lerp(new Ze("#ffd7a0"),Math.min(1,At*1.5))}for(const je of F.values()){const nt=je.house.glass;nt&&(nt.emissive.set("#3d5fae").lerp(new Ze("#e6f0ff"),he),nt.emissiveIntensity=.5+1.1*he,nt.opacity=.22+.25*he)}Yt.color.set("#8ea6ff").lerp(new Ze("#bcd4ff"),he),se.visible=ne>0,se.position.copy(R).addScaledVector(He,p*1.15),se.material.color.set("#ffb36b").lerp(new Ze("#ffffff"),he)}Ne(),V=Ne;let de=null,ue=null;function Ie(){if(ue){for(const R of ue.passes)R.dispose?.();ue.dispose(),de?.dispose(),ue=null,de=null}}function et(){ue||(de=new Dn(4,4,{type:Bn,samples:4}),ue=new x1(v,de),ue.addPass(new M1(b,L)),ue.addPass(new ar(new ot(4,4),.34,.5,1)),ue.addPass(new S1),ue.setPixelRatio(v.getPixelRatio()),Ee&&ye&&ue.setSize(Ee,ye))}let Ce=null;const Ue=new ot;function at(){Ce||(Ce=new fM(v,{samples:f.glowSamples??0}),v.getDrawingBufferSize(Ue),Ce.setSize(Ue.x,Ue.y))}const ht={PointLight:3,SpotLight:2},gt={PointLight:0,SpotLight:0},J=new Set(S.map(R=>R.beam));let Fe=null,me=!1,ze="";const Ve=R=>{for(let q=R.parent;q;q=q.parent)if(!q.visible)return!1;return!0};function xe(){if(Fe||(Fe=[],b.traverse(R=>{(R.isPointLight||R.isSpotLight)&&Fe.push(R)})),!f.lightBudget){if(me){for(const R of Fe)R.visible=J.has(R)?f.windowLight:!0;me=!1}return}if(me=!0,f.shadowMix===!1&&D){const R=!!f.sunShadows&&D.intensity>0;D.castShadow!==R&&(D.castShadow=R,v.shadowMap.needsUpdate=!0)}if(f.lampShadows){const R=[...oe.values()].filter(q=>q.cfg.level===A.id&&Ke(q)).map(q=>q.cfg.id).join(",")+`|sun:${!!D?.castShadow}`;if(R!==ze){ze=R;const q=new Map(qe.map(he=>[he,he.castShadow]));$t();let ne=!1;for(const[he,ve]of q)he.castShadow!==ve&&(he.shadow.needsUpdate=!0,ne=!0);ne&&(v.shadowMap.needsUpdate=!0)}}for(const R of["PointLight","SpotLight"]){const q=[],ne=[];for(const ve of Fe)if(ve.type===R){if(J.has(ve)&&!f.windowLight){ve.visible=!1;continue}Ve(ve)&&(ve.intensity>0||ve.castShadow?q:ne).push(ve)}gt[R]=Math.max(gt[R],ht[R],q.length);let he=gt[R]-q.length;for(const ve of q)ve.visible=!0;for(const ve of ne)ve.visible=he>0,he--}}let Je=null,Qe=[];const Vt={calls:0,tris:0},Ct=v.getContext();let Mn=0,En=0,as=null;function si(){b.traverse(R=>{R.isLight&&R.shadow?.map&&(R.shadow.map.dispose(),R.shadow.map=null,R.shadow.needsUpdate=!0)}),v.shadowMap.needsUpdate=!0,O=3}function z(R){if(R<Mn)return;Mn=R+2e3;const q=Ct.getError();for(let ne=0;ne<8&&Ct.getError()!==Ct.NO_ERROR;ne++);if(q!==Ct.INVALID_OPERATION&&q!==Ct.OUT_OF_MEMORY){En=0;return}En++,En===2?(console.warn(`[house3d] GL error ${q} on every frame: freeing and rebuilding the shadow maps`),f.glowLite&&ue&&Ie(),si()):En===4&&f.lampShadows&&(as=`lamp shadows off for this session (GL error ${q})`,console.warn(`[house3d] ${as}`),f.lampShadows=!1,ze="",$t(),si())}const ie=R=>{const q=Je?performance.now():0;Je&&Qe.push(q),Je&&v.info.reset(),ge(R),z(performance.now()),Je&&(Je.push(performance.now()-q),Vt.calls=v.info.render.calls,Vt.tris=v.info.render.triangles)},ge=R=>{xe();const q=le.length>0&&v.shadowMap.needsUpdate;if(q)for(const ne of le)ne.visible=!0;if(f.glow?f.glowLite?(at(),Ce.render(b,L)):(et(),ue.render(R)):v.render(b,L),q)for(const ne of le)ne.visible=!1};let Oe=0;const Q={az:P,el:G,dist:30,target:M.clone(),goal:{az:P,el:G,dist:30,target:M.clone()},zoom:1,focus:null,pan:new W,framed:M.clone()},Me={az:P,el:G,zoom:1,pan:new W},we=(R,q)=>q+((R-q)%360+540)%360-180;let Ee=1,ye=1,rt=0,tt=0;const Ye=new W,Rt=new W,It=new W,qt=new W;function on(R,q){const ne=Gn(R),he=Gn(q);qt.set(-Math.sin(ne)*Math.cos(he),-Math.sin(he),-Math.cos(ne)*Math.cos(he)),Rt.set(Math.cos(ne),0,-Math.sin(ne)),It.crossVectors(Rt,qt)}function un(R,q,ne,he){on(q,ne);const ve=R.getCenter(new W),He=Math.max(.3,(ye-rt-tt)/ye),je=Math.tan(Gn(L.fov/2))*he*He,nt=Math.tan(Gn(L.fov/2))*L.aspect*he;let ut=0;for(let At=0;At<8;At++){Ye.set(At&1?R.max.x:R.min.x,At&2?R.max.y:R.min.y,At&4?R.max.z:R.min.z).sub(ve);const qn=Ye.dot(qt);ut=Math.max(ut,Math.abs(Ye.dot(Rt))/nt-qn,Math.abs(Ye.dot(It))/je-qn)}return{dist:ut,center:ve}}function Wt(){const R=Q.focus;let q,ne=.96;const he=A.elevation,ve=A.wallHeight;if(R?.kind==="room"){const ut=e.rooms.find(At=>At.id===R.id);q=new vi(new W(ut.x,he,ut.z),new W(ut.x+ut.w,he+ve*.75,ut.z+ut.d)),ne=.84}else if(R?.kind==="ac"){const ut=st.get(R.id),At=ut.group.getWorldPosition(new W),qn=new W(0,0,1).applyQuaternion(ut.group.quaternion);q=new vi().setFromCenterAndSize(new W(At.x+qn.x*1.3,he+1.25,At.z+qn.z*1.3),new W(3.6,2.6,3.6)),ne=.92}else{const ut=A.bounds;q=new vi(new W(ut.minX,he,ut.minZ),new W(ut.maxX,he+ve*.8,ut.maxZ))}const{dist:He,center:je}=un(q,Q.goal.az,Q.goal.el,ne);Q.goal.dist=He*Q.zoom,Q.framed.copy(je);const nt=A.bounds;Q.goal.target.copy(je).add(Q.pan),Q.goal.target.x=zo(Q.goal.target.x,nt.minX-Ho,nt.maxX+Ho),Q.goal.target.z=zo(Q.goal.target.z,nt.minZ-Ho,nt.maxZ+Ho),Q.pan.subVectors(Q.goal.target,je)}function $e(R,q,ne){const he=Gn(Q.goal.az),ve=2*ne*Math.tan(Gn(L.fov/2))/ye,He=-q*ve/Math.max(LM,Math.sin(Gn(Q.goal.el)));return{x:Math.cos(he)*R*ve-Math.sin(he)*He,z:-Math.sin(he)*R*ve-Math.cos(he)*He}}let E=!1;function $(){const R=Math.abs(we(Q.goal.az,P)-P)>1||Math.abs(Q.goal.el-G)>1||Math.abs(Q.zoom-1)>.01||Q.pan.lengthSq()>.01;R!==E&&(E=R,c(R))}function re(){Q.focus?.kind!=="ac"&&(Me.az=Q.goal.az,Me.el=Q.goal.el),Q.focus||(Me.zoom=Q.zoom,Me.pan.copy(Q.pan)),$()}function Y(R,q=!1){const ne=Ft||_t||performance.now()<Zt,he=q?1:1-Math.exp(-R*(ne?28:5.5)),ve=Q.goal,He=Math.abs(ve.az-Q.az)+Math.abs(ve.el-Q.el)+Math.abs(ve.dist-Q.dist)*2+Q.target.distanceTo(ve.target)*4,je=ye/(2*Math.tan(Gn(L.fov)/2)),nt=p*.5;Oe=(Gn(Math.abs(ve.az-Q.az)+Math.abs(ve.el-Q.el))*he*nt/Q.dist+Math.abs(ve.dist-Q.dist)*he/Q.dist*(nt/Q.dist)+Q.target.distanceTo(ve.target)*he/Q.dist)*je,Q.az+=(ve.az-Q.az)*he,Q.el+=(ve.el-Q.el)*he,Q.dist+=(ve.dist-Q.dist)*he,Q.target.lerp(ve.target,he),on(Q.az,Q.el),L.position.copy(Q.target).addScaledVector(qt,-Q.dist),L.up.set(0,1,0),L.lookAt(Q.target);const ut=Gn(Q.az);for(const{house:At}of F.values())At.view(Math.sin(ut),Math.cos(ut));return St(Q.az),He>.002}function j(R){let q=!1;for(const{house:ne}of F.values()){const he=ne.update(R);he&&(q=!0),he==="stopped"&&(y=!0)}return q}function ae(R={}){let q=0;for(const[ne,he]of oe)he.apply(t.state.lights[ne],{...R,delay:R.stagger?.25+q++*.06:0});for(const[ne,he]of st)he.apply(t.state.acs[ne],R);sn()}const Se=t.on(R=>{R.type!=="tick"&&(R.type==="light"?oe.get(R.id).apply(t.state.lights[R.id]):R.type==="ac"?st.get(R.id).apply(t.state.acs[R.id]):ae(),sn())}),pe=new dm,be=new ot;let Pe=null,We=null;function Xe(R,{zones:q=!1}={}){const ne=n.getBoundingClientRect();be.set((R.clientX-ne.left)/ne.width*2-1,-((R.clientY-ne.top)/ne.height)*2+1),pe.setFromCamera(be,L);const he=pe.intersectObjects(Et,!1),ve=he.find(He=>He.object.userData.kind!=="room");if(ve)return ve.object.userData;if(q){const He=[...U].filter(([nt])=>nt.startsWith(`${A.id}|`)).map(([,nt])=>nt);let je=null;for(const nt of pe.intersectObjects(He,!1)){const ut=nt.object.userData;if(!ut.mask||!nt.uv)continue;const At=Math.min(ut.W-1,Math.floor(nt.uv.x*ut.W)),qn=Math.min(ut.H-1,Math.floor((1-nt.uv.y)*ut.H));ut.mask[At+qn*ut.W]&&(!je||nt.object.renderOrder>je.renderOrder)&&(je=nt.object)}if(je)return{kind:"group",id:je.userData.id,x:R.clientX-ne.left,y:R.clientY-ne.top}}return he.length?he[0].object.userData:null}const Re=36;function dt(R){const q=n.getBoundingClientRect(),ne=R.clientX-q.left,he=R.clientY-q.top;be.set(ne/q.width*2-1,-(he/q.height)*2+1),pe.setFromCamera(be,L);const ve=new Map;for(const He of pe.intersectObjects(Et,!1)){const je=He.object.userData;je.kind!=="room"&&ve.set(`${je.kind}|${je.id}`,{kind:je.kind,id:je.id,d:0})}for(const He of[...oe.values(),...st.values()]){if(!He.group.visible||(He.anchor(Ye).project(L),Ye.z>1))continue;const je=Math.hypot((Ye.x*.5+.5)*Ee-ne,(-Ye.y*.5+.5)*ye-he),nt=He.hit.userData,ut=`${nt.kind}|${nt.id}`;je<Re&&(!ve.has(ut)||ve.get(ut).d>je)&&ve.set(ut,{kind:nt.kind,id:nt.id,d:je})}return[...ve.values()].sort((He,je)=>He.d-je.d)}function Nt(R){return R?.kind==="light"?oe.get(R.id):R?.kind==="ac"?st.get(R.id):null}function Pt(R){const q=Nt(R);return q?(q.anchor(Ye).project(L),{x:(Ye.x*.5+.5)*Ee,y:(-Ye.y*.5+.5)*ye}):null}function Tt(R,q){for(const[ne,he]of U)ne.endsWith(`|${R}`)&&(he.userData.goal=q?1:B)}function en(R){if(Pe?.kind===R?.kind&&Pe?.id===R?.id)return;const ne=Nt(Pe);ne&&(ne.hoverGoal=0),Pe?.kind==="group"&&Tt(Pe.id,!1),Pe=R&&R.kind!=="room"?R:null;const he=Nt(Pe);he&&(he.hoverGoal=1),Pe?.kind==="group"&&Tt(Pe.id,!0),n.style.cursor=Pe?"pointer":We?.moved?"grabbing":"grab",i(Pe?{...Pe,...Pt(Pe)}:null),sn()}const Le=new Map;let Ft=null,_t=null,Tn=null,Mt=0,Zt=0;const yn=()=>{const[R,q=R]=Le.values();return[R,q]},Bt=()=>{const[R,q]=yn();return Math.max(1,Math.hypot(R.x-q.x,R.y-q.y))},Jt=(R,q)=>{const ne=n.getBoundingClientRect();return{x:R-ne.left-Ee/2,y:q-ne.top-ye/2-(rt-tt)/2}},In=()=>{const[R,q]=yn();return Jt((R.x+q.x)/2,(R.y+q.y)/2)},Ht=R=>{const q=$e(R.x,R.y,Q.goal.dist);return{x:Q.goal.target.x+q.x,z:Q.goal.target.z+q.z}};function Mi(R,q){const ne=$e(q.x,q.y,Q.goal.dist);Q.pan.set(R.x-ne.x-Q.framed.x,0,R.z-ne.z-Q.framed.z),Wt(),re(),sn()}function yi(R,q,ne){Q.zoom=zo(R,RM,PM),Wt(),Mi(q,ne)}function As(){Ft={fingers:Math.min(2,Le.size),spread:Bt(),zoom:Q.zoom,spot:Ht(In())}}const Bf=()=>yi(Ft.zoom*Ft.spread/Bt(),Ft.spot,In());g("pointerdown",R=>{n.setPointerCapture(R.pointerId),Le.set(R.pointerId,{x:R.clientX,y:R.clientY});const q=R.pointerType==="mouse"&&(R.button===1||R.button===2||R.shiftKey);if(Le.size===2||q){As(),We=null,en(null),q&&(n.style.cursor="grabbing");return}if(Le.size>2)return;We={x:R.clientX,y:R.clientY,az:Q.goal.az,el:Q.goal.el,moved:!1};const ne=r?Xe(R,{zones:!0}):null,he=o?dt(R):[];if(ne&&ne.kind!=="room"||he.length>1){const ve=We,He={x:R.clientX,y:R.clientY};ve.hold=setTimeout(()=>{We!==ve||ve.moved||(ve.held=!0,he.length>1?o(he,He,"hold"):(Nt(ne)?.bump?.(),r(ne)),sn())},450)}}),g("pointermove",R=>{if(Le.has(R.pointerId)&&Le.set(R.pointerId,{x:R.clientX,y:R.clientY}),Ft){Le.size>=Ft.fingers&&Bf();return}if(We){const q=R.clientX-We.x,ne=R.clientY-We.y;!We.moved&&Math.hypot(q,ne)>5&&(We.moved=!0,clearTimeout(We.hold),en(null),n.style.cursor="grabbing"),We.moved&&(Q.goal.az=We.az-q*.35,Q.goal.el=zo(We.el+ne*.3,AM,CM),Wt(),re(),sn());return}en(Xe(R,{zones:!0}))}),g("pointerup",R=>{if(Le.delete(R.pointerId),Ft){Le.size?Le.size>=2&&As():(Ft=null,n.style.cursor="grab");return}if(!We)return;const q=We.moved||We.held;if(clearTimeout(We.hold),We=null,n.style.cursor="grab",q)return;if(o){const he=dt(R);if(he.length>1){o(he,{x:R.clientX,y:R.clientY},"tap"),sn();return}}const ne=Xe(R);if(!ne){s(null);return}ne.kind==="light"&&oe.get(ne.id).bump(),s(ne),sn()}),g("pointercancel",R=>{Le.delete(R.pointerId),Le.size?Ft&&Le.size>=2&&As():(Ft=null,n.style.cursor="grab"),We&&clearTimeout(We.hold),We=null}),g("contextmenu",R=>R.preventDefault()),g("pointerleave",()=>{We||en(null)}),g("wheel",R=>{R.preventDefault();const q=R.ctrlKey||R.metaKey,ne=R.deltaMode===1||R.deltaX===0&&R.wheelDeltaY!==0&&R.wheelDeltaY%120===0;R.timeStamp-Mt>160&&(Tn=ne?"zoom":"pan"),Mt=R.timeStamp,Zt=performance.now()+200;const he=R.deltaMode===1?16:1;if(q||Tn==="zoom"){const He=Jt(R.clientX,R.clientY);yi(Q.zoom*Math.exp(R.deltaY*he*(q?.0075:.0015)),Ht(He),He);return}const ve=$e(R.deltaX*he,R.deltaY*he,Q.goal.dist);Q.pan.x+=ve.x,Q.pan.z+=ve.z,Wt(),re(),sn()},{passive:!1}),g("gesturestart",R=>{if(Le.size)return;R.preventDefault();const q=Jt(R.clientX,R.clientY);_t={zoom:Q.zoom,spot:Ht(q),m:q}}),g("gesturechange",R=>{_t&&(R.preventDefault(),yi(_t.zoom/R.scale,_t.spot,_t.m))}),g("gestureend",()=>{_t=null}),n.style.cursor="grab";let di=0,wa=0,Cs=0,dr=!1,pu=P;function sn(R=2){Cs=Math.max(Cs,R),dr&&!di&&(wa=performance.now(),Zr=0,di=requestAnimationFrame(Ta))}let Kr=0,Zr=0;function kf(R){if(!(f.maxFps>0))return!1;const q=1e3/f.maxFps;return Kr+=Zr?R-Zr:q,Zr=R,Kr<q-1.5?!0:(Kr=Math.min(Kr-q,q),!1)}const Ea=.08,zf=.5,fr=()=>Math.min(window.devicePixelRatio||1,f.pixelRatio),mu=()=>f.motionPixelRatio>0?Math.min(fr(),f.motionPixelRatio):fr();let Jr=Ea,Rs=0;function gu(R,q=!1,ne=!1){return!q&&R===Rs?!1:(Rs=R,v.setPixelRatio(R),v.setSize(Ee,ye,!1),ue?.setPixelRatio(R),ue?.setSize(Ee,ye),Ce&&(v.getDrawingBufferSize(Ue),Ce.setSize(Ue.x,Ue.y,ne)),!0)}function Ta(R){if(di=0,kf(R)){dr&&(di=requestAnimationFrame(Ta));return}const q=Math.min(.05,(R-wa)/1e3);wa=R;let ne=Y(q);Jr=ne&&Oe>=zf||We?0:Jr+q;const he=Jr<Ea?mu():fr(),ve=he>Rs&&Rs>0&&f.sharpFade>0&&!!Ce&&f.glow&&f.glowLite;gu(he,!1,ve)&&(ne=!0,ve&&Ce.startFade(f.sharpFade)),Ce?.fading&&(ne=!0),ne=j(q)||ne;for(const He of oe.values())ne=He.update(q)||ne;for(const He of st.values())ne=He.update(q)||ne;ne=De.update(q)||ne;for(const He of U.values()){const je=He.material.opacity,nt=He.userData.goal;Math.abs(je-nt)>.005?(He.material.opacity=je+(nt-je)*(1-Math.exp(-q*8)),ne=!0):je!==nt&&(He.material.opacity=nt,ne=!0)}if(O>0||!ne&&(y||Math.abs(Q.az-pu)>1)){if(O>0||y)for(const He of Be)He.needsUpdate=!0;v.shadowMap.needsUpdate=!0,O=Math.max(0,O-1),y=!1,pu=Q.az,ne=!0}(ne||Cs>0)&&(ie(q),Cs=Math.max(0,Cs-1),Pe&&ne&&i({...Pe,...Pt(Pe)})),dr&&(ne||Cs>0||Rs!==fr())&&(di=requestAnimationFrame(Ta))}function jr(){const R=n.getBoundingClientRect();!R.width||!R.height||(Ee=R.width,ye=R.height,gu(Jr<Ea?mu():fr(),!0),L.aspect=Ee/ye,L.setViewOffset(Ee,ye,0,-(rt-tt)/2,Ee,ye),L.updateProjectionMatrix(),Wt(),sn(3))}const Qr={lights:oe,acs:st,zoneMeshes:U,setInsets(R,q){rt=R,tt=q,jr()},resize:jr,get level(){return A.id},setLevel(R){const q=x.get(R);!q||q===A||(A=q,Ut(),Q.focus&&vu(Q.focus)!==A.id&&(Q.focus=null),St(Q.az),Wt(),re(),sn(4),a(A.id))},focus(R){const q=R&&vu(R);q&&q!==A.id&&Qr.setLevel(q),Q.focus=R,Q.zoom=R?1:Me.zoom,R?Q.pan.set(0,0,0):Q.pan.copy(Me.pan),Q.goal.az=we(R?.kind==="ac"?_u(st.get(R.id).cfg):Me.az,Q.goal.az),Q.goal.el=R?.kind==="ac"?30:Me.el,Wt(),$(),sn()},setTimers(R){let q=!1;for(const[ne,he]of oe)q=he.setTimer(R.get(ne)||null)||q;q&&sn(2)},setPresence(R,q){De.set(R,q),oe.get(R)?.apply({on:!!(q?.present||q?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),sn(3)},setGraphics(R){const q=f.batch;if(Object.assign(f,R),("pixelRatio"in R||"motionPixelRatio"in R)&&jr(),("glow"in R||"glowLite"in R)&&f.glow&&(f.glowLite?at():et()),"glowSamples"in R&&Ce&&(Ce.dispose(),Ce=null),f.glowLite&&ue&&Ie(),"shadowMix"in R&&f.shadowMix!==!1&&(Lt.castShadow=f.sunShadows),"lampShadows"in R||"lampShadowCap"in R||"lightBudget"in R||"shadowMix"in R){ze="",$t();for(const ne of Be)ne.needsUpdate=!0}if("sunShadows"in R&&(Lt.castShadow=f.sunShadows),"sunDetail"in R&&(Lt.shadow.mapSize.setScalar(f.sunDetail),Lt.shadow.map?.dispose(),Lt.shadow.map=null),"windowLight"in R)for(const{beam:ne}of S)ne.visible=f.windowLight;return O=3,v.shadowMap.needsUpdate=!0,sn(4),"antialias"in R&&R.antialias!==v.getContextAttributes()?.antialias||"batch"in R&&!!R.batch!=!!q||"fastShaders"in R&&!!R.fastShaders!==_.oneTapLampShadows||"lightCull"in R&&!!R.lightCull!==_.lightCull},get graphics(){return{...f,drawnPixelRatio:v.getPixelRatio(),size:[Math.round(Ee),Math.round(ye)],fault:as}},measure(R=3){return new Promise(q=>{const ne=Q.goal.az;let he=0;const ve=performance.now(),He=je=>{he++,Q.goal.az=ne+(je-ve)/1e3*40,Wt(),sn(2),je-ve<R*1e3?requestAnimationFrame(He):(Q.goal.az=ne,Wt(),sn(3),q(Math.round(he/(je-ve)*1e4)/10))};requestAnimationFrame(He)})},bench(R=4){return new Promise(q=>{const ne=Q.goal.az;Je=[],Qe=[],v.info.autoReset=!1;const he=performance.now(),ve=(je,nt)=>{const ut=[...je].sort((At,qn)=>At-qn);return ut.length?Math.round(ut[Math.min(ut.length-1,Math.floor(ut.length*nt))]*10)/10:null},He=je=>{if(Q.goal.az=ne+(je-he)/1e3*40,Wt(),sn(2),je-he<R*1e3){requestAnimationFrame(He);return}const nt=Je,ut=Qe,At=ut.slice(1).map((qn,Hf)=>qn-ut[Hf]);Je=null,v.info.autoReset=!0,Q.goal.az=ne,Wt(),sn(3),q({fps:Math.round(ut.length/((je-he)/1e3)*10)/10,frameMed:ve(At,.5),frameP90:ve(At,.9),frameP99:ve(At,.99),maxFps:f.maxFps||0,cpuMed:ve(nt,.5),cpuP90:ve(nt,.9),calls:Vt.calls,tris:Vt.tris,programs:v.info.programs?.length,lights:Fe?.filter(qn=>qn.visible&&Ve(qn)).length??null,fastShaders:{...Ec},renderPixelRatio:Rs,graphics:Qr.graphics})};requestAnimationFrame(He)})},setSun(R){Te=R&&Number.isFinite(R.azimuth)&&Number.isFinite(R.elevation)?R:null,Ne(),O=2,sn(3)},setGroups(R){for(const q of U.values())q.parent?.remove(q),q.material.map?.dispose(),q.material.dispose(),q.geometry.dispose();U.clear();for(const q of e.levels){const{group:ne,meshes:he}=iM(e,R,q);F.get(q.id).group.add(ne);for(const[ve,He]of he)He.userData.goal=B,He.material.opacity=B,U.set(`${q.id}|${ve}`,He)}sn(3)},showGroup(R,q){for(const[ne,he]of U)ne.endsWith(`|${R}`)&&(he.userData.goal=q?1:B);sn()},highlight(R,q){const ne=oe.get(R);return ne?(ne.cfg.level!==A.id&&Qr.setLevel(ne.cfg.level),ne.highlight(q),sn(),!0):!1},resetView(){Me.az=P,Me.el=G,Me.zoom=1,Me.pan.set(0,0,0),Q.zoom=1,Q.pan.set(0,0,0),Q.goal.az=we(Q.focus?.kind==="ac"?_u(st.get(Q.focus.id).cfg):P,Q.goal.az),Q.goal.el=Q.focus?.kind==="ac"?30:G,Wt(),$(),sn()},intro(){ae({instant:!0});for(const R of oe.values())R.level=0,R.write();for(const R of st.values())R.power=0;ae({stagger:!0}),Wt(),Q.az=Q.goal.az-16,Q.el=Q.goal.el+9,Q.dist=Q.goal.dist*1.28,Q.target.copy(Q.goal.target),sn(4)},setRunning(R){dr=R,R?sn(4):di&&(cancelAnimationFrame(di),di=0)},renderer:v,dispose({keepRenderer:R=!1}={}){Se(),m.abort(),dr=!1,di&&cancelAnimationFrame(di),di=0,Ie(),de?.dispose(),Ce?.dispose();for(const he of H)he.dispose();if(!R){v.dispose(),v.forceContextLoss();return}const q=new Set,ne=he=>{he&&!q.has(he)&&(q.add(he),he.dispose())};b.traverse(he=>{ne(he.geometry);for(const ve of[].concat(he.material||[]))if(!b1(ve)){for(const He of Object.values(ve))He?.isTexture&&!He.userData.shared&&ne(He);ne(ve)}he.isLight&&he.shadow?.map&&he.shadow.dispose()}),b.environment?.isTexture&&ne(b.environment),b.background?.isTexture&&ne(b.background)},settle(R=6){for(let q=0;q<R;q+=.05){Y(.05),j(.05);for(const ne of oe.values())ne.update(.05);for(const ne of st.values())ne.update(.05)}for(const q of Be)q.needsUpdate=!0;v.shadowMap.needsUpdate=!0,ie(0)}},_u=R=>P+(DM[R.wall]??0);function vu(R){return R.kind==="room"?e.rooms.find(q=>q.id===R.id)?.level:(R.kind==="ac"?st:oe).get(R.id)?.cfg.level}return ae({instant:!0}),jr(),Y(0,!0),Qr}const DM={north:-14,west:14,south:0,east:0};function N(n,e,...t){const[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[o,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")Object.assign(r.style,a);else if(o==="vars")for(const[c,u]of Object.entries(a))r.style.setProperty(c,u);else r.setAttribute(o,a===!0?"":a);for(const o of t.flat(1/0))o==null||o===!1||r.append(o instanceof Node?o:document.createTextNode(String(o)));return r}const $n=(n,e,t)=>Math.min(t,Math.max(e,n));function Go({min:n,max:e,step:t=1,value:i,gradient:s,compact:r=!1,labels:o,onInput:a,detent:c=t}){const u=N("div.slider-fill"),l=N("div.slider-thumb"),d=N("div.slider-track",{vars:{"--gradient":s}},u,l),h=N(`div.slider${r?".compact":""}`,d,o?N("div.slider-scale",N("span",o[0]),N("span",o[1])):null);let f=i;const _=b=>{f=b,v(),a(f)},v=()=>{h.style.setProperty("--p",String($n((f-n)/(e-n),0,1)))};new ResizeObserver(()=>h.style.setProperty("--track-w",`${d.clientWidth}px`)).observe(d);const m=b=>{const L=d.getBoundingClientRect(),w=L.height,T=$n((b.clientX-L.left-w/2)/(L.width-w),0,1),C=n+T*(e-n);return $n(Math.round(C/t)*t,n,e)};d.addEventListener("pointerdown",b=>{d.setPointerCapture(b.pointerId),h.classList.add("dragging");const L=m(b);L!==f&&_(L)}),d.addEventListener("pointermove",b=>{if(!h.classList.contains("dragging"))return;const L=m(b);L!==f&&_(L)});const g=()=>h.classList.remove("dragging");return d.addEventListener("pointerup",g),d.addEventListener("pointercancel",g),v(),{el:h,set(b){b!==f&&!h.classList.contains("dragging")&&(f=b,v())}}}function IM(n,e,t,{onClose:i}={}){const s=N("div.menu");let r=!1;const o=()=>{r||(r=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",c,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=m=>{s.contains(m.target)||(e.contains(m.target)&&m.stopPropagation(),o())},c=m=>{m.key==="Escape"&&(m.stopPropagation(),o())};for(const m of t){if(m==="-"){s.append(N("hr"));continue}s.append(N(`button${m.selected?".selected":""}`,{onclick:()=>{o(),m.action()}},N("span",m.label),m.icon))}n.append(s);const u=n.getBoundingClientRect(),l=e.getBoundingClientRect(),d=s.offsetWidth,h=s.offsetHeight,f=l.top-u.top<h+16,_=$n(l.right-u.left-d,10,u.width-d-10);s.style.left=`${_}px`,s.style.top=f?`${l.bottom-u.top+8}px`:`${l.top-u.top-h-8}px`;const v=$n((l.left+l.width/2-u.left-_)/d*100,10,90);return s.style.setProperty("--origin",`${v}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",c,!0)},0),o}function UM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,r=Math.max(t,i,s),o=r-Math.min(t,i,s);let a=0;return o>0&&(r===t?a=(i-s)/o%6:r===i?a=(s-t)/o+2:a=(t-i)/o+4,a=(a*60+360)%360),{h:a,s:r===0?0:o/r,v:r}}function vl(n,e,t=1){const i=s=>{const r=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(r,4-r,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const xl=.12;function NM({value:n,onInput:e}){const t=N("div.pad-thumb"),i=N("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const r=(u,l,d)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${l*100}%`,t.style.background=d},o=u=>{const l=u&&UM(u);if(!l){i.classList.add("empty");return}r(l.h/360,$n((1-l.s)/(1-xl),0,1),vl(l.h,l.s,1))},a=u=>{const l=i.getBoundingClientRect(),d=$n((u.clientX-l.left)/l.width,0,1),h=$n((u.clientY-l.top)/l.height,0,1),f=vl(Math.min(359.9,d*360),1-h*(1-xl),1);r(d,h,f),e(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const c=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",c),i.addEventListener("pointercancel",c),i.addEventListener("keydown",u=>{const l={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!l)return;u.preventDefault();const d=$n((parseFloat(t.style.left)||0)/100+l[0],0,1),h=$n((parseFloat(t.style.top)||0)/100+l[1],0,1),f=vl(Math.min(359.9,d*360),1-h*(1-xl),1);r(d,h,f),e(f)}),o(n),{el:i,set(u){s||o(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const r=Lf(s);i.appendChild(r)}),i},OM=(n,e={})=>{const i={...FM,...e};return Lf(["svg",i,n])};/**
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
 */const zM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ml=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yl=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],cd={power:zy,sun:cS,sofa:tS,film:cy,moon:Uy,door:oy,ceiling:vy,pendant:Sy,spots:id,floor:My,table:xy,strip:ad,chandelier:fy,sconce:yy,track:iS,linear:sd,cove:Fy,mirror:Hy,garden:hy,cool:eS,heat:uy,dry:ly,fan:yl,auto:Vy,wind:xS,leaf:Ey,down:KM,back:ZM,plus:ky,minus:sd,thermo:hS,sliders:jy,check:YM,home:my,settings:Yy,ac:kM,folder:dy,plug:rd,dim:lS,bright:aS,tv:pS,bed:WM,palette:Ny,sparkles:ad,close:MS,shield:Ky,link:Ty,copy:sy,chat:Dy,book:XM,terminal:uS,rotate:Wy,globe:py,laptop:by,clock:ny,box:Ml,download:ay,undo:mS,activity:BM,key:_y,external:GM,camera:qM,stop:oS,homeassistant:gy,phone:Qy,radar:od,ok:ty,alert:ey,next:JM,unlink:gS,spinner:Cy,bridge:Xy,bulb:id,list:Ay,trash:fS,fit:qy,redo:Gy,map:Py,opening:ry,furniture:HM,layers:wy,stairs:QM,rotateCw:$y,zoomIn:yS,zoomOut:SS,split:rS,duplicate:iy,window:zM,room:sS,switch:dS,outlet:rd,ceilingFan:yl,speaker:nS,soundbar:VM,appliance:Ml,washer:ld,dryer:ld,fridge:Ml,maximize:Ly,minimize:Iy,lock:Ry,presence:od,bike:$M,floorFan:yl,volume:_S,muted:vS,play:By,pause:Oy,skipBack:Zy,skipFwd:Jy,up:jM};function ct(n,e=18,t=1.8){const i=OM(cd[n]||cd.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const Cc="house3d:kiosk",Rc="house3d-kiosk",bS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,wS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Df(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function ud(n,e){if(!n||n.getElementById(Rc))return!!n;const t=document.createElement("style");return t.id=Rc,t.textContent=e,n.appendChild(t),!0}function hd(n){n?.getElementById(Rc)?.remove()}const fu=()=>{try{return localStorage.getItem(Cc)==="1"}catch{return!1}};function If(){const{main:n,root:e}=Df(),t=ud(n,bS),i=ud(e,wS);return t&&i}function Uf(){const{main:n,root:e}=Df();hd(n),hd(e)}function ES(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function TS(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function AS(){const n=!fu();try{n?localStorage.setItem(Cc,"1"):localStorage.removeItem(Cc)}catch{}return n?(ES(),{on:n,ok:If()}):(Uf(),TS(),{on:n,ok:!0})}function CS(){if(fu()){let n=0;const e=setInterval(()=>{(If()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",Uf)}const Sl={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},RS={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},PS={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},dd=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],LS="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",fd="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",DS="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",bl=new Ze("#17274f"),gs=new Ze,wl=n=>`#${n.getHexString()}`;function El(n,e){if(n.type==="bike")return e.on?"Charging":"Not charging";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function IS(n,e){const t=$n((n-e.min)/(e.max-e.min),0,1);return gs.set("#1c4fc0").lerp(new Ze("#8a3d12"),t).clone()}function US(n,e,t,{onFocus:i,onMenu:s}){const{state:r}=t,o={room:"all",sheet:null,level:e.levels[0].id};let a=null;const c=new Map(e.rooms.map(z=>[z.id,z.name])),u=e.lights.filter(z=>!z.plate&&!z.dumb&&!z.device);let l=new Map,d=new Map;const h=[];function f(z,ie){const ge=z.members.filter(Oe=>t.lightCfg.get(Oe)?.critical);if(!ge.length){m.toggle(z,ie);return}for(const Oe of z.members)ge.includes(Oe)||t.setLight(Oe,{on:ie});B(`${z.name}: left ${ge.map(Oe=>t.lightCfg.get(Oe).name).join(", ")} as it is (critical)`)}let _=0;const v=z=>(z?.link?.id||"").startsWith("media_player.");let m=null,g=new Map;const b=new Map(e.rooms.map(z=>[z.id,z.level])),L=e.levels.length>1,w=N("canvas",{tabindex:-1}),T=N("div.tooltip"),C=N("div.home-sub"),I=N("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:rn},ct("power",21,2.2)),M=N("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(M)},ct("settings",17)),p=N("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(p,"scan")},ct("camera",17)),x=N("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(x,"kiosk")},ct(fu()?"minimize":"maximize",17)),A=N("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(A,"layout")},ct("split",17)),P=N("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(P,"agent")},ct("sparkles",13,2.2),N("span","AI")),G=N("div.scenes"),H=N("div.groups");H.style.display="none";const D=N("div.rooms"),O=N("span.title"),y=N("div.grid"),F=N("section.panel",G,H,D,N("div.list-head",O,N("button.pill",{onclick:()=>Xt(!0)},"All on"),N("button.pill",{onclick:()=>Xt(!1)},"All off")),N("div.devices",y)),U=N("section.sheet.hidden");U.inert=!0;const V=N("div.panel-toast");function B(z,ie=null){V.replaceChildren(...ie?[N("span.toast-ai",ct("sparkles",13,2.2),ie),N("span",z)]:[z]),V.classList.toggle("ai",!!ie),V.classList.add("show"),clearTimeout(V.timer),V.timer=setTimeout(()=>V.classList.remove("show"),3200)}const le=N("div.confirm.hidden"),oe=N("div.ring.hidden"),De=new Map,Be=N("div.floors",{role:"group","aria-label":"Floors",hidden:!L},e.levels.map(z=>{const ie=N("span.count.zero","0"),ge=N("button.floor",{"aria-label":z.name,onclick:()=>{Yt(z.id)}},N("span",z.name),ie);return De.set(z.id,{b:ge,count:ie}),ge})),qe=N("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},ct("fit",15,2)),X=N("div.card-clip",N("div.stage",w,Be,qe),N("div.tint"),N("header.top",N("div.home",N("div.home-badge",ct("home",17)),N("div",N("div.home-name",e.name),C)),P,x,A,p,M,I),T,F,U,V,le,oe),K=N("div.card.booting",N("div.notch"),X);n.replaceChildren(K);const Ae=new Map;for(const z of e.scenes){const ie=N("button.scene",{onclick:()=>{t.applyScene(z.id)}},ct(z.icon,19),z.name);Ae.set(z.id,ie),G.append(ie)}e.scenes.length||(G.style.display="none");const Ke="house3d:room",ke=120*1e3,pt=()=>{try{return localStorage.getItem(Ke)||null}catch{return null}},$t=z=>{try{z?localStorage.setItem(Ke,z):localStorage.removeItem(Ke)}catch{}};let st=Date.now();for(const z of["pointerdown","keydown","wheel"])n.addEventListener(z,()=>{st=Date.now()},{capture:!0,passive:!0});function Et(){const z=pt();z&&Ut.has(z)&&o.room!==z&&St(z)}setInterval(()=>{!o.sheet&&pt()&&Date.now()-st>ke&&Et()},15e3);const Ut=new Map;for(const z of[{id:"all",name:"All"},...e.rooms.filter(ie=>!ie.hidden&&ie.active!==!1)]){const ie=N("span.count.zero","0"),ge=N("button.room",{onclick:()=>{St(z.id)}},z.name,ie);Ut.set(z.id,{b:ge,count:ie}),D.append(ge)}function St(z){z!=="all"&&!Ut.has(z)||(o.room===z&&(z="all"),o.room=z,de(),si(),Ut.get(z).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(z==="all"?null:{kind:"room",id:z}))}function Yt(z){o.room!=="all"&&b.get(o.room)!==z&&(o.room="all",de()),a?.setLevel(z),zt(z)}function zt(z){o.level!==z&&(o.level=z,L&&o.room==="all"&&de(),si())}function an(z){return o.room==="all"||z.room===o.room}function Xt(z){if(o.room==="all"){t.setAllLights(z);return}for(const ie of u)ie.room===o.room&&!ie.critical&&t.setLight(ie.id,{on:z})}function rn(){if(Object.values(r.lights).some(ie=>ie.on)||Object.values(r.acs).some(ie=>ie.on)){t.setAllLights(!1);for(const ie of Object.keys(r.acs))t.acCfg.get(ie).critical||t.setAC(ie,{on:!1})}else t.setAllLights(!0)}const Z=new Map;function Lt(z){const ie=z.capabilities.includes("brightness"),ge=()=>z.capabilities.length>0||v(z)||l.has(z.id),Oe=N("div.tile-sub"),Q=ni?null:N("button.tile-more",{"aria-label":`${z.name} settings`,onclick:ye=>{ye.stopPropagation(),Ie({kind:"light",id:z.id})}},ct("sliders",15)),Me=N(`div.tile${ie?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":z.name},N("div.bubble",ct(z.plate||z.device||z.capabilities.length?z.type:"plug",19)),N("div.tile-text",N("div.tile-name",z.name),Oe),z.critical?N("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},ct("lock",14,2.2)):null,Q,N("div.tile-level"));let we=null;Me.addEventListener("pointerdown",ye=>{if(ye.target.closest(".tile-more")||ye.button!==0)return;Me.setPointerCapture(ye.pointerId);const rt=r.lights[z.id];we={x:ye.clientX,y:ye.clientY,start:rt.on?rt.brightness:0,moved:!1,step:null},Me.classList.add("pressed"),ni&&ge()&&(we.hold=setTimeout(()=>{!we||we.moved||(we=null,Me.classList.remove("pressed"),Ie({kind:"light",id:z.id}))},420))}),Me.addEventListener("pointermove",ye=>{if(!we)return;const rt=ye.clientX-we.x;if(Math.hypot(rt,ye.clientY-we.y)>8&&clearTimeout(we.hold),!we.moved&&ie&&Math.abs(rt)>6&&Math.abs(rt)>Math.abs(ye.clientY-we.y)&&(we.moved=!0,Me.classList.add("dragging")),we.moved){const tt=$n(we.start+rt/Me.clientWidth,0,1),Ye=Math.round(tt*20);Ye!==we.step&&(we.step,we.step=Ye),t.setLight(z.id,tt<.04?{on:!1}:{on:!0,brightness:tt})}});const Ee=ye=>{if(!we)return;const rt=!we.moved&&ye.type==="pointerup";clearTimeout(we.hold),we=null,Me.classList.remove("pressed","dragging"),rt&&se(z.id)};return Me.addEventListener("pointerup",Ee),Me.addEventListener("pointercancel",Ee),Me.addEventListener("keydown",ye=>{(ye.key===" "||ye.key==="Enter")&&(ye.preventDefault(),se(z.id))}),{el:Me,cfg:z,kind:"light",update(){const ye=r.lights[z.id];Me.classList.toggle("on",ye.on),Me.style.setProperty("--c",wl(jo(ye,gs))),Me.style.setProperty("--level",ye.on?String(ye.brightness):"0");const rt=d.get(z.id),tt=rt?`${El(z,ye)} · off in ${xf(rt.left)}`:El(z,ye);Oe.textContent=o.room==="all"&&!ni?`${tt} · ${c.get(z.room)}`:tt,Me.classList.toggle("timing",!!rt),Q&&(Q.hidden=!ge())}}}function Dt(z){const ie=N("div.tile-sub"),ge=N("div.value"),Oe=N("div.bubble"),Q=Ee=>ye=>{ye.stopPropagation();const rt=r.acs[z.id];t.setAC(z.id,{on:!0,target:rt.target+Ee})},Me=N("div.tile.ac",{role:"button",tabindex:0,"aria-label":z.name,onclick:()=>Ie({kind:"ac",id:z.id})},Oe,N("div.tile-text",N("div.tile-name",z.name),ie),z.critical?N("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},ct("lock",14,2.2)):null,N("div.stepper",N("button",{"aria-label":"Cooler",onclick:Q(-1)},ct("minus",15,2.2)),ge,N("button",{"aria-label":"Warmer",onclick:Q(1)},ct("plus",15,2.2))),N("button.mini-power",{"aria-label":`${z.name} power`,onclick:Ee=>{Ee.stopPropagation();const ye=!r.acs[z.id].on;Ne(z,ye,()=>{t.setAC(z.id,{on:ye})})}},ct("power",16,2.2)));Me.addEventListener("keydown",Ee=>{Ee.key==="Enter"&&Ie({kind:"ac",id:z.id})});let we=null;return{el:Me,cfg:z,kind:"ac",update(){const Ee=r.acs[z.id];Me.classList.toggle("on",Ee.on),Me.classList.toggle("idle",Ee.on&&Ee.idle),Me.style.setProperty("--c",Wn[Ee.mode]),we!==Ee.mode&&(Oe.replaceChildren(ct(z.type==="thermostat"?"thermo":Ee.mode,19)),we=Ee.mode),ge.textContent=`${Ee.target}°`,ie.textContent=`${Ee.on?Ee.idle?"Idle":Sl[Ee.mode]:"Off"} · Room ${Ee.roomTemp.toFixed(ni?0:1)}°`}}}for(const z of e.acs)Z.set(z.id,Dt(z));const k=new Set(e.lights.filter(z=>Ri(z)).map(z=>z.id)),S=new Set(e.lights.filter(z=>z.plate).map(z=>z.id)),te=z=>z.plate?k.has(z.id):z.dumb?k.has(z.poweredBy)&&S.has(z.poweredBy):!0;for(const z of e.lights)te(z)&&Z.set(z.id,Lt(z));function se(z){const ie=t.lightCfg.get(z);Ne(ie,!r.lights[z].on,()=>{a?.lights.get(z)?.bump(),t.toggleLight(z)})}const fe=z=>["tv","soundbar"].includes(z?.type)||(z?.link?.id||"").startsWith("media_player."),Te=(z,ie)=>z?.confirm===!0||fe(z)&&z?.confirm!==!1||!ie&&z?.confirmOff===!0;function Ne(z,ie,ge){if(!Te(z,ie)){ge();return}const Oe=()=>{le.classList.add("hidden"),le.replaceChildren()};le.replaceChildren(N("div.confirm-box",N("div.confirm-title",`Turn ${z.name} ${ie?"on":"off"}?`),N("div.confirm-actions",N("button.pill",{onclick:Oe},"Cancel"),N("button.pill.primary",{onclick:()=>{Oe(),ge()}},ie?"Turn on":"Turn off")))),le.classList.remove("hidden"),le.onclick=Q=>{Q.target===le&&Oe()}}function de(){const z=[];let ie=0;const ge=Q=>{Q.el.style.setProperty("--i",ie++),z.push(Q.el)},Oe=[...e.levels].sort((Q,Me)=>(Me.id===o.level)-(Q.id===o.level));for(const Q of Oe){const Me=z.length;for(const we of e.rooms){if(we.level!==Q.id||o.room!=="all"&&we.id!==o.room)continue;const Ee=[...Z.values()].filter(ye=>ye.cfg.room===we.id);Ee.length&&(o.room==="all"&&z.push(N("div.group-label",we.name)),Ee.filter(ye=>ye.kind==="ac").forEach(ge),Ee.filter(ye=>ye.kind==="light").forEach(ge))}L&&o.room==="all"&&z.length>Me&&z.splice(Me,0,N("div.level-label",Q.name))}z.length?ni&&e.lights.some(Q=>Q.capabilities.length&&an(Q))&&z.push(N("div.grid-hint","Touch and hold a light for brightness and colour")):z.push(N("div.group-label","No devices in this room yet")),y.replaceChildren(...z),y.parentElement.scrollTop=0}let ue=null;function Ie(z){o.sheet=z,z.kind==="group"&&m?.show(g.get(z.id),!0),ue=z.kind==="display"?ht():z.kind==="ac"?at(z.id):z.kind==="group"?Qe(z.id):v(t.lightCfg.get(z.id))?Je(z.id):Ct(z.id),clearInterval(_),ue.live&&(_=setInterval(()=>ue?.update(),1e3)),U.replaceChildren(...ue.nodes),F.classList.add("hidden"),U.classList.remove("hidden"),F.inert=!0,U.inert=!1,K.classList.add("detail"),Mn(),z.kind!=="display"&&i(z.kind==="ac"?z:{kind:"room",id:t.lightCfg.get(z.kind==="group"?g.get(z.id).members[0]:z.id).room}),si()}function et(){return o.sheet?(clearInterval(_),o.sheet.kind==="group"&&m?.show(g.get(o.sheet.id),!1),o.sheet=null,ue=null,U.classList.add("hidden"),F.classList.remove("hidden"),F.inert=!1,U.inert=!0,K.classList.remove("detail"),i(o.room==="all"?null:{kind:"room",id:o.room}),si(),!0):!1}function Ce(z,ie,ge){return N("div.sheet-head",N("button.round",{"aria-label":"Back",onclick:et},ct("back",19,2.2)),N("div.sheet-title",N("div.sheet-name",z),ie),ge)}function Ue(z){const ie=N("span.num"),ge=N("div.big",ie,N("small",z));let Oe=null;return{el:ge,set(Q,Me){ge.classList.toggle("off",Me),Q!==Oe&&(Oe!==null&&(ie.classList.remove("tick-up","tick-down"),ie.offsetWidth,ie.classList.add(Q>Oe?"tick-up":"tick-down")),ie.textContent=Q,Oe=Q)}}}function at(z){const ie=t.acCfg.get(z),ge=()=>r.acs[z],Oe=$e=>t.setAC(z,$e),Q=t.acCfg.get(z),Me=N("div.sheet-sub"),we=N("button.round.power",{"aria-label":"Power",onclick:()=>{const $e=!ge().on;Ne(Q,$e,()=>{Oe({on:$e})})}},ct("power",21,2.2)),Ee=Ue("°C"),ye=N("button.toggle-chip",{onclick:()=>{Oe({eco:!ge().eco})}},ct("leaf",17),"Eco Mode",N("span.switch")),rt=Go({min:ie.min,max:ie.max,value:ge().target,gradient:LS,labels:[`${ie.min}°`,`${ie.max}°`],onInput:$e=>Oe({on:!0,target:$e})}),tt=()=>t.acFeatures(z),Ye=($e,E,$,re,Y)=>{const j=N("div.option-value");let ae=N("span");const Se=N("button.option",{onclick:()=>{Se.classList.add("open"),IM(X,Se,re().map(be=>({label:$[be],selected:ge()[$e]===be,icon:ge()[$e]===be?ct("check",16,2.4):null,action:()=>{Oe($e==="mode"?{on:!0,mode:be}:{[$e]:be})}})),{onClose:()=>Se.classList.remove("open")})}},ae,N("span.corner",ct("down",15,2.2)),N("div.option-label",E),j);let pe=null;return{el:Se,update(){j.textContent=$[ge()[$e]];const be=Y||ge().mode;if(pe!==be){const Pe=ct(be,24,1.6);ae.replaceWith(Pe),ae=Pe,pe=be}}}},Rt=Ye("mode","Mode",Sl,()=>tt().modes,null),It=Ye("fan",ni?"Fan":"Fan speed",RS,()=>tt().fans,"fan"),qt=Ye("swing","Airflow",PS,()=>wp,"wind"),on=N("div.option-value"),un=N("button.option",{onclick:()=>{Oe({sleep:!ge().sleep})}},ct("moon",24,1.6),N("span.corner.dot"),N("div.option-label","Sleep"),on),Wt=N("div.options",Rt.el,It.el,un,qt.el);return{nodes:[Ce(ie.name,Me,we),N("div.readout",Ee.el,ye),N("div.slider-row",N("button.round",{"aria-label":"Cooler",onclick:()=>{Oe({on:!0,target:ge().target-1})}},ct("minus",18,2.2)),rt.el,N("button.round",{"aria-label":"Warmer",onclick:()=>{Oe({on:!0,target:ge().target+1})}},ct("plus",18,2.2))),Wt],update(){const $e=ge(),E=tt(),$=[[Rt.el,E.modes.length>0],[It.el,E.fans.length>0],[un,E.sleep],[qt.el,E.swing]];for(const[re,Y]of $)re.hidden=!Y;ye.hidden=!E.eco,Wt.style.gridTemplateColumns=`repeat(${$.filter(([,re])=>re).length||1}, 1fr)`,we.classList.toggle("on",$e.on),Me.replaceChildren(ct("thermo",14),"Room ",N("b",`${$e.roomTemp.toFixed(1)}°C`),N("span.live",{style:{background:$e.on?Wn[$e.mode]:"rgba(255,255,255,.25)",boxShadow:$e.on&&!$e.idle?`0 0 8px ${Wn[$e.mode]}`:"none"}})),Ee.set($e.target,!$e.on),rt.set($e.target),ye.classList.toggle("on",$e.eco),Rt.update(),It.update(),qt.update(),un.classList.toggle("active",$e.sleep),on.textContent=$e.sleep?"On":"Off"}}}function ht(){const z=N("div.sheet-sub"),ie=()=>a?a.graphics:ti();let ge=null;const Oe=ae=>{nd(ae),Ac(),a?.setGraphics(ae)&&B("This one takes effect after a refresh (button below)"),j.update()},Q=(ae,Se,pe)=>{const be=N("div.disp-seg");return{el:be,draw:()=>be.replaceChildren(...ae.map(([We,Xe])=>N(`button.pill${Se()===We?".on":""}`,{onclick:()=>{pe(We)}},Xe)))}},Me=(()=>{const ae=N("button.disp-toggle",{onclick:()=>{Oe({maxFps:(ie().maxFps||0)>0?0:60})}},N("span.disp-knob"),N("span",N("b","Lock to 60 fps"),N("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ae,draw:()=>ae.classList.toggle("on",(ie().maxFps||0)>0)}})(),we=(ae,Se,pe)=>{const be=N("button.disp-toggle",{onclick:()=>{Oe({[ae]:!ie()[ae]})}},N("span.disp-knob"),N("span",N("b",Se),pe?N("small",pe):null));return{el:be,draw:()=>be.classList.toggle("on",!!ie()[ae])}},Ee=Q([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],Af,ae=>{SM(ae),j.update()}),ye=Q([[null,"Whole home"],...[...Ut.keys()].filter(ae=>ae!=="all").map(ae=>[ae,c.get(ae)])],pt,ae=>{$t(ae),ae&&Et(),j.update()}),rt=Q([["low","Low power"],["full","Full"],["device","Device default"]],()=>EM()?Object.entries(td).find(([,ae])=>Object.entries(ae).every(([Se,pe])=>ti()[Se]===pe))?.[0]||null:"device",ae=>{const Se=ae==="device"?wM():nd(td[ae]);Ac(),a?.setGraphics({...Se})&&B("This one takes effect after a refresh (button below)"),j.update()}),tt=Q([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ti().pixelRatio,ae=>Oe({pixelRatio:ae})),Ye=Q([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ti().motionPixelRatio>0?ti().motionPixelRatio:null,ae=>Oe({motionPixelRatio:ae})),Rt=Q([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ti().sharpFade??0,ae=>Oe({sharpFade:ae})),It=Q([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ti().sunDetail,ae=>Oe({sunDetail:ae})),qt=Q([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ti().lampShadowCap,ae=>Oe({lampShadowCap:ae})),on=Q([[0,"Off"],[4,"4×"]],()=>ti().glowSamples,ae=>Oe({glowSamples:ae})),un=[Me,we("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),we("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),we("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),we("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),we("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],Wt=[we("glow","Glow","bloom around lit lamps"),we("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),we("sunShadows","Sun shadows"),we("windowLight","Window light","soft daylight beams"),we("antialias","Smooth edges","MSAA; after a refresh"),we("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],$e=N("span.disp-fps","—"),E=N("p.timer-note.disp-note.disp-fault"),$=N("button.pill",{onclick:async()=>{a&&($.disabled=!0,$e.textContent="measuring for 4 s…",ge=a.bench?await a.bench(4):{fps:await a.measure(3)},$.disabled=!1,j.update())}},ct("activity",14),"Benchmark"),re=N("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},ct("rotate",14),"Refresh dashboard (load updates)"),j={nodes:[Ce("Display",z,null),N("div.field-label",N("span","Layout")),Ee.el,N("div.field-label",N("span","Room on this device")),ye.el,N("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),N("div.field-label",N("span","Graphics on this device")),rt.el,N("div.field-label",N("span","Resolution when still (pixels per screen point)")),tt.el,N("div.field-label",N("span","Resolution while moving")),Ye.el,N("div.field-label",N("span","Sharpen after moving")),Rt.el,N("div.disp-toggles",Wt.map(ae=>ae.el)),N("div.field-label",N("span","Sun shadow detail")),It.el,N("div.field-label",N("span","Performance")),N("div.disp-toggles",un.map(ae=>ae.el)),N("div.field-label",N("span","Lamps casting shadows, at most")),qt.el,N("div.field-label",N("span","Glow smoothing (MSAA; costly on old tablets)")),on.el,N("div.disp-row",$,$e),E,re,N("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ae=ie();Ee.draw(),ye.draw(),rt.draw(),tt.draw(),Ye.draw(),Rt.draw(),It.draw(),qt.draw(),on.draw();for(const be of[...Wt,...un])be.draw();z.replaceChildren(`${ys.gpu||"GPU unknown"} · started ${ys.low?"low power":"full"} (${ys.source})`),E.hidden=!ae.fault,E.textContent=ae.fault?`Graphics fallback: ${ae.fault}. Refresh to try again.`:"";const Se=ae.size?`${ae.size[0]}×${ae.size[1]}`:"",pe=ge;$e.textContent=pe==null?`drawing ${Se} at ${ae.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${pe.fps} fps`,pe.frameP90!=null?`p90 ${pe.frameP90} ms`:null,pe.calls!=null?`${pe.calls} draws`:null,pe.cpuMed!=null?`CPU ${pe.cpuMed} ms`:null,pe.renderPixelRatio?`while moving at ${pe.renderPixelRatio}× (${Se})`:`${Se} at ${ae.drawnPixelRatio}×`,pe.fastShaders?`fast shaders ${Object.values(pe.fastShaders).filter(Boolean).length}/${Object.keys(pe.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return j}const gt={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},J=z=>z?.tvColour?{...z.tvColour}:{...gt},Fe=z=>z?.tvColour?e.lights.find(ie=>ie.id===z.tvColour.light&&ie.follow):e.lights.find(ie=>ie.follow),me=()=>e.lights.filter(z=>(z.capabilities||[]).includes("color")&&z.link?.service==="homeassistant"&&String(z.link.id||"").startsWith("light.")),ze=z=>!!ln(`script.lamp_step_${String(z).split(".")[1]}`)||/KAJPLATS/i.test(yu(z));function Ve(z){let ie=!1;for(const ge of e.lights){if(ge.type!=="tv")continue;const Oe=Fe(ge),Q=ln(J(ge).target)?.state;if(!(!Oe||!Q)){if(Q===z.link?.id)return Oe.follow;Oe.id===z.id&&(ie=!0)}}return ie?null:z.follow||null}function xe(z){const ie=J(z);if(!ln(ie.interval)&&!ln(ie.band))return null;const ge=Fe(z),Oe=(Y,j)=>Ki("input_number","set_value",{value:j},Y).catch(ae=>B(ae.message||String(ae))),Q=Y=>e.lights.find(j=>j.link?.id===Y)?.name||ln(Y)?.attributes?.friendly_name||Y,Me=()=>ln(ie.target)?ln(ie.target).state:null,we=N("b"),Ee=ge?N("button.disp-toggle",{onclick:Y=>{Y.currentTarget.classList.toggle("on"),Ki("input_boolean","toggle",{},ge.follow).catch(j=>B(j.message||String(j)))}},N("span.disp-knob"),N("span",we,N("small","takes the colour of the top of the screen"))):null,ye=async Y=>{const j=ln(ie.target)?.attributes?.options||[];try{j.includes(Y)||await Ki("input_select","set_options",{options:[...j,Y]},ie.target),await Ki("input_select","select_option",{option:Y},ie.target)}catch(ae){B(ae.message||String(ae))}},rt=N("div.field-label",N("span","Light that follows")),tt=N("div.tv-target");let Ye=null;const Rt=()=>{const Y=Me();rt.style.display=tt.style.display=Y==null?"none":"";const j=me(),ae=JSON.stringify([Y,j.map(pe=>[pe.id,pe.name])]);if(Y==null||ae===Ye)return;Ye=ae;const Se=j.filter((pe,be)=>j.findIndex(Pe=>Pe.link.id===pe.link.id)===be).map(pe=>[pe.link.id,pe.name]);if(Se.some(([pe])=>pe===Y)||Se.push([Y,Q(Y)]),Se.length<=4)tt.replaceChildren(N("div.disp-seg",...Se.map(([pe,be])=>N(`button.pill${pe===Y?".on":""}`,{onclick:()=>{ye(pe)}},be))));else{const pe=N("select.media-select",{"aria-label":"Light that follows",onchange:()=>ye(pe.value)},...Se.map(([be,Pe])=>N("option",{value:be},Pe)));pe.value=Y,tt.replaceChildren(pe)}},It=(Y,j)=>{const ae=N("div.disp-seg");let Se=null;return{row:ae,draw:()=>{const be=Number(ln(Y)?.state);be!==Se&&(Se=be,ae.replaceChildren(...j.map(([Pe,We])=>N(`button.pill${be===Pe?".on":""}`,{onclick:()=>{Oe(Y,Pe)}},We))))}}},qt=It(ie.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),on=It(ie.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),un=It(ie.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),Wt=N("div.field-label",N("span","Fade")),$e=N("p.timer-note","This lamp can’t fade; steps only."),E=N("span"),$=N("span");return{el:N("div.tv-colour",Ee,rt,tt,N("div.field-label",N("span","Colour sampled every"),E),qt.row,N("div.field-label",N("span","Top band of the picture"),$),on.row,N("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Ee?.classList.toggle("on",ln(ge.follow)?.state==="on");const Y=Me();Ee&&(we.textContent=`${Y?Q(Y):ge.name} follows the picture`),Rt();const j=!!(Y&&ln(ie.fade)),ae=j&&!ze(Y);Wt.style.display=un.row.style.display=ae?"":"none",$e.style.display=j&&!ae?"":"none",j&&!ae&&($e.textContent=/KAJPLATS/i.test(yu(Y))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ae&&un.draw(),qt.draw(),on.draw();const Se=Number(ln(ie.interval)?.state),pe=Number(ln(ie.band)?.state);E.textContent=Number.isFinite(Se)?Se===0?"as fast as it can":`${Se} s + sampling`:"—",$.textContent=Number.isFinite(pe)?`top ${pe} %`:"—"}}}function Je(z){const ie=t.lightCfg.get(z),ge=ie.link.id,Oe=()=>ln(ge),Q=(Xe,Re)=>to(ge,Xe,Re).catch(dt=>B(`${ie.name}: ${dt.message||dt.code||dt}`)),Me=N("div.sheet-sub"),we=N("button.round.power",{"aria-label":"Power",onclick:()=>se(z)},ct("power",21,2.2)),Ee=Ue("%"),ye=[Ce(ie.name,Me,we),N("div.readout",Ee.el)];let rt=0;const tt=Go({min:0,max:100,value:Math.round((Oe()?.attributes?.volume_level??0)*100),gradient:fd,detent:5,onInput:Xe=>{rt=Date.now(),Ee.set(Xe,!1),clearTimeout(tt.t),tt.t=setTimeout(()=>Q("volume_set",{volume_level:Xe/100}),150)}}),Ye=N("button.round",{"aria-label":"Mute",onclick:()=>{Q("volume_mute",{is_volume_muted:!Oe()?.attributes?.is_volume_muted})}},ct("speaker",18)),Rt=N("div.slider-row",Ye,tt.el,N("button.round",{"aria-label":"Louder",onclick:()=>{Q("volume_up")}},ct("plus",18))),It=N("div.media-transport",N("button.round",{"aria-label":"Previous",onclick:()=>Q("media_previous_track")},ct("skipBack",18,2.2)),N("button.round.play",{"aria-label":"Play or pause",onclick:()=>{Q("media_play_pause")}},ct("play",20,2.2)),N("button.round",{"aria-label":"Next",onclick:()=>Q("media_next_track")},ct("skipFwd",18,2.2))),qt=It.children[1],on=N("select.media-select",{onchange:()=>Q("select_source",{source:on.value})}),un=N("select.media-select",{onchange:()=>Q("select_sound_mode",{sound_mode:un.value})}),Wt=N("label.media-field",N("span","Input"),on),$e=N("label.media-field",N("span","Sound mode"),un),E=N("div.sheet-note");let $=null,re=null,Y=null,j=null,ae=null,Se=null;if(ie.remote||ie.volumeScript){const Xe=Mt=>Ki("remote","send_command",{command:Mt},ie.remote).catch(Zt=>B(`Remote: ${Zt.message||Zt.code||Zt}`)),Re=Mt=>(ie.volumeScript?Ki("script",ie.volumeScript.replace(/^script\./,""),{steps:Mt}):to(ge,Mt>0?"volume_up":"volume_down")).catch(Zt=>B(`Volume: ${Zt.message||Zt.code||Zt}`)),dt=(Mt,Zt,yn,Bt="")=>{let Jt=0;const In=()=>{clearInterval(Jt),Jt=0};return N(`button.round${Bt}`,{"aria-label":Mt,onpointerdown:Ht=>{Ht.preventDefault(),yn(),In(),Jt=setInterval(yn,260)},onpointerup:In,onpointerleave:In,onpointercancel:In,oncontextmenu:Ht=>Ht.preventDefault()},Zt)},Nt=(Mt,Zt,yn,Bt="")=>N(`button.round${Bt}`,{"aria-label":Mt,onclick:()=>{yn()}},Zt);re=ie.volumeScript?e.lights.find(Mt=>Mt.type==="soundbar"&&Mt.room===ie.room&&Mt.link?.service==="homeassistant"&&Mt.link.id.startsWith("media_player."))?.link.id||null:ge;const Pt=re;Y=N("div.vol-track",N("i.vol-fill")),j=N("span.vol-pct",""),ae=N("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Pt&&to(Pt,"volume_mute",{is_volume_muted:!ln(Pt)?.attributes?.is_volume_muted}).catch(Mt=>B(`Mute: ${Mt.message||Mt.code||Mt}`))}},ct("volume",20,2));let Tt=null;const en=Mt=>{const Zt=Y.getBoundingClientRect();return $n(1-(Mt.clientY-Zt.top)/Zt.height,0,1)},Le=Mt=>{rt=Date.now(),Y.style.setProperty("--v",String(Mt)),j.textContent=`${Math.round(Mt*100)}%`};Y.addEventListener("pointerdown",Mt=>{!Pt||ln(Pt)?.attributes?.volume_level==null||(Mt.preventDefault(),Y.setPointerCapture(Mt.pointerId),Tt=!0,Le(en(Mt)))}),Y.addEventListener("pointermove",Mt=>{Tt&&Le(en(Mt))});const Ft=Mt=>{if(!Tt)return;Tt=null;const Zt=en(Mt);Le(Zt),to(Pt,"volume_set",{volume_level:Math.round(Zt*100)/100}).catch(yn=>B(`Volume: ${yn.message||yn.code||yn}`))};Y.addEventListener("pointerup",Ft),Y.addEventListener("pointercancel",()=>{Tt=null});const _t=ie.remote?N("div.dpad-ring",dt("Up",ct("up",26,2.4),()=>Xe("DPAD_UP"),".arrow.up"),dt("Left",ct("back",26,2.4),()=>Xe("DPAD_LEFT"),".arrow.left"),dt("Right",ct("next",26,2.4),()=>Xe("DPAD_RIGHT"),".arrow.right"),dt("Down",ct("down",26,2.4),()=>Xe("DPAD_DOWN"),".arrow.down"),Nt("OK",N("span","OK"),()=>Xe("DPAD_CENTER"),".ok")):null;Se=ie.remote?Nt("Play or pause",ct("play",20,2.2),()=>Xe("MEDIA_PLAY_PAUSE")):null;const Tn=ie.remote?N("div.remote-keys",Nt("Back",ct("undo",20,2.2),()=>Xe("BACK")),Nt("Home",ct("home",20,2),()=>Xe("HOME")),Se):null;$=N("div.remote-body",N("div.remote-main",_t,Tn),N("div.vol-pill",ae,dt("Volume up",ct("plus",20,2.4),()=>Re(1),".vol-key"),Y,dt("Volume down",ct("minus",20,2.4),()=>Re(-1),".vol-key"),j))}const pe=ie.type==="tv"?xe(ie):null,be=N("div.field-label",N("span","Volume")),Pe=N("div.field-label",N("span","Playback"));ye.push(...$?[N("div.field-label",N("span","Remote")),$]:[],be,Rt,Pe,It,...pe?[N("div.field-label",N("span","Backlight from the picture")),pe.el]:[],Wt,$e,E);const We=(Xe,Re,dt)=>{const Nt=JSON.stringify(Re);Xe.dataset.key!==Nt&&(Xe.dataset.key=Nt,Xe.replaceChildren(...Re.map(Pt=>N("option",{value:Pt},Pt)))),dt!=null&&document.activeElement!==Xe&&(Xe.value=dt)};return{nodes:ye,live:!0,update(){const Xe=Oe(),Re=Xe?.attributes||{},dt=r.lights[z].on;we.classList.toggle("on",dt);const Nt=[Re.app_name,Re.media_title].filter(Boolean).join(" · ");Me.replaceChildren(c.get(ie.room)," · ",N("b",Xe?Xe.state==="unavailable"?"Offline":Xe.state[0].toUpperCase()+Xe.state.slice(1):"Not found"),Nt?` · ${Nt}`:"");const Tt=Re.volume_level!=null&&!ie.volumeScript&&!$;Rt.style.display=be.style.display=Tt?"":"none",Tt&&Date.now()-rt>2500&&(tt.set(Math.round(Re.volume_level*100)),Ee.set(Math.round(Re.volume_level*100),!dt||Re.is_volume_muted)),Tt||Ee.set(dt?100:0,!dt),ye[1].style.display=$?"none":"",Ye.classList.toggle("on",!!Re.is_volume_muted);const en=Xe?.state==="playing";qt.replaceChildren(ct(en?"pause":"play",20,2.2)),Se?.replaceChildren(ct(en?"pause":"play",20,2.2));const Le=["playing","paused","buffering"].includes(Xe?.state)||!!Re.media_title;if(Pe.style.display=It.style.display=Le?"":"none",Y){const Ft=re?ln(re)?.attributes||{}:{},_t=Ft.volume_level!=null;Y.classList.toggle("unknown",!_t),_t&&Date.now()-rt>2500&&(Y.style.setProperty("--v",String(Ft.volume_level)),j.textContent=Ft.is_volume_muted?"muted":`${Math.round(Ft.volume_level*100)}%`),_t||(j.textContent=""),ae.replaceChildren(ct(Ft.is_volume_muted?"muted":"volume",20,2)),ae.classList.toggle("on",!!Ft.is_volume_muted)}Wt.style.display=Array.isArray(Re.source_list)&&Re.source_list.length?"":"none",Array.isArray(Re.source_list)&&We(on,Re.source_list,Re.source),$e.style.display=Array.isArray(Re.sound_mode_list)&&Re.sound_mode_list.length?"":"none",Array.isArray(Re.sound_mode_list)&&We(un,Re.sound_mode_list,Re.sound_mode),E.textContent=Xe?`${ge}${Re.source?` · input ${Re.source}`:""}`:`${ge} is not in Home Assistant right now`,pe?.update()}}}function Qe(z){const ie=g.get(z),ge=ie.members.filter(Me=>r.lights[Me]),Oe=[...new Set(ge.flatMap(Me=>t.lightCfg.get(Me).capabilities))],Q=()=>r.lights[ge.find(Me=>r.lights[Me].on)||ge[0]];return Ct(ge[0],{name:ie.name,caps:Oe,s:Q,set:Me=>{for(const we of ge)t.setLight(we,Me)},toggle:()=>{const Me=!ge.some(we=>r.lights[we].on);f(ie,Me)},sub:()=>{const Me=ge.filter(we=>r.lights[we].on).length;return[`Group · ${ge.length} lamps`," · ",N("b",Me?`${Me} on`:"Off")]}})}function Vt(z){const ie=l.get(z);if(!ie)return null;const ge=N("span.timer-text"),Oe=N("i"),Q=(tt,Ye,Rt,It)=>Ki(tt,Ye,Rt,It).catch(qt=>B(qt.message||String(qt))),Me=[N("div.timer-line",ct("clock",15,2.2),ge),N("div.timer-bar",Oe)];let we=null,Ee=null;const ye=ie.tplink;if(ye?.enabled||ye?.minutes){const tt=[];if(ye.enabled&&(we=N("button.disp-toggle.timer-auto",{onclick:()=>{Q("switch","toggle",{},ye.enabled)}},N("span.disp-knob"),N("span",N("b","Auto-off"),N("small","the plug switches itself off after a while"))),tt.push(we)),ye.minutes){Ee=N("span.timer-mins");const Ye=Rt=>()=>{const It=ln(ye.minutes),qt=It?.attributes||{},on=Math.min(qt.max??1440,Math.max(qt.min??1,(Number(It?.state)||0)+Rt));Q("number","set_value",{value:on},ye.minutes)};tt.push(N("div.timer-step",N("button.round",{"aria-label":"15 minutes less",onclick:Ye(-15)},ct("minus",16,2.4)),Ee,N("button.round",{"aria-label":"15 minutes more",onclick:Ye(15)},ct("plus",16,2.4))))}Me.push(...tt)}if(ie.countdown){const tt=()=>ln(ie.countdown),Ye=()=>({s:1,sec:1,min:60,h:3600})[tt()?.attributes?.unit_of_measurement]||1,Rt=It=>()=>{Q("number","set_value",{value:Math.round(It/Ye())},ie.countdown)};Me.push(N("div.timer-pills",N("span.timer-pre","Turn off in"),N("button.pill",{onclick:Rt(1800)},"30 min"),N("button.pill",{onclick:Rt(3600)},"1 h"),N("button.pill",{onclick:Rt(2*3600)},"2 h"),N("button.pill",{onclick:Rt(0)},"Cancel")))}for(const tt of ie.autos)Me.push(N("p.timer-note",`“${tt.name}” switches it off ${ul(tt.delay)} after it comes on.`));const rt=N("div.timer-box",...Me);return{el:rt,update(){const tt=d.get(z);if(rt.classList.toggle("running",!!tt),tt)ge.replaceChildren("Turns off in ",N("b",F1(tt.left)),N("span.timer-how",` · ${tt.how}`)),Oe.style.width=`${Math.max(0,Math.min(100,tt.left/tt.total*100))}%`;else{const Ye=ye?.enabled?ln(ye.enabled)?.state==="on":!!ye,Rt=Number(ln(ye?.minutes)?.state);ge.replaceChildren(ye&&Ye&&Rt>0?`Auto-off ${ul(Rt*60)} after it comes on`:ie.autos.length?"Switched off by an automation after a while":ye&&!Ye?"Auto-off is off":"No timer running"),Oe.style.width="0%"}if(we?.classList.toggle("on",ln(ye.enabled)?.state==="on"),Ee){const Ye=Number(ln(ye.minutes)?.state);Ee.textContent=Number.isFinite(Ye)?`after ${ul(Ye*60)}`:"—"}}}}function Ct(z,ie=null){const ge=ie?{...t.lightCfg.get(z),name:ie.name,capabilities:ie.caps}:t.lightCfg.get(z),Oe=ie?ie.s:()=>r.lights[z],Q=ie?ie.set:$e=>t.setLight(z,$e),Me=ge.capabilities,we=N("div.sheet-sub"),Ee=N("button.round.power",{"aria-label":"Power",onclick:()=>ie?ie.toggle():se(z)},ct("power",21,2.2)),ye=Ue("%"),rt=[Ce(ge.name,we,Ee),N("div.readout",ye.el)],tt={};Me.includes("brightness")&&(tt.brightness=Go({min:5,max:100,value:Math.round(Oe().brightness*100),gradient:fd,detent:5,onInput:$e=>Q({on:!0,brightness:$e/100})}),rt.push(N("div.slider-row",N("button.round",{"aria-label":"Dimmer",onclick:()=>{Q({on:!0,brightness:Oe().brightness-.1})}},ct("dim",18)),tt.brightness.el,N("button.round",{"aria-label":"Brighter",onclick:()=>{Q({on:!0,brightness:Oe().brightness+.1})}},ct("bright",18)))));let Ye=null;Me.includes("temp")&&(Ye=N("span"),tt.temp=Go({min:2200,max:6500,step:100,value:Oe().temp,gradient:DS,compact:!0,detent:500,onInput:$e=>Q({on:!0,temp:$e})}),rt.push(N("div.field-label",N("span","Colour temperature"),Ye),N("div.slider-row",tt.temp.el)));let Rt=null;const It=ie?null:Ve(ge);It&&(Rt=N("button.disp-toggle.follow",{onclick:()=>{Rt.classList.toggle("on"),Ki("input_boolean","toggle",{},It).catch($e=>B($e.message||String($e)))}},N("span.disp-knob"),N("span",N("b",ge.followLabel||"Follow the TV picture"),N("small","its colour comes from the top of the TV screen"))),rt.push(Rt));const qt=ie?null:Vt(z);qt&&rt.push(qt.el);let on=[],un=null,Wt=null;return Me.includes("color")?(Wt=N("span"),un=NM({value:Oe().color,onInput:$e=>Q({on:!0,color:$e})}),on=dd.map($e=>N("button.swatch",{"aria-label":`Colour ${$e}`,vars:{"--sw":$e},onclick:()=>{Q({on:!0,color:$e})}})),rt.push(N("div.field-label",N("span","Colour"),Wt),un.el,N("div.swatches",on))):rt.push(N("div.sheet-note",ct(ge.type,20),`${c.get(ge.room)} · drag across a light tile to dim it, or ${ni?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:rt,live:!!Rt,update(){const $e=Oe();Ee.classList.toggle("on",$e.on),Rt&&Rt.classList.toggle("on",ln(It)?.state==="on"),qt?.update(),ie?we.replaceChildren(...ie.sub()):we.replaceChildren(c.get(ge.room)," · ",N("b",$e.on?"On":"Off")),ye.set(Me.includes("brightness")?Math.round($e.brightness*100):$e.on?100:0,!$e.on),tt.brightness?.set(Math.round($e.brightness*100)),tt.temp?.set($e.temp),Ye&&(Ye.textContent=$e.color?"—":`${$e.temp} K`),on.forEach((E,$)=>E.classList.toggle("selected",$e.color?.toLowerCase()===dd[$])),un?.set($e.color),Wt&&(Wt.textContent=$e.color?$e.color.toUpperCase():"White")}}}function Mn(){T.classList.remove("show")}function En(z){if(!z){Mn();return}let ie,ge,Oe,Q;if(z.kind==="light"){const Me=t.lightCfg.get(z.id),we=r.lights[z.id];ie=Me.name,ge=El(Me,we),Oe=we.on,Q=wl(jo(we,gs))}else if(z.kind==="group"){const Me=g.get(z.id);if(!Me){Mn();return}const we=Me.members.filter(Ee=>r.lights[Ee]?.on).length;ie=Me.name,ge=`${we}/${Me.members.length} on · hold for controls`,Oe=we>0,Q=Me.color||"#7fb0ff"}else{const Me=t.acCfg.get(z.id),we=r.acs[z.id];ie=Me.name,ge=we.on?`${we.idle?"Idle":Sl[we.mode]} ${we.target}°`:"Off",Oe=we.on&&!we.idle,Q=Wn[we.mode]}T.replaceChildren(N("i.dot"),ie,N("span",ge)),T.classList.toggle("on",Oe),T.style.setProperty("--dot",Q),T.style.left=`${$n(z.x,70,K.clientWidth-70)}px`,T.style.top=`${Math.max(64,z.y)}px`,T.classList.add("show")}function as(){if(o.sheet?.kind==="ac"){const ge=r.acs[o.sheet.id];return ge.on?ge.mode==="cool"||ge.mode==="heat"||ge.mode==="auto"?IS(ge.target,t.acCfg.get(o.sheet.id)):new Ze(Wn[ge.mode]).multiplyScalar(.38):bl.clone().multiplyScalar(.8)}const z=new Ze(0,0,0);let ie=0;for(const ge of e.lights){const Oe=r.lights[ge.id];if(!Oe.on)continue;const Q=ge.capabilities.includes("brightness")?Oe.brightness:1;jo(Oe,gs),z.r+=gs.r*Q,z.g+=gs.g*Q,z.b+=gs.b*Q,ie+=Q}return ie?(z.multiplyScalar(.42/ie),bl.clone().lerp(z,$n(ie/3.5,.25,.8))):bl.clone()}function si(){const z=u.map(Ee=>r.lights[Ee.id]),ie=z.filter(Ee=>Ee.on).length,ge=Object.values(r.acs).filter(Ee=>Ee.on),Oe=ie>0||ge.length>0;C.replaceChildren(N("span.hs-count",N("span.live",{style:Oe?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),N("b",ie?`${ie} of ${z.length}`:"No")),N("span.hs-label",`lights on${ge.length?` · AC ${ge[0].target}°`:""}`)),I.classList.toggle("on",Oe);for(const[Ee,ye]of Ae)ye.classList.toggle("active",t.sceneActive(Ee));for(const[Ee,{b:ye,count:rt}]of Ut){ye.classList.toggle("active",o.room===Ee);const tt=u.filter(Ye=>(Ee==="all"||Ye.room===Ee)&&r.lights[Ye.id].on).length;rt.textContent=tt,rt.classList.toggle("zero",tt===0||Ee==="all")}for(const[Ee,{b:ye,count:rt}]of De){ye.classList.toggle("active",o.level===Ee),ye.setAttribute("aria-pressed",String(o.level===Ee));const tt=u.filter(Ye=>Ye.level===Ee&&r.lights[Ye.id].on).length;rt.textContent=tt,rt.classList.toggle("zero",tt===0)}const Q=u.filter(an),Me=Q.filter(Ee=>r.lights[Ee.id].on).length;O.replaceChildren(N("b",o.room==="all"?"Whole home":c.get(o.room)),` · ${Me} of ${Q.length} on`);for(const Ee of Z.values())Ee.update();for(const Ee of h)Ee();ue?.update();const we=wl(as());K.style.setProperty("--mood",we)}return t.on(()=>si()),window.addEventListener("keydown",z=>{z.key==="Escape"&&!et()&&s(null,"escape")}),de(),si(),{canvas:w,card:K,attach(z){a=z,K.classList.remove("booting"),zt(z.level),Et()},setTimerSources(z){l=z;for(const ie of z.keys())Z.get(ie)?.update()},setTimers(z){const ie=new Set([...d.keys(),...z.keys()]);d=z;for(const ge of ie)Z.get(ge)?.update();o.sheet?.kind==="light"&&(ie.has(o.sheet.id)||l.has(o.sheet.id))&&ue?.update()},levelShown:zt,viewMoved(z){qe.classList.toggle("show",z)},showTooltip:En,openSheet:Ie,closeSheet:et,selectRoom:St,toggleLight:se,get room(){return o.room},setNotch(z){K.style.setProperty("--notch-x",`${z}px`)},setAgentLive(z){P.hidden=!z},relayout(){K.classList.remove("relayout"),K.offsetWidth,K.classList.add("relayout"),clearTimeout(K.relayoutTimer),K.relayoutTimer=setTimeout(()=>K.classList.remove("relayout"),600)},setGroups(z,ie){h.length=0,m=ie,g=new Map(z.map(ge=>[ge.id,ge])),H.replaceChildren(...z.map(ge=>{const Oe=N("span.group-dot",{style:{background:ge.color}}),Q=N("span.group-n");let Me=0,we=!1;const Ee=N("button.group",{title:`${ge.name}: ${ge.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(we){we=!1;return}const ye=!ge.members.some(rt=>r.lights[rt]?.on);f(ge,ye),ie.show(ge,!0),setTimeout(()=>ie.show(ge,!1),1600)},onpointerdown:()=>{we=!1,Me=setTimeout(()=>{we=!0,Ie({kind:"group",id:ge.id})},450)},onpointerup:()=>clearTimeout(Me),onpointercancel:()=>clearTimeout(Me),onpointerenter:()=>ie.show(ge,!0),onpointerleave:()=>{clearTimeout(Me),o.sheet?.id!==ge.id&&ie.show(ge,!1)},oncontextmenu:ye=>ye.preventDefault()},Oe,N("span.group-name",ge.name),Q);return h.push(()=>{const ye=ge.members.filter(rt=>r.lights[rt]?.on).length;Ee.classList.toggle("on",ye>0),Q.textContent=`${ye}/${ge.members.length}`}),Ee})),H.style.display=z.length?"":"none",si()},confirmPower:Ne,setKioskIcon(z){x.replaceChildren(ct(z?"minimize":"maximize",17))},choose(z,ie,ge,{onHover:Oe=()=>{}}={}){const Q=K.getBoundingClientRect(),Me=ie.x-Q.left,we=ie.y-Q.top,Ee=z.length,ye=Ee<=2?62:Ee<=4?74:88,rt=()=>{oe.classList.add("hidden"),oe.replaceChildren(),Oe(null)},tt=z.slice(0,8).map((Ye,Rt)=>{const It=Ye.kind==="ac"?t.acCfg.get(Ye.id):t.lightCfg.get(Ye.id),qt=-Math.PI/2+Rt*2*Math.PI/Math.min(Ee,8),on=Ye.kind==="ac"?r.acs[Ye.id]?.on:r.lights[Ye.id]?.on,un=(It?.name||Ye.id).length>16?`${(It?.name||Ye.id).slice(0,15)}…`:It?.name||Ye.id;return N(`button.ring-item${on?".on":""}`,{style:{left:`${Me+Math.cos(qt)*ye}px`,top:`${we+Math.sin(qt)*ye}px`},onclick:Wt=>{Wt.stopPropagation(),rt(),ge(Ye)},onpointerenter:()=>Oe(Ye),onpointerleave:()=>Oe(null)},N("span.ring-icon",ct(Ye.kind==="ac"?It?.type==="thermostat"?"thermo":"ac":It?.type||"bulb",17)),N("span.ring-name",un))});oe.replaceChildren(N("div.ring-dot",{style:{left:`${Me}px`,top:`${we}px`}}),...tt),oe.classList.remove("hidden"),oe.onpointerdown=Ye=>{Ye.target===oe&&rt()}},toast:B,anchorMenu:X}}const Pc=["sun","sofa","film","moon","door","bed","tv","sparkles"],Lc=["north","south","east","west"],NS=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],pd=["id","name","room","type","pos","y","rot","length","capabilities","color"],md=["id","name","room","wall","pos","y","min","max"];class Nf extends Error{}const vt=n=>{throw new Nf(n)},Vi=n=>typeof n=="number"&&Number.isFinite(n),fa=n=>Array.isArray(n)&&n.length===2&&n.every(Vi),Ai=n=>Math.round(n*100)/100,Br=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function FS(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(Hr.some(s=>i[s])){for(const s of Hr)delete i[s];i.linked=!0}return e}function OS(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Br(s,Hr)]));for(const s of n[t]||[]){delete s.linked;for(const r of Hr)delete s[r];Object.assign(s,i.get(s.id)||{})}}return n}function Qo(n,e){(!n||typeof n!="object")&&vt(`${e}: a furniture item must be an object`),ha.includes(n.type)||vt(`${e}: unknown furniture type "${n.type}". Use one of: ${ha.join(", ")}`),fa(n.pos)||vt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Br(n,NS);t.pos=t.pos.map(Ai),t.rot!=null&&(Vi(t.rot)||vt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Vi(t[i])&&t[i]>.1&&t[i]<12)&&vt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(fa(t.size)&&t.size.every(i=>i>.1&&i<15))&&vt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&vt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&vt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function kr(n,[e,t],i){const s=Nc(n)[0].id;return(n.rooms||[]).find(r=>(i==null||(r.level??s)===i)&&e>=r.rect[0]-.01&&e<=r.rect[0]+r.rect[2]+.01&&t>=r.rect[1]-.01&&t<=r.rect[1]+r.rect[3]+.01)}const Dc=(n,e)=>e?.level??Nc(n)[0].id,Tl=(n,e,t)=>Dc(n,e)===Dc(n,t);function ms(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&vt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function gd(n,e){return Array.isArray(n)&&n.length===4&&n.every(Vi)&&n[2]>.3&&n[3]>.3||vt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ai)}function BS(n,e){(!Array.isArray(e)||!e.length)&&vt('"operations" must be a non-empty list');const t=structuredClone(n);for(const l of["rooms","openings","furniture","lights","acs","scenes"])t[l]=t[l]||[];const i=t.furniture.length,s=t.openings.length,r=new Set,o=new Set,a=[],c=[],u=(l,d)=>((!Number.isInteger(l.index)||l.index<0||l.index>=i)&&vt(`${d}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),r.has(l.index)&&vt(`${d}: furniture #${l.index} is already removed in this edit`),l.index);return e.forEach((l,d)=>{const h=`Operation ${d+1} (${l?.op})`;switch((!l||typeof l!="object")&&vt(`Operation ${d+1} must be an object`),l.op){case"set_home":{l.name!=null&&(t.name=String(l.name).slice(0,60)),l.outdoorTemp!=null&&(Vi(l.outdoorTemp)||vt(`${h}: outdoorTemp must be a number`),t.outdoorTemp=l.outdoorTemp),l.wallHeight!=null&&(Vi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||vt(`${h}: wallHeight must be 1.8–6 m`),t.wallHeight=l.wallHeight),l.camera!=null&&(t.camera={...t.camera,...Br(l.camera,["azimuth","elevation"])}),c.push("home settings");break}case"add_room":{(typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&vt(`${h}: "id" must be a short word like "office"`),t.rooms.some(_=>_.id===l.id)&&vt(`${h}: a room "${l.id}" already exists`),l.floor!=null&&!Pr.includes(l.floor)&&vt(`${h}: "floor" must be one of ${Pr.join(", ")}`);const f={id:l.id,name:String(l.name||l.id),rect:gd(l.rect,h),floor:l.floor||"oak"};l.level!=null&&(f.level=String(l.level)),t.rooms.push(f),c.push(`added room ${l.name||l.id}`);break}case"add_floor":case"update_floor":{const f=l.op==="add_floor";if((typeof l.id!="string"||!/^[a-z0-9_.-]+$/i.test(l.id))&&vt(`${h}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const v of["rooms","furniture","openings"])for(const m of t[v])m.level??="ground"}let _=t.levels.find(v=>v.id===l.id);f&&_&&vt(`${h}: a floor "${l.id}" already exists`),!f&&!_&&vt(`${h}: there is no floor "${l.id}". Floors: ${t.levels.map(v=>v.id).join(", ")}`),f&&(_={id:l.id,name:String(l.name||l.id)},l.below?t.levels.unshift(_):t.levels.push(_)),l.name!=null&&(_.name=String(l.name).slice(0,40)),l.wallHeight!=null&&(Vi(l.wallHeight)&&l.wallHeight>1.8&&l.wallHeight<6||vt(`${h}: wallHeight must be 1.8–6 m`),_.wallHeight=l.wallHeight),c.push(`${f?"added":"changed"} floor ${_.name}`);break}case"update_room":{const f=t.rooms[ms(t.rooms,l.id,"room")];if(l.name!=null&&(f.name=String(l.name)),l.rect!=null){const _=gd(l.rect,h),[v,m]=[_[0]-f.rect[0],_[1]-f.rect[1]];if(l.moveContents!==!1&&(v||m)){const g=b=>kr({rooms:[f]},b);for(const b of t.furniture)Tl(t,b,f)&&g(b.pos)&&(b.pos=[Ai(b.pos[0]+v),Ai(b.pos[1]+m)]);for(const b of[...t.lights,...t.acs])b.room===f.id&&(b.pos=[Ai(b.pos[0]+v),Ai(b.pos[1]+m)])}f.rect=_}l.floor!=null&&(Pr.includes(l.floor)||vt(`${h}: "floor" must be one of ${Pr.join(", ")}`),f.floor=l.floor),c.push(`updated room ${f.name}`);break}case"remove_room":{const f=ms(t.rooms,l.id,"room");[...t.lights,...t.acs].filter(m=>m.room===l.id).some(Ri)&&vt(`${h}: this room has devices linked to real hardware; unlink them in the editor first`);const v=t.rooms[f];t.furniture.forEach((m,g)=>{g<i&&Tl(t,m,v)&&kr({rooms:[v]},m.pos)&&r.add(g)}),t.lights=t.lights.filter(m=>m.room!==l.id),t.acs=t.acs.filter(m=>m.room!==l.id),t.rooms.splice(f,1),c.push(`removed room ${v.name}`);break}case"furnish_room":{const f=t.rooms[ms(t.rooms,l.room,"room")];Array.isArray(l.items)||vt(`${h}: "items" must be a list of furniture`),t.furniture.forEach((_,v)=>{v<i&&Array.isArray(_.pos)&&Tl(t,_,f)&&kr({rooms:[f]},_.pos)?.id===f.id&&r.add(v)}),l.items.forEach((_,v)=>a.push(Qo(f.level&&!_?.level?{..._,level:f.level}:_,`${h}, item ${v+1}`))),c.push(`refurnished ${f.name} (${l.items.length} pieces)`);break}case"add_furniture":{const f=l.items||[l.item];f.forEach((_,v)=>a.push(Qo(_,`${h}, item ${v+1}`))),c.push(`added ${f.map(_=>_.type).join(", ")}`);break}case"update_furniture":{const f=u(l,h);t.furniture[f]=Qo({...t.furniture[f],...l.set||{}},h),c.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(l,h);r.add(f),c.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=l.type||"door";["door","window","open"].includes(f)||vt(`${h}: "type" must be door, window or open`),(!fa(l.from)||!fa(l.to))&&vt(`${h}: "from" and "to" must be [x, z] points on a wall`),l.from[0]!==l.to[0]&&l.from[1]!==l.to[1]&&vt(`${h}: an opening must be horizontal or vertical`);const _={type:f,from:l.from.map(Ai),to:l.to.map(Ai)};l.level!=null&&(_.level=String(l.level)),f==="window"&&(Vi(l.sill)&&(_.sill=l.sill),Vi(l.head)&&(_.head=l.head)),t.openings.push(_),c.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(l.index)||l.index<0||l.index>=s)&&vt(`${h}: "index" must be 0–${s-1}`),o.add(l.index),c.push(`removed ${t.openings[l.index].type} #${l.index}`);break}case"add_light":case"add_ac":{const f=l.op==="add_light",_=f?t.lights:t.acs,v=Br(l,f?pd:md);(typeof v.id!="string"||!v.id)&&vt(`${h}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(m=>m.id===v.id)&&vt(`${h}: id "${v.id}" is taken`),f&&!Ul.includes(v.type)&&vt(`${h}: "type" must be one of ${Ul.join(", ")}`),!f&&!Lc.includes(v.wall)&&vt(`${h}: "wall" must be one of ${Lc.join(", ")}`),_.push(v),c.push(`added ${f?"light":"AC"} ${v.name||v.id}`);break}case"update_light":case"update_ac":{const f=l.op==="update_light",_=f?t.lights:t.acs,v=ms(_,l.id,f?"light":"AC"),m=Br(l.set,(f?pd:md).filter(g=>g!=="id"));(Hr.some(g=>l.set?.[g])||l.set?.linked!=null)&&vt(`${h}: links to real devices are made in the editor, not here`),Object.assign(_[v],m),c.push(`changed ${_[v].name||_[v].id}`);break}case"remove_light":case"remove_ac":{const f=l.op==="remove_light",_=f?t.lights:t.acs,v=ms(_,l.id,f?"light":"AC");Ri(_[v])&&vt(`${h}: "${_[v].name}" is a real device; unlink it in the editor before removing it`);const[m]=_.splice(v,1);for(const g of t.scenes)delete g[f?"lights":"acs"]?.[m.id];c.push(`removed ${m.name||m.id}`);break}case"add_scene":case"update_scene":{const f=l.op==="add_scene",_=f?l:{...t.scenes[ms(t.scenes,l.id,"scene")],...l.set||{}};f&&t.scenes.some(m=>m.id===l.id)&&vt(`${h}: a scene "${l.id}" already exists`),(typeof _.id!="string"||!_.id)&&vt(`${h}: "id" is required`),_.icon!=null&&!Pc.includes(_.icon)&&vt(`${h}: "icon" must be one of ${Pc.join(", ")}`);const v={id:_.id,name:String(_.name||_.id),icon:_.icon||"sparkles",lights:_.lights||{},acs:_.acs||{}};for(const[m,g]of Object.entries(v.lights))m!=="*"&&!t.lights.some(b=>b.id===m)&&vt(`${h}: unknown light "${m}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&vt(`${h}: scene brightness is 0–1 (0.6 = 60%)`);for(const m of Object.keys(v.acs))m!=="*"&&!t.acs.some(g=>g.id===m)&&vt(`${h}: unknown AC "${m}"`);f?t.scenes.push(v):t.scenes[t.scenes.findIndex(m=>m.id===l.id)]=v,c.push(`${f?"added":"changed"} scene ${v.name}`);break}case"remove_scene":{const f=ms(t.scenes,l.id,"scene");c.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:vt(`${h}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((l,d)=>!r.has(d)).concat(a),t.openings=t.openings.filter((l,d)=>!o.has(d)),{plan:t,changes:c,warnings:Ff(t)}}function Ff(n){try{Fc(structuredClone(n))}catch(t){vt(t.message)}const e=[];n.furniture.forEach((t,i)=>{ha.includes(t.type)||vt(`Furniture #${i} has unknown type "${t.type}"`),kr(n,t.pos,Dc(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&kr({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function kS(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&vt('"plan" must be a floor plan object with a "rooms" list');const t=OS(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,r)=>Qo(s,`Furniture #${r}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Ri(s)&&![...t.lights||[],...t.acs||[]].some(r=>r.id===s.id));return i.length&&vt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:Ff(t)}}const zS={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Al(){return ha.map(n=>{const[e,t]=P1({type:n});return{type:n,footprint:[Ai(e),Ai(t)],about:zS[n]||n}})}const Cr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Rr={warm:2700,neutral:4e3,cool:6500},Vo=(n,e,t)=>Math.min(t,Math.max(e,n)),_d=n=>`${Math.round(n*100)}%`;class Ic extends Error{}const On=n=>{throw new Ic(n)};function HS({store:n,config:e,raw:t,render:i,onAction:s}){const{state:r}=n,o=new Map(e.rooms.map(y=>[y.id,y.name]));function a(y){const F=y.capabilities;return F.length?[F.includes("brightness")&&"dims",F.includes("temp")&&"white temperature",F.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function c(y,F=r.lights[y.id]){if(!F.on)return"off";const U=["on"];return y.capabilities.includes("brightness")&&U.push(_d(F.brightness)),F.color&&y.capabilities.includes("color")?U.push(`colour ${F.color}`):y.capabilities.includes("temp")&&U.push(`${F.temp} K`),U.join(", ")}function u(y,F=r.acs[y.id]){const U=`room ${F.roomTemp.toFixed(1)}°C`;return F.on?`on, ${F.mode}, target ${F.target}°C, fan ${F.fan} (${U})`:`off (${U})`}const l=y=>({id:y.id,name:y.name,room:y.room,type:y.type,abilities:y.capabilities,real:Ri(y),...r.lights[y.id],brightness:Math.round(r.lights[y.id].brightness*100)}),d=y=>({id:y.id,name:y.name,room:y.room,real:Ri(y),min:y.min,max:y.max,modes:n.acFeatures(y.id).modes,fans:n.acFeatures(y.id).fans,on:r.acs[y.id].on,target:r.acs[y.id].target,mode:r.acs[y.id].mode,fan:r.acs[y.id].fan,roomTemp:r.acs[y.id].roomTemp});function h(){const y=e.lights.filter(B=>r.lights[B.id].on).length,F=e.acs.filter(B=>r.acs[B.id].on).length,U=e.scenes.find(B=>B.id===r.scene),V=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${y} on), ${e.acs.length} air conditioners (${F} running).${U?` Active scene: ${U.name}.`:""}`];for(const B of e.rooms){const le=e.lights.filter(De=>De.room===B.id),oe=e.acs.filter(De=>De.room===B.id);if(!le.length&&!oe.length){V.push("",`${B.name} [${B.id}] — no devices`);continue}V.push("",`${B.name} [${B.id}]`);for(const De of le)V.push(`  • ${De.name} [${De.id}] — light (${De.type}; ${a(De)}): ${c(De)}`);for(const De of oe)V.push(`  • ${De.name} [${De.id}] — air conditioner (${De.min}–${De.max}°C): ${u(De)}`)}return e.scenes.length&&V.push("",`Scenes: ${e.scenes.map(B=>`${B.name} [${B.id}]`).join(", ")}`),V.join(`
`)}function f(){return{home:e.name,scene:r.scene,rooms:e.rooms.map(y=>({id:y.id,name:y.name,lights:e.lights.filter(F=>F.room===y.id).map(l),acs:e.acs.filter(F=>F.room===y.id).map(d)})),scenes:e.scenes.map(y=>({id:y.id,name:y.name}))}}const _=y=>String(y).toLowerCase().replace(/[\s_-]+/g," ").trim();function v(y,F,U){y==null&&On(`Say which ${U} to change: ids, room ids, names, or "all".`);const V=Array.isArray(y)?y:[y];V.length||On(`The list of ${U} is empty.`);const B=new Set;for(const le of V){const oe=_(le);if(oe==="all"||oe==="*"||oe==="everything"){for(const K of F)B.add(K);continue}const De=F.find(K=>K.id===le);if(De){B.add(De);continue}const Be=e.rooms.find(K=>K.id===le||_(K.name)===oe);if(Be){const K=F.filter(Ae=>Ae.room===Be.id);K.length||On(`${Be.name} has no ${U}.`);for(const Ae of K)B.add(Ae);continue}const qe=F.filter(K=>_(K.name)===oe||_(`${o.get(K.room)} ${K.name}`)===oe);if(qe.length===1){B.add(qe[0]);continue}const X=F.filter(K=>_(`${o.get(K.room)} ${K.name} ${K.id}`).includes(oe));if((qe.length>1||X.length>1)&&On(`"${le}" matches several ${U}: ${(qe.length>1?qe:X).map(K=>`${K.name} [${K.id}]`).join(", ")}. Use an id.`),X.length===1){B.add(X[0]);continue}On(`No ${U.replace(/s$/,"")} matches "${le}". Known: ${F.map(K=>`${K.name} [${K.id}]`).join(", ")}.`)}return[...B]}function m(y){const F=_(y);if(Cr[F])return Cr[F];const U=String(y).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(U)?U.toLowerCase():(On(`Colour "${y}" is not understood. Use #rrggbb or one of ${Object.keys(Cr).join(", ")}.`),null)}function g(y){const F=v(y.lights??y.targets??y.target,e.lights,"lights"),U=[],V=[];for(const B of F){const le=B.capabilities,oe={};if(y.on!=null&&(oe.on=!!y.on),y.brightness!=null){const De=Number(y.brightness);Number.isFinite(De)||On('"brightness" is a percentage, 1–100.'),le.includes("brightness")?(oe.brightness=Vo(De>1||De===0?De/100:De,.05,1),oe.on??=!0):U.push(`${B.name} cannot dim.`)}y.white!=null&&y.color_temperature==null&&(y.color_temperature=Rr[_(y.white)]??On('"white" is warm, neutral or cool.')),y.color_temperature!=null&&(le.includes("temp")?(oe.temp=Vo(Number(y.color_temperature),2200,6500),oe.color=null,oe.on??=!0):U.push(`${B.name} has no adjustable white.`)),y.color!=null&&(le.includes("color")?(oe.color=m(y.color),oe.on??=!0):U.push(`${B.name} cannot change colour.`)),y.toggle&&(oe.on=!r.lights[B.id].on),Object.keys(oe).length&&(n.setLight(B.id,oe),V.push(B))}return!V.length&&!U.length&&On('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:V,notes:U}}function b(y){const F=v(y.acs??y.targets??y.target,e.acs,"air conditioners"),U=[],V=[];for(const B of F){const le=n.acFeatures(B.id),oe={};if(y.temperature!=null){const De=Math.round(Number(y.temperature));Number.isFinite(De)||On('"temperature" is in °C.'),(De<B.min||De>B.max)&&U.push(`${B.name} goes from ${B.min} to ${B.max}°C; set to ${Vo(De,B.min,B.max)}.`),oe.target=Vo(De,B.min,B.max)}y.mode!=null&&(le.modes.includes(y.mode)||On(`${B.name} modes: ${le.modes.join(", ")}.`),oe.mode=y.mode),y.fan!=null&&(le.fans.includes(y.fan)||On(`${B.name} fan speeds: ${le.fans.join(", ")}.`),oe.fan=y.fan),y.on!=null?oe.on=!!y.on:Object.keys(oe).length&&(oe.on=!0),Object.keys(oe).length&&(n.setAC(B.id,oe),V.push(B))}return V.length||On('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:V,notes:U}}function L(y){const F=_(y.scene??""),U=e.scenes.find(V=>V.id===y.scene||_(V.name)===F);return U||On(`No scene "${y.scene}". Scenes: ${e.scenes.map(V=>`${V.name} [${V.id}]`).join(", ")||"none"}.`),n.applyScene(U.id),U}function w(y,F,U){return[...y.map(B=>U==="light"?`${o.get(B.room)} · ${B.name}: ${c(B)}`:`${o.get(B.room)} · ${B.name}: ${u(B)}`),...F].join(`
`)}function T(y,F){const U=y.map(le=>le.name),V=U.length>3?`${U.length} ${F==="light"?"lights":"ACs"}`:U.join(", ");if(F==="light"){const le=y.filter(qe=>r.lights[qe.id].on).length,oe=le===y.length?"On":le===0?"Off":"Set",De=r.lights[y[0].id],Be=y.length===1&&De.on&&y[0].capabilities.includes("brightness")?` · ${_d(De.brightness)}`:"";return`${oe}: ${V}${Be}`}const B=r.acs[y[0].id];return B.on?`${V} → ${B.target}° ${B.mode}`:`Off: ${V}`}const C={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},I={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Al().map(y=>y.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},M=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:h(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:C,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Rr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Cr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(y){const{changed:F,notes:U}=g(y);return{text:w(F,U,"light")||U.join(`
`),summary:F.length?T(F,"light"):U[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...C,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Pd},fan:{type:"string",enum:Ld}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(y){const{changed:F,notes:U}=b(y);return{text:w(F,U,"ac"),summary:T(F,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(y){const F=L(y),U=e.lights.filter(V=>r.lights[V.id].on);return{text:`Scene "${F.name}" is on. Lights on now: ${U.map(V=>`${V.name} (${c(V)})`).join(", ")||"none"}.`,summary:`Scene · ${F.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const y=FS(t),F=(y.furniture||[]).map((U,V)=>({index:V,...U}));return{text:`${vd}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Al().map(U=>`  ${U.type} — [${U.footprint.join(", ")}] — ${U.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...y,furniture:F},null,1)}`,data:{plan:{...y,furniture:F},catalogue:Al()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Pr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:I},item:I,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Ul.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Lc},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Pc},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(y){const{plan:F,changes:U,warnings:V}=BS(t,y.operations);return{text:`Saved: ${U.join("; ")}. The 3D model on the user's screen is updating now.`+(V.length?`
Check: ${V.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:y.note||GS(U.join(", ")),savePlan:F}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(y){const F=typeof y.plan=="string"?JSON.parse(y.plan):y.plan;for(const B of F?.furniture||[])delete B.index;const{plan:U,warnings:V}=kS(t,F);return{text:"Saved. The 3D model on the user's screen is updating now."+(V.length?`
Check: ${V.join("; ")}.`:""),summary:y.note||"Replaced the floor plan",savePlan:U}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(y){y.room&&!e.rooms.some(B=>B.id===y.room)&&On(`No room "${y.room}".`);const F=await i?.(y.room||null);F||On("The 3D view cannot draw right now.");const[U,V]=F.split(",");return{image:{data:V,mimeType:U.slice(5).split(";")[0]},text:`The 3D model${y.room?` of ${o.get(y.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],p=(y,F)=>y.group==="read"||y.group==="control"&&F?.control!==!1||y.group==="edit"&&F?.edit!==!1;function x(y){return M.filter(F=>p(F,y)).map(({name:F,title:U,description:V,inputSchema:B,annotations:le})=>({name:F,title:U,description:V,inputSchema:B,annotations:le}))}async function A(y,F,U,V){const B=M.find(le=>le.name===y);if(!B)return P(`Unknown tool "${y}". Tools: ${x(U).map(le=>le.name).join(", ")}.`,`Unknown tool ${y}`);if(!p(B,U))return P(`The owner of this home has not allowed ${B.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${B.title}`);try{const le=await B.run(F||{});B.group==="control"&&s?.({client:V,summary:le.summary});const oe=[];le.image&&oe.push({type:"image",...le.image}),oe.push({type:"text",text:le.text});const De={content:oe,isError:!1,summary:le.summary,quiet:le.quiet||!1};return le.data&&(De.structuredContent=le.data),le.savePlan&&(De.savePlan=le.savePlan),le.undo&&(De.undo=!0),De}catch(le){return!(le instanceof Ic)&&!(le instanceof Nf)&&!(le instanceof SyntaxError)&&console.error(le),P(le.message,`${B.title} failed: ${le.message.length>80?`${le.message.slice(0,78)}…`:le.message}`)}}function P(y,F){return{content:[{type:"text",text:`Error: ${y}`}],isError:!0,summary:F}}function G(y,F,U,V){const[B,le,oe,De]=y,Be=(X,K)=>({text:`${X}

${H(F)}`,summary:K,ok:!0}),qe=(X,K=400)=>({text:`Not done: ${X}

The guide with every link: ${F}`,status:K,ok:!1,summary:`Link refused: ${X}`});try{if(B==="state"||!B)return{text:`${h()}

${H(F)}`,summary:"Looked at the home",ok:!0};if(U?.control===!1)return qe("the owner has not allowed controlling devices through this link.",403);let X;if(B==="light"){const K={lights:[le]};if(oe==="on"||oe==="off")K.on=oe==="on";else if(oe==="toggle")K.toggle=!0;else if(oe==="brightness")K.brightness=Number(De);else if(Rr[oe])K.color_temperature=Rr[oe];else if(oe==="kelvin")K.color_temperature=Number(De);else if(oe==="color")K.color=De;else return qe(`unknown light action "${oe}".`);return X=g(K),s?.({client:V,summary:T(X.changed,"light")}),Be(`Done.
${w(X.changed,X.notes,"light")}`,T(X.changed,"light"))}if(B==="ac"){const K={acs:[le]};if(oe==="on"||oe==="off")K.on=oe==="on";else if(oe==="temp")K.temperature=Number(De);else if(oe==="mode")K.mode=De;else if(oe==="fan")K.fan=De;else return qe(`unknown AC action "${oe}".`);return X=b(K),s?.({client:V,summary:T(X.changed,"ac")}),Be(`Done.
${w(X.changed,X.notes,"ac")}`,T(X.changed,"ac"))}if(B==="scene"){const K=L({scene:le});return s?.({client:V,summary:`Scene · ${K.name}`}),Be(`Done. Scene "${K.name}" is on.`,`Scene · ${K.name}`)}if(B==="room"||B==="all"){const K=B==="room"?le:"all",[Ae,Ke]=B==="room"?[oe,De]:[le,oe];if(B==="all"&&Ae==="off"){n.setAllLights(!1);for(const ke of e.acs)n.setAC(ke.id,{on:!1});return s?.({client:V,summary:"Everything off"}),Be("Done. Every light and air conditioner is off.","Everything off")}if(Ae==="lights"&&(Ke==="on"||Ke==="off")){X=g({lights:[K],on:Ke==="on"});const ke=`${Ke==="on"?"On":"Off"}: ${K==="all"?"all lights":`${o.get(K)||K} lights`}`;return s?.({client:V,summary:ke}),Be(`Done.
${w(X.changed,X.notes,"light")}`,ke)}if(Ae==="acs"&&(Ke==="on"||Ke==="off")){X=b({acs:[K],on:Ke==="on"});const ke=`${Ke==="on"?"On":"Off"}: ${K==="all"?"all ACs":`${o.get(K)||K} ACs`}`;return s?.({client:V,summary:ke}),Be(`Done.
${w(X.changed,X.notes,"ac")}`,ke)}}return qe(`"${y.join("/")}" is not an action link.`,404)}catch(X){return X instanceof Ic||console.error(X),qe(X.message)}}const H=y=>`The home now:
${h()}

All actions: ${y}`;function D(y){const F=[y?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",y?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${F.length?` and ${F.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(y?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function O(y,F){const U=F?.control!==!1,V=F?.edit!==!1,B=[];if(B.push(`# House Control — ${e.name}`,""),B.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),B.push("## Rules",""),B.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),B.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),B.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),B.push("- Air conditioners may be infrared: the state below is what was last sent to them."),U||B.push("- The owner made this link read-only for devices: you can look, but not switch anything."),B.push(""),B.push("## How to act",""),B.push("Use the first of these that you can:",""),B.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${y}/mcp\` (Streamable HTTP, no sign-in). Tools: ${x(F).map(le=>le.name).join(", ")}.`),B.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${y}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${y}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${y}/api/tools\`; OpenAPI: \`${y}/openapi.json\`.`),B.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${y}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),B.push(""),B.push("## The home right now","","```",h(),"```",""),B.push(`Fresh state at any time: ${y}/do/state`,""),U){B.push("## Action links",""),B.push("### Everything"),B.push(`- All lights on: ${y}/do/all/lights/on`),B.push(`- All lights off: ${y}/do/all/lights/off`),e.acs.length&&B.push(`- Every air conditioner off: ${y}/do/all/acs/off`),B.push(`- Everything off (lights and air conditioners): ${y}/do/all/off`);for(const le of e.scenes)B.push(`- Scene "${le.name}": ${y}/do/scene/${encodeURIComponent(le.id)}`);for(const le of e.rooms){const oe=e.lights.filter(Be=>Be.room===le.id),De=e.acs.filter(Be=>Be.room===le.id);if(!(!oe.length&&!De.length)){B.push("",`### ${le.name}`),oe.length>1&&B.push(`- All ${le.name} lights: on ${y}/do/room/${le.id}/lights/on · off ${y}/do/room/${le.id}/lights/off`);for(const Be of oe){const qe=`${y}/do/light/${encodeURIComponent(Be.id)}`,X=[`on ${qe}/on`,`off ${qe}/off`];if(Be.capabilities.includes("brightness"))for(const K of[10,30,50,75,100])X.push(`${K}% ${qe}/brightness/${K}`);if(Be.capabilities.includes("temp"))for(const K of Object.keys(Rr))X.push(`${K} white ${qe}/${K}`);if(Be.capabilities.includes("color"))for(const K of Object.keys(Cr))X.push(`${K} ${qe}/color/${K}`);B.push(`- ${Be.name} [${c(Be)}]: ${X.join(" · ")}`)}for(const Be of De){const qe=`${y}/do/ac/${encodeURIComponent(Be.id)}`,X=n.acFeatures(Be.id),K=[];for(let Ae=Math.max(Be.min,17);Ae<=Math.min(Be.max,28);Ae++)K.push(`${Ae}° ${qe}/temp/${Ae}`);B.push(`- ${Be.name} [${u(Be)}]: on ${qe}/on · off ${qe}/off`),B.push(`  - temperature (switches it on): ${K.join(" · ")}`),B.push(`  - mode: ${X.modes.map(Ae=>`${Ae} ${qe}/mode/${Ae}`).join(" · ")}`),B.push(`  - fan: ${X.fans.map(Ae=>`${Ae} ${qe}/fan/${Ae}`).join(" · ")}`)}}}B.push("")}if(V){B.push("## Changing the home itself (the 3D model)",""),B.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),B.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${y}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),B.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),B.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),B.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const le=e.rooms[0]?.id||"living";B.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${le}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),B.push(vd,"")}return B.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),B.join(`
`)}return{async handle(y){const{op:F,permissions:U,base:V,client:B}=y;switch(F){case"tools":return{tools:x(U)};case"call":return A(y.tool,y.arguments,U,B);case"guide":return{text:O(V,U)};case"instructions":return{text:D(U)};case"link":return G(y.path||[],V,U,B);default:return{error:`Unknown request ${F}`}}}}}const GS=n=>n.charAt(0).toUpperCase()+n.slice(1),vd=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,VS=720,xd=360,Md=480,WS=600;function $S(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Md,Math.max(xd,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=VS&&n>e*.8){const s=Math.min(Md,Math.max(xd,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=WS&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const XS=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function qS(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const r=e.lights.filter(a=>a.room===s).map(a=>a.id),o=t.on??!r.some(a=>n.state.lights[a].on);for(const a of r)n.setLight(a,{on:o});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(r=>r.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const YS=900;let Cl=0,yd=0;function KS(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Sd(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function bd(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const Rl=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function ZS(){const n=KS();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(Sd(n)){bd(n,e),Cl=i+YS,Rl(t);return}if(i<Cl){Rl(t);return}e!=="pointermove"&&i-yd>1e3&&(yd=i,bd(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<Cl||Sd(n))&&Rl(t)},{capture:!0,passive:!1})}}Ac();const wd=[62,50],tr=document.getElementById("app");ni&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));ni&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}function JS(){const n=document.body.appendChild(N("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function jS(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function QS(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function zr(n,e){console.error(e),tr.replaceChildren(N("div.fatal",N("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",N("code",String(e?.message||e)))),String(e?.message||e)}async function eb(){let n,e;try{e=await Cd(),n=Fc(structuredClone(e))}catch(p){zr("Could not open this home",p);return}const t=Ap(n);tp(n);const i=[...n.lights,...n.acs].some(Ri);if(!t.restored&&!i){const p=n.scenes.find(x=>x.id==="cozy")||n.scenes[1]||n.scenes[0];p&&t.applyScene(p.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const r=US(tr,n,t,{onFocus:p=>s?.focus(p),onMenu:(p,x)=>{if(x!=="escape"){if(x!=="agent")if(x==="scan")jS("scan",r.room!=="all"?r.room:null);else if(x==="kiosk"){const{on:A,ok:P}=AS();r.setKioskIcon(A),r.toast(P?A?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else x==="layout"?r.openSheet({kind:"display"}):QS()}}});try{let p=function(A){if(A.kind==="ac"||A.kind==="group"){r.openSheet({kind:A.kind,id:A.id});return}const P=t.lightCfg.get(A.id);if(P.dumb||P.plate&&!Ri(P)){x(A);return}r.openSheet({kind:"light",id:A.id})},x=function(A){if(A)if(A.kind==="light"){const P=t.lightCfg.get(A.id);if(P.dumb){const G=P.poweredBy&&t.lightCfg.get(P.poweredBy);G&&s.highlight(G.id),r.toast(G?`${P.name} is powered by ${G.name}${Ri(G)?"":" (a plain switch)"}`:`${P.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(P.plate&&!Ri(P)){s.highlight(P.id,2);const G=n.lights.filter(H=>H.poweredBy===P.id).map(H=>H.name);r.toast(`${P.name} is a plain switch${G.length?` for ${G.join(", ")}`:""}`);for(const H of n.lights)H.poweredBy===P.id&&s.highlight(H.id,2);return}r.confirmPower(P,!t.state.lights[A.id].on,()=>{t.toggleLight(A.id);for(const G of n.lights)G.poweredBy===A.id&&s.highlight(G.id,2)})}else A.kind==="ac"?r.openSheet(A):A.kind==="room"&&r.selectRoom(A.id)};s=Pf(r.canvas,n,t,{level:tb(n),onLevel(A){r.levelShown(A);try{localStorage.setItem(Of(n),A)}catch{}},onHover:r.showTooltip,onView:r.viewMoved,onPick:A=>x(A),onAmbiguous:(A,P,G)=>r.choose(A,P,H=>G==="hold"?p(H):x(H),{onHover:H=>{H?.kind==="light"&&s.highlight(H.id,1.2)}}),onHold:A=>p(A)})}catch(p){zr("3D view failed to start",p);return}r.attach(s),CS(),hp(n,(p,x)=>s.setPresence(p,x));let o=new Map;O1(n,{sources(p){r.setTimerSources(p);const x=new Map;for(const[A,P]of p)x.set(P.entity,[...x.get(P.entity)||[],A]);o=new Map;for(const A of x.values()){const P=A.filter(G=>!n.lights.find(H=>H.id===G)?.plate);for(const G of P.length?P:A)o.set(G,!0)}},tick(p){r.setTimers(p),s.setTimers(new Map([...p].filter(([x])=>o.has(x))))}});const a=new URLSearchParams(location.search).get("sun");if(a){const[p,x]=a.split(",").map(Number);s.setSun({azimuth:p,elevation:x})}else up(p=>s.setSun(p));const c=lp(n).map((p,x)=>({...p,color:da[x%da.length]}));c.length&&(s.setGroups(c),r.setGroups(c,{toggle:(p,x)=>cp(p.id,x).catch(A=>r.toast(`${p.name}: ${A.message||A}`)),show:(p,x)=>s.showGroup(p.id,x)}));const u=document.documentElement,[l,d,h,f]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let _=window.__HOUSE_BOOT__?.fold||(f?{x:l,y:d,width:h,height:f}:null),v=null,m=innerWidth>=600;function g(){if(!ni)return;const p=$S(innerWidth,innerHeight,_,Af()),x=innerWidth>=600;if(v&&x&&!m&&s.intro(),m=x,XS(v,p))return;const A=v&&v.kind!==p.kind;v=p,u.classList.toggle("split",p.kind==="split"),u.classList.toggle("table",p.kind==="table");for(const[P,G]of[["--split-start",p.start],["--split-end",p.end]])G==null?u.style.removeProperty(P):u.style.setProperty(P,`${Math.round(G)}px`);A&&(r.relayout(),L())}ri.setFold=p=>{_=p||null,g()},window.addEventListener("house3d:layout",g),window.addEventListener("resize",g),g();const b=n.levels.length>1?44:0;function L(){ni?s.setInsets(50+JS(),(v?.kind==="stack"?36:0)+b):s.setInsets(wd[0],wd[1]+b)}L(),new ResizeObserver(()=>ni?L():s.resize()).observe(r.canvas);const w=()=>{s.setRunning(!0),s.intro()},T=()=>{s.setRunning(!1)};if(ri.shown=w,ri.hidden=()=>{T(),r.closeSheet(),r.room!=="all"&&r.selectRoom("all")},ri.setNotch=p=>r.setNotch(p),ni){let p=null;window.addEventListener("pointerdown",x=>{const A=v?.kind==="split"?v.end:0;p=x.clientX>=A&&x.clientX-A<28?{x:x.clientX,y:x.clientY}:null},!0),window.addEventListener("pointerup",x=>{const A=p&&x.clientX-p.x>56&&Math.abs(x.clientY-p.y)<80;p=null,A&&r.closeSheet()},!0),window.addEventListener("pointercancel",()=>{p=null},!0)}ri.applyRemote=p=>t.applyRemote(p),t.onSettled=ip,sp(p=>t.applyRemote(p)),ri.adopt=p=>t.adopt(p),ri.share=()=>t.share(),ri.widget=p=>{t.source="Widget";try{for(const x of[].concat(p))qS(t,n,x)}finally{t.source=null}},ri.openDevice=p=>{t.acCfg.has(p)?r.openSheet({kind:"ac",id:p}):t.lightCfg.has(p)?r.openSheet({kind:"light",id:p}):n.rooms.some(x=>x.id===p)&&(r.closeSheet(),r.selectRoom(p))};const C=HS({store:t,config:n,raw:e,render:p=>nb(n,t,p),onAction:({client:p,summary:x})=>{x&&r.toast(x,p||"AI")}});ri.agent=async p=>{t.source=p.client||"AI";try{return JSON.stringify(await C.handle(p))}finally{t.source=null}},ri.agentLive=p=>r.setAgentLive(!!p),r.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ri.openAtLogin=p=>{},t.onDeviceError=(p,x)=>{const A=t.lightCfg.get(p)?.name||t.acCfg.get(p)?.name||p;r.toast(`${A}: ${x}`)};const I=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?T():I());for(const p of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(p,I,{passive:!0});const M=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(M)?r.openSheet({kind:"ac",id:M}):t.lightCfg.has(M)&&r.openSheet({kind:"light",id:M}),w(),t.summary(),window.__house={store:t,world:s,panel:r,config:n}}const Of=n=>`house.level:${n.name}`;function tb(n){try{return localStorage.getItem(Of(n))}catch{return null}}async function nb(n,e,t){const i=N("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=N("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let r;try{return r=Pf(i,n,e,{onHover(){},onPick(){}}),r.setInsets(0,0),t&&r.focus({kind:"room",id:t}),r.settle(8),i.toDataURL("image/jpeg",.86)}finally{r?.dispose(),s.remove()}}ZS();const Wo=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Wo==="editor"?(document.documentElement.classList.add("mode-editor"),eo(()=>import("./editor-BmPZEA4b.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(tr)).catch(n=>zr("Editor failed to start",n))):Wo==="scan"?(document.documentElement.classList.add("mode-scan"),eo(()=>import("./scan-BqUYomj8.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(tr)).catch(n=>zr("Scan page failed to start",n))):Wo==="agent"?eo(()=>import("./console-CdsLz3Ki.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(tr)).catch(n=>zr("AI Access failed to start",n)):Wo==="island"?(document.documentElement.classList.add("mode-island"),eo(()=>import("./island-CWQxeh8y.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(tr)).catch(n=>console.error(n))):eb();export{Ap as A,jo as B,Ze as C,ha as F,sb as L,Wn as M,ys as Q,bu as R,rb as S,pp as W,bp as a,ab as b,Rd as c,Cd as d,Nc as e,ni as f,zn as g,N as h,ct as i,Ri as j,Pf as k,yp as l,P1 as m,Fc as n,mp as o,$n as p,ri as q,gp as r,Mp as s,lb as t,cb as u,xM as v,MM as w,Pr as x,Ul as y,ob as z};

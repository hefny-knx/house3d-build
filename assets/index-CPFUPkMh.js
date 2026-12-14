const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-D2UbISo1.js","./editor-BJSQDGUr.css","./scan-BSjUEPzX.js","./scan-DrPONqNR.css","./console-DPydxGvp.js","./console-keppEKOa.css","./island-BGSYJ3bk.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const om="modulepreload",rm=function(n,t){return new URL(n,t).href},oh={},sa=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=r(e.map(d=>{if(d=rm(d,i),d in oh)return;oh[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===d&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":om,h||(g.as="script"),g.crossOrigin="",g.href=d,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,p)=>{g.addEventListener("load",_),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},mu="homeassistant";function Ve(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const nl=(n,t,e)=>Math.min(e,Math.max(t,n)),am=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(nl(i,0,255)).toString(16).padStart(2,"0")).join(""),lm=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Ll=n=>!n||n.state==="unavailable"||n.state==="unknown";function Pp(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const cm=["auto","low","medium","high","turbo"],dm={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Dp(n=[]){const t={};for(const[e,i]of Object.entries(dm)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function um(n){if(Ll(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:nl(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=nl(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=nl(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=am(...t.rgb_color)),e}function hm(n){if(Ll(n))return null;const t=n.attributes||{},e=Pp(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,d])=>d===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=Dp(t.fan_modes),r=Object.entries(o).find(([,d])=>d===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const c={modes:["cool","heat","dry","fan","auto"].filter(d=>e[d]),fans:cm.filter(d=>o[d]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:c}}function fm(n){if(Ll(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const rh="script.light_soft_fade",pm=.6;function mm([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let c=0;return o>0&&(c=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(c*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function gm(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=mm(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function vm(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(u,f={},g=o)=>[g,u,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const u={};Number.isFinite(t.brightness)&&(u.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(u.color_temp_kelvin=Math.round(t.temp));const f=lm(t.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&t.on!==!0)return[];const g=Object.keys(u).length&&s?.[rh]?gm(t,i,f,e):null;return g?[["script","turn_on",{entity_id:rh,variables:{lights:n,to:g,seconds:pm}}]]:[a("turn_on",u)]}if(o!=="climate")return[];const l=i?.attributes||{},c=Pp(l.hvac_modes),d=Dp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const u=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",g=t.mode||(u?f:e?.mode)||f,_=c[g]||Object.values(c)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&d[t.fan]&&h.push(a("set_fan_mode",{fan_mode:d[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof t[u]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[u]?u:"none"}));return h}const Pr=new Map;function _m(n){Pr.clear();const t=e=>e?.service===mu&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&Pr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&Pr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function xm({id:n,patch:t,state:e}){const i=Pr.get(n),s=Ve();if(!i?.entity||!s)return;const o=vm(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:c,...d}=l;await s.callService(r,a,d,{entity_id:c})}}const Ip=new Set,ym=n=>{Ip.add(n)};function Mm(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Ve();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[c,d]of Pr){const h=d.entity?r.states[d.entity]:null,u=d.sensor?r.states[d.sensor]:null,f=e.get(c);if(Ip.delete(c)||i||!f||f.s!==h||f.t!==u)if(e.set(c,{s:h,t:u}),d.kind==="light"){const p=um(h);p&&(a.lights[c]=p,l=!0)}else{const p=h?hm(h):null,m=p?{...p.ac}:{},b=fm(u);b!=null&&(m.roomTemp=b),Object.keys(m).length&&(a.acs[c]=m,l=!0),p&&(a.features[c]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function bm(){const n=Ve();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:mu,id:i,name:a.friendly_name||i,room:t(i),online:!Ll(s)};if(r==="light"){const c=a.supported_color_modes||[],d=[];c.some(h=>h!=="onoff")&&d.push("brightness"),c.includes("color_temp")&&d.push("temp"),c.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&d.push("color"),e.push({...l,kind:"light",capabilities:d,detail:`light · ${c.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const c=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:c,detail:`cover · ${a.device_class||"cover"}${c.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const td="house3d-data";async function Np(){const n=Ve();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:td}))?.house3d_plan||null}catch{return null}}async function ed(n){const t=Ve();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:td}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:td,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function wm(n){const t=Ve();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===mu&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function Sm(n,t){const e=Ve();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function Em(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Ve()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function ah(){const n=Ve()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function Tm(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const u=Ve()?.states||{};return t&&u[t]?t:Object.keys(u).find(f=>f.startsWith("weather."))||null},l=()=>{const u=r&&Ve()?.states?.[r];if(!u){n(null);return}if(u.state==="unavailable"||u.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:ah()}:null);return}const f=u.attributes||{},g={entity:r,condition:u.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:ah()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...g,at:Date.now()}))}catch{}n(g)},c=async()=>{const u=Ve()?.connection;if(!(!u||!r||o))try{o=await u.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},d=()=>{const u=a();if(u!==r){r=u;try{o?.()}catch{}o=null,s=null,c()}const f=r&&Ve()?.states?.[r];f!==i&&(i=f,l())};d();const h=setInterval(d,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const an=n=>Ve()?.states?.[n]||null;function lh(n){const t=Ve();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function oa(n,t,e={}){const i=Ve();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function As(n,t,e={},i=null){const s=Ve();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function Am(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Ve()?.states;if(l)for(const c of i){const d=l[c.distance];let h=d?Number(d.state):NaN;const u=d?.attributes?.unit_of_measurement;u==="cm"?h/=100:u==="mm"?h/=1e3:u==="ft"&&(h*=.3048);const f={present:o(l[c.presence]),moving:o(l[c.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[c.inBed])},g=JSON.stringify(f);s.get(c.id)!==g&&(s.set(c.id,g),t(c.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const nd=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],Cm=["switch","outlet"],Rm=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],pT=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],Lm=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],Pm=["curtain","shutter"],Dm=n=>Rm.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),Im=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},ch=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],Up=["leak","gas","co2"],Nm=[...Up,"valve","siren"],Um={switch:1.2,outlet:.3},ra={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Om={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},Fm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},dh={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function km([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in ra)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??Fm[o.type])+.04,a=Om[o.type]+.04,l=(o.rot||0)*Math.PI/180,c=n-o.pos[0],d=t-o.pos[1],h=c*Math.cos(l)-d*Math.sin(l),u=c*Math.sin(l)+d*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(u)>a/2)continue;const f=typeof ra[o.type]=="function"?ra[o.type](o):ra[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function uh([n,t],e,i=[]){const s=(l,c)=>e.some(d=>l>d.x&&l<d.x+d.w&&c>d.z&&c<d.z+d.d),o=(l,c)=>i.some(d=>(d.type==="open"||d.type==="door")&&l>=Math.min(d.from[0],d.to[0])-.01&&l<=Math.max(d.from[0],d.to[0])+.01&&c>=Math.min(d.from[1],d.to[1])-.01&&c<=Math.max(d.from[1],d.to[1])+.01);let r=null;const a=.05;for(const l of e){const c=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[d,h,u,f,[g,_],p]of c)for(let m=d+.1;m<=h-.1+1e-6;m+=a){const[b,T]=f==="x"?[m,u]:[u,m];if(s(b+g*.06,T+_*.06)||o(b,T))continue;const M=Math.hypot(n-b,t-T);(!r||M<r.d)&&(r={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(T*1e3)/1e3],rot:p})}}return r}const hh=["north","south","east","west"];class id extends Error{}const sd=nd,Hr=["tuya","link","sensor"];function Bm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Fn=n=>!!Bm(n),mT={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Ar=["oak","walnut","tile","stone","marble","carpet","paving","grass"],hl=.3;function gu(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function vu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Np();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new id(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new id(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function gT(){return _u(await vu())}function Mn(n,t){if(!n)throw new id(t)}const aa=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function _u(n){Mn(n&&typeof n=="object","Plan must be a JSON object"),Mn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,S)=>{Mn(typeof x=="string"&&x,`${S} is missing an "id"`),Mn(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=gu(n).map(x=>{Mn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const S=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,k={id:x.id,name:x.name||x.id,wallHeight:S,elevation:o,wallColor:[x.wallColor,n.wallColor].find(O=>typeof O=="string"&&/^#[0-9a-f]{6}$/i.test(O))||null};return o+=S+hl,k}),a=r[0].id,l=(x,S)=>x.level==null?a:(Mn(s.has(x.level),`${S} is on unknown floor "${x.level}"`),x.level),c=[],d=n.rooms.map(x=>{e(x.id,"A room"),Mn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[S,k,O,G]=x.rect;return Mn(O>0&&G>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:S,z:k,w:O,d:G,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(d.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of d){const S=x.partOf?h.get(x.partOf):x;Mn(S,`Room "${x.id}" is part of unknown room "${x.partOf}"`),c.push({id:S.id,part:x.id,name:S.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?S.floor:x.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const u=[...h.values()].map(x=>{const S=c.filter(U=>U.id===x.id),k=Math.min(...S.map(U=>U.x)),O=Math.min(...S.map(U=>U.z)),G=Math.max(...S.map(U=>U.x+U.w)),H=Math.max(...S.map(U=>U.z+U.d));return{id:x.id,name:x.name,x:k,z:O,w:G-k,d:H-O,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(u.map(x=>x.id)),g=new Map(d.map(x=>[x.id,x.partOf||x.id])),_=new Map(u.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,S)=>(Mn(aa(x.from)&&aa(x.to),`Opening #${S+1} needs "from" and "to" points`),Mn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${S+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${S+1}`)})),m=(n.lights||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};return e(S.id,"A light"),Mn(f.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),Mn(nd.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${nd.join(", ")})`),Mn(aa(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:_.get(S.room),...T(S)}}),b=new Set(m.map(x=>x.id));for(const x of m)Mn(!x.poweredBy||b.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),Mn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function T(x){const S=Cm.includes(x.type),k=!!(x.link?.id||x.tuya?.deviceId),O=Pm.includes(x.type),G={plate:S,dumb:!S&&!O&&!k&&(!!x.poweredBy||ch.includes(x.type)),device:ch.includes(x.type),poweredBy:x.poweredBy||null};if(S){G.capabilities=[];const H=uh(x.pos,c.filter(U=>U.id===x.room),p);H&&H.d<.6&&(G.pos=H.pos,G.rot=H.rot),G.y=x.y??Um[x.type]}if(Lm.includes(x.type)){const H=uh(x.pos,c.filter(U=>U.id===x.room),p);H&&H.d<.6&&(G.pos=H.pos,G.rot=H.rot)}if((G.dumb||G.device)&&!O&&(G.capabilities=[]),O&&(G.cover=!0),x.type==="tv"&&(G.color=x.color||"#7fb0ff"),x.type==="washer"&&(G.color=x.color||"#9cc8ff"),x.type==="dryer"&&(G.color=x.color||"#ffb27a"),x.type==="bike"&&(G.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(G.color=x.color||"#4dff9a"),x.type==="leak"&&(G.color="#3fa0ff"),x.type==="gas"&&(G.color="#ff3b2f"),x.type==="valve"&&(G.color=x.medium==="gas"?"#ffd24a":"#4dd2ff"),x.type==="siren"&&(G.color="#ff2020"),Nm.includes(x.type)&&(G.safety=x.type),dh[x.type]&&x.ySnap!==!1){const H=km(x.pos,n.furniture||[],x.level);H&&(G.surface=H,G.y=Math.round((H.top+dh[x.type](x))*1e3)/1e3)}return G}const M=(n.acs||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};e(S.id,"An AC"),Mn(f.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),Mn(aa(S.pos),`AC "${S.id}" needs "pos": [x, z]`),Mn(hh.includes(S.wall),`AC "${S.id}" needs "wall": one of ${hh.join(", ")}`);const k=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",O=n.wallHeight??2.6,G={thermostat:1.5,cassette:O,ducted:O,floor:0,ac:2.2}[k];return{...S,name:S.name||S.id,type:k,y:S.y??G,min:S.min??16,max:S.max??30,level:_.get(S.room)}}),w=(n.scenes||[]).map(x=>(Mn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,allOff:x.allOff===!0,routine:x.routine||null})),R=(n.furniture||[]).map((x,S)=>{const k=l(x,`Furniture #${S+1}`),O=r.find(G=>G.id===k).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:k,height:O+hl}:{...x,level:k}}),z=x=>({minX:Math.min(...x.map(S=>S.x)),minZ:Math.min(...x.map(S=>S.z)),maxX:Math.max(...x.map(S=>S.x+S.w)),maxZ:Math.max(...x.map(S=>S.z+S.d))}),E=z(u);for(const x of r){const S=u.filter(k=>k.level===x.id);x.bounds=S.length?z(S):E}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:u,roomParts:c,openings:p,furniture:R,lights:m,acs:M,scenes:w,bounds:E,network:Hm(n.network)}}const zm=["isp","router","switch","ap","camera","nvr","server","device"];function Hm(n){if(!n||!Array.isArray(n.nodes)||!n.nodes.length)return null;const t=new Set,e=n.nodes.filter(s=>s&&s.id&&!t.has(s.id)&&t.add(s.id)).map(s=>({id:String(s.id),name:s.name||s.id,type:zm.includes(s.type)?s.type:"device",parent:s.parent||"internet",ip:s.ip||"",entity:s.entity||null,model:s.model||""}));for(const s of e)s.parent!=="internet"&&!t.has(s.parent)&&(s.parent="internet");const i=s=>typeof s=="string"&&s.includes(".")?s:null;return{provider:n.provider||"",internet:i(n.internet),download:i(n.download),upload:i(n.upload),nodes:e}}const vT=!1,fh=new URLSearchParams(location.search),Gm=fh.get("platform")||(fh.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),ni=Gm==="ios",Op=()=>!!Ve();function _T(){}function xT(){}const bi=window.house=window.house||{};async function Vm(n,t={}){if(n==="command")return xm(t);if(n==="services.info")return{homeassistant:{connected:Op(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:bm(),errors:{}};if(n==="savePlan")return await ed(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const ph="house-control:state:v1",Fp=["cool","heat","dry","fan","auto"],kp=["auto","low","medium","high","turbo"],$m=["swing","l1","l2","l3","l4","l5","off"],Wl=(n,t,e)=>Math.min(e,Math.max(t,n));function Wm(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Bp=n=>!n.plate&&!n.dumb&&!n.device,Xl=n=>Bp(n)&&!n.critical;function Xm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function qm(n){const t=new Set,e=new Map(n.lights.map(U=>[U.id,U])),i=new Map(n.acs.map(U=>[U.id,U])),s={lights:{},acs:{},scene:null};for(const U of n.lights)s.lights[U.id]=Wm(U);for(const U of n.acs)s.acs[U.id]=Xm(U,n.outdoorTemp);const o={};let r=!1;try{const U=JSON.parse(localStorage.getItem(ph)||"null");for(const B of n.lights)B.type==="valve"&&!(U?.lights||{})[B.id]&&(s.lights[B.id].on=!0);for(const B of n.lights)B.type==="shutter"&&!(U?.lights||{})[B.id]&&Object.assign(s.lights[B.id],{on:!0,brightness:1});if(U&&U.home===n.name){for(const[B,A]of Object.entries(U.lights||{}))s.lights[B]&&Object.assign(s.lights[B],A);for(const[B,A]of Object.entries(U.acs||{}))s.acs[B]&&Object.assign(s.acs[B],A);for(const[B,A]of Object.entries(U.features||{}))s.acs[B]&&(o[B]=A);s.scene=U.scene||null,r=!0}}catch{}for(const U of n.lights)Dm(U)&&Object.assign(s.lights[U.id],Im(U));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(ph,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const c=n.lights.filter(U=>U.dumb&&U.poweredBy);function d(){for(const U of c)s.lights[U.id].on=!!s.lights[U.poweredBy]?.on}function h(U){d();for(const B of t)B(U);U.type!=="tick"&&(l(),G(),U.adopted||(s.lights,s.acs,s.scene,U.source??H.source,void 0))}const u={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,p=U=>typeof U=="string"&&/^#[0-9a-f]{6}$/i.test(U)?[1,3,5].map(B=>parseInt(U.slice(B,B+2),16)):null,m=(U,B,A)=>{if(U===B)return!0;if(typeof U=="number"&&typeof B=="number")return Math.abs(U-B)<(A==="temp"?60:A==="target"?.5:.015);const F=p(U),y=p(B);return!!(F&&y&&F.every((P,L)=>Math.abs(P-y[L])<=8))};function b(U,B){const A=_.get(U)||{want:{},timer:0};Object.assign(A.want,B),clearTimeout(A.timer),A.timer=0,_.set(U,A)}function T(U,B){const A=_.get(B);A&&(clearTimeout(A.timer),A.timer=setTimeout(()=>{_.get(B)===A&&_.delete(B),H.onSettled?.(B)},g[U]))}function M(U,B){const A=_.get(U);if(!A)return B;const F={};for(const[y,P]of Object.entries(B))y in A.want?m(P,A.want[y],y)&&(delete A.want[y],F[y]=P):F[y]=P;return F}function w(U,B,A){if(!Op())return Promise.resolve();const F=U==="light"?s.lights[B]:s.acs[B],y=Vm("command",{id:B,patch:A,state:{...F}});return Promise.race([y,new Promise(P=>setTimeout(P,2e4))])}function R(U,B,A,F){const y=f.get(B);if(y){y.pending={...y.pending,...A},y.before={...F,...y.before};return}const P={pending:null,before:null};f.set(B,P),z(U,B,A,F,P)}function z(U,B,A,F,y){const P=performance.now();w(U,B,A).catch(L=>E(U,B,A,F,y,L)).then(()=>setTimeout(()=>{if(!y.pending){f.delete(B),T(U,B);return}const[L,Y]=[y.pending,y.before];y.pending=y.before=null,z(U,B,L,Y,y)},Math.max(0,u[U]-(performance.now()-P))))}function E(U,B,A,F,y,P){const L=U==="light"?s.lights[B]:s.acs[B];let Y=!1;for(const Q of P.detail?.failed||Object.keys(A))if(Q in A){if(y.pending&&Q in y.pending){y.before[Q]=F[Q];continue}L[Q]===A[Q]&&(L[Q]=F[Q],Y=!0)}Y&&h({type:U,id:B,reverted:!0}),H.onDeviceError?.(B,P.message)}function x(U,B){const A=e.get(U).capabilities,F={};return"on"in B&&(F.on=!!B.on),"brightness"in B&&A.includes("brightness")&&(F.brightness=Wl(B.brightness,.05,1)),"temp"in B&&A.includes("temp")&&(F.temp=Wl(B.temp,2200,6500),F.color=null),"color"in B&&A.includes("color")&&(F.color=B.color),"value"in B&&(F.value=Number.isFinite(B.value)?B.value:null),F}function S(U,B,{remote:A=!1}={}){const F=s.lights[U];if(!F)return!1;const y=x(U,B),P=Object.fromEntries(Object.entries(y).filter(([Y,Q])=>F[Y]!==Q));if(!A&&e.get(U).tuya?.sceneSwitch&&"on"in y&&(P.on=y.on),!Object.keys(P).length)return!1;const L=Object.fromEntries(Object.keys(P).map(Y=>[Y,F[Y]]));return Object.assign(F,y),A||(b(U,P),R("light",U,P,L)),!0}function k(U,B,{remote:A=!1}={}){const F=s.acs[U],y=i.get(U);if(!F)return!1;const P={...B};"target"in P&&(P.target=Wl(Math.round(P.target),y.min,y.max)),!A&&P.on===!0&&!F.on&&(P.idle=!1);const L=Object.fromEntries(Object.entries(P).filter(([Lt,X])=>F[Lt]!==X));if(!Object.keys(L).length)return!1;const Y=Object.fromEntries(Object.keys(L).map(Lt=>[Lt,F[Lt]]));Object.assign(F,P);const{roomTemp:Q,idle:ot,...Mt}=L;return!A&&Object.keys(Mt).length&&(b(U,Mt),R("ac",U,Mt,Y)),!0}function O(U,B="lights"){const A=U[B]||{},F=Object.keys(B==="lights"?s.lights:s.acs),y=P=>B==="lights"?Xl(e.get(P))?A["*"]?.on:void 0:i.get(P)?.critical?void 0:A["*"]?.on;return F.filter(P=>(A[P]?.on??y(P))===!0)}function G(){const U=Object.entries(s.lights).filter(([A])=>Bp(e.get(A))).map(([,A])=>A),B=Object.entries(s.acs).filter(([,A])=>A.on);return{lightsOn:U.filter(A=>A.on).length,lightsTotal:U.length,acOn:B.length,acTarget:B.length?B[0][1].target:null,acMode:B.length?B[0][1].mode:null}}const H={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:G,onDeviceError:null,source:null,acFeatures(U){return o[U]||{modes:Fp,fans:kp,sleep:!0,eco:!0,swing:!0}},on(U){return t.add(U),()=>t.delete(U)},setLight(U,B){const A=e.get(U);if(A?.dumb&&A.poweredBy){"on"in B&&H.setLight(A.poweredBy,{on:B.on});return}if(A?.circuit&&!B.solo){let F=!1;const y={};for(const P of["on","brightness"])P in B&&(y[P]=B[P]);for(const P of e.values())P.circuit!==A.circuit||P.dumb||(F=S(P.id,P.id===U?B:y)||F);F&&(s.scene=null,h({type:"bulk"}));return}S(U,B)&&(s.scene=null,h({type:"light",id:U}))},toggleLight(U){H.setLight(U,{on:!s.lights[U].on})},setAllLights(U){let B=!1;for(const A of Object.keys(s.lights))Xl(e.get(A))&&(B=S(A,{on:U})||B);B&&(s.scene=null,h({type:"bulk"}))},setAC(U,B){k(U,B)&&h({type:"ac",id:U})},sceneActive(U){const B=n.scenes.find(A=>A.id===U);return B?.toggle?O(B).some(A=>s.lights[A]?.on):s.scene===U},applyScene(U){const B=n.scenes.find(y=>y.id===U);if(!B)return;if(B.toggle&&H.sceneActive(U)){for(const y of O(B))S(y,{on:!1});for(const y of O(B,"acs"))k(y,{on:!1});s.scene===U&&(s.scene=null),h({type:"bulk"});return}const A=["valve","leak","gas","co2","siren","presence"],F=y=>B.allOff&&!y.critical&&!A.includes(y.type);for(const y of Object.keys(s.lights)){const P=e.get(y);if(F(P)&&!P.dumb&&!(y in B.lights)){S(y,{on:!1});continue}if(F(P)&&P.dumb&&!P.poweredBy){S(y,{on:!1});continue}if(e.get(y).dumb)continue;const L={...Xl(e.get(y))?B.lights["*"]||{}:{},...B.lights[y]||{}};!("color"in L)&&"temp"in L&&(L.color=null),S(y,L)}for(const y of Object.keys(s.acs)){if(B.allOff&&!i.get(y).critical){k(y,{on:!1});continue}const P={...i.get(y).critical?{}:B.acs["*"]||{},...B.acs[y]||{}};Object.keys(P).length&&k(y,P)}s.scene=U,h({type:"bulk",scene:U})},share(){s.lights,s.acs,s.scene},adopt(U){let B=!1;for(const[F,y]of Object.entries(U.lights||{}))B=S(F,y,{remote:!0})||B;for(const[F,y]of Object.entries(U.acs||{}))B=k(F,y,{remote:!0})||B;const A=U.scene??null;A!==s.scene&&(s.scene=A,B=!0),B&&h({type:"bulk",remote:!0,adopted:!0,source:U.source||null})},applyRemote(U){let B=!1;for(const[A,F]of Object.entries(U.lights||{}))B=S(A,M(A,F),{remote:!0})||B;for(const[A,F]of Object.entries(U.acs||{}))B=k(A,M(A,F),{remote:!0})||B;for(const[A,F]of Object.entries(U.features||{}))!s.acs[A]||JSON.stringify(o[A])===JSON.stringify(F)||(o[A]=F,B=!0);B&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let U=!1;for(const[B,A]of Object.entries(s.acs)){const F=i.get(B);if(F.tuya?.sensorId||F.sensor?.id||F.link?.id)continue;const y=Math.min(n.outdoorTemp-2,27),P=A.on&&A.mode!=="fan"?A.target:y,L=A.on?.2:.1,Y=Math.abs(P-A.roomTemp)<=L?P:A.roomTemp+Math.sign(P-A.roomTemp)*L;Y!==A.roomTemp&&(A.roomTemp=Math.round(Y*10)/10,U=!0)}if(U){for(const B of t)B({type:"tick"});l()}},3e3),H}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xu="186",Ym=0,mh=1,Km=2,Dr=1,Zm=2,Cr=3,oo=0,oi=1,Ei=2,es=0,Ir=1,fl=2,gh=3,vh=4,jm=5,Go=100,Jm=101,Qm=102,tg=103,eg=104,ng=200,ig=201,sg=202,og=203,zp=204,Hp=205,rg=206,ag=207,lg=208,cg=209,dg=210,ug=211,hg=212,fg=213,pg=214,od=0,rd=1,ad=2,Gr=3,ld=4,cd=5,dd=6,ud=7,Gp=0,mg=1,gg=2,ns=0,yu=1,Mu=2,bu=3,Pl=4,wu=5,Su=6,Eu=7,Vp=300,ro=301,Zo=302,ql=303,Yl=304,Dl=306,Vr=1e3,vs=1001,hd=1002,kn=1003,vg=1004,la=1005,Pn=1006,Kl=1007,eo=1008,_i=1009,$p=1010,Wp=1011,$r=1012,Tu=1013,is=1014,Ji=1015,qn=1016,Au=1017,Cu=1018,Wr=1020,Xp=35902,qp=35899,Yp=1021,Kp=1022,Oi=1023,bs=1026,no=1027,Zp=1028,Ru=1029,ao=1030,Lu=1031,Pu=1033,il=33776,sl=33777,ol=33778,rl=33779,fd=35840,pd=35841,md=35842,gd=35843,vd=36196,_d=37492,xd=37496,yd=37488,Md=37489,pl=37490,bd=37491,wd=37808,Sd=37809,Ed=37810,Td=37811,Ad=37812,Cd=37813,Rd=37814,Ld=37815,Pd=37816,Dd=37817,Id=37818,Nd=37819,Ud=37820,Od=37821,Fd=36492,kd=36494,Bd=36495,zd=36283,Hd=36284,ml=36285,Gd=36286,_g=3200,Vd=0,xg=1,Us="",xn="srgb",gl="srgb-linear",vl="linear",je="srgb",Zl=7680,yg=519,Mg=512,bg=513,wg=514,Du=515,Sg=516,Eg=517,Iu=518,Tg=519,jp=35044,_l=35048,_h="300 es",Qi=2e3,Xr=2001;function Ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cg(){const n=qr("canvas");return n.style.display="block",n}const xh={};function xl(...n){const t="THREE."+n.shift();console.log(t,...n)}function Jp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xe(...n){n=Jp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $e(...n){n=Jp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xo(...n){const t=n.join(" ");t in xh||(xh[t]=!0,xe(...n))}function Rg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Lg={[od]:rd,[ad]:dd,[ld]:ud,[Gr]:cd,[rd]:od,[dd]:ad,[ud]:ld,[cd]:Gr};class ho{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yh=1234567;const Nr=Math.PI/180,jo=180/Math.PI;function _s(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function Nu(n,t){return(n%t+t)%t}function Pg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Dg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ur(n,t,e){return(1-e)*n+e*t}function Ig(n,t,e,i){return Ur(n,t,1-Math.exp(-e*i))}function Ng(n,t=1){return t-Math.abs(Nu(n,t*2)-t)}function Ug(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Og(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kg(n,t){return n+Math.random()*(t-n)}function Bg(n){return n*(.5-Math.random())}function zg(n){n!==void 0&&(yh=n);let t=yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hg(n){return n*Nr}function Gg(n){return n*jo}function Vg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),d=r((t+i)/2),h=o((t-i)/2),u=r((t-i)/2),f=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*d,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*d,a*c);break;default:xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ws={DEG2RAD:Nr,RAD2DEG:jo,generateUUID:_s,clamp:De,euclideanModulo:Nu,mapLinear:Pg,inverseLerp:Dg,lerp:Ur,damp:Ig,pingpong:Ng,smoothstep:Ug,smootherstep:Og,randInt:Fg,randFloat:kg,randFloatSpread:Bg,seededRandom:zg,degToRad:Hg,radToDeg:Gg,isPowerOfTwo:Vg,ceilPowerOfTwo:$g,floorPowerOfTwo:Wg,setQuaternionFromProperEuler:Xg,normalize:Qe,denormalize:Ui};class le{static{le.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class er{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(h!==_||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const b=Math.acos(p),T=Math.sin(b);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T,l=l*m+u*a,c=c*m+f*a,d=d*m+g*a,h=h*m+_*a}else{l=l*m+u*a,c=c*m+f*a,d=d*m+g*a,h=h*m+_*a;const b=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=b,c*=b,d*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-a*f,t[e+2]=c*g+d*f+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{q.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jl=new q,Mh=new er;class Ae{static{Ae.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],b=s[1],T=s[4],M=s[7],w=s[2],R=s[5],z=s[8];return o[0]=r*_+a*b+l*w,o[3]=r*p+a*T+l*R,o[6]=r*m+a*M+l*z,o[1]=c*_+d*b+h*w,o[4]=c*p+d*T+h*R,o[7]=c*m+d*M+h*z,o[2]=u*_+f*b+g*w,o[5]=u*p+f*T+g*R,o[8]=u*m+f*M+g*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,f=c*o-r*l,g=e*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-d*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(d*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jl=new Ae,bh=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){const n={enabled:!0,workingColorSpace:gl,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===je&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===je&&(s.r=qo(s.r),s.g=qo(s.g),s.b=qo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Xo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Xo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gl]:{primaries:t,whitePoint:i,transfer:vl,toXYZ:bh,fromXYZ:wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:je,toXYZ:bh,fromXYZ:wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const ze=qg();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let _o;class Yg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_o===void 0&&(_o=qr("canvas")),_o.width=t.width,_o.height=t.height;const s=_o.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_o}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=xs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kg=0;class Uu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ql(s[r].image)):o.push(Ql(s[r]))}else o=Ql(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}let Zg=0;const tc=new q;class Bn extends ho{constructor(t=Bn.DEFAULT_IMAGE,e=Bn.DEFAULT_MAPPING,i=vs,s=vs,o=Pn,r=eo,a=Oi,l=_i,c=Bn.DEFAULT_ANISOTROPY,d=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=_s(),this.name="",this.source=new Uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case hd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case hd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Vp;Bn.DEFAULT_ANISOTROPY=1;class sn{static{sn.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,M=(f+1)/2,w=(m+1)/2,R=(d+u)/4,z=(h+_)/4,E=(g+p)/4;return T>M&&T>w?T<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(T),s=R/i,o=z/i):M>w?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=R/s,o=E/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=z/o,s=E/o),this.set(i,s,o,e),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(u-d)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jg extends ho{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Bn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends jg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Qp extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jg extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class en{static{en.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p)}set(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),o=1/xo.setFromMatrixColumn(t,1).length(),r=1/xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u-_*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qg,t,tv)}lookAt(t,e,i){const s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Cs.crossVectors(i,pi),Cs.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Cs.crossVectors(i,pi)),Cs.normalize(),ca.crossVectors(pi,Cs),s[0]=Cs.x,s[4]=ca.x,s[8]=pi.x,s[1]=Cs.y,s[5]=ca.y,s[9]=pi.y,s[2]=Cs.z,s[6]=ca.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],b=i[3],T=i[7],M=i[11],w=i[15],R=s[0],z=s[4],E=s[8],x=s[12],S=s[1],k=s[5],O=s[9],G=s[13],H=s[2],U=s[6],B=s[10],A=s[14],F=s[3],y=s[7],P=s[11],L=s[15];return o[0]=r*R+a*S+l*H+c*F,o[4]=r*z+a*k+l*U+c*y,o[8]=r*E+a*O+l*B+c*P,o[12]=r*x+a*G+l*A+c*L,o[1]=d*R+h*S+u*H+f*F,o[5]=d*z+h*k+u*U+f*y,o[9]=d*E+h*O+u*B+f*P,o[13]=d*x+h*G+u*A+f*L,o[2]=g*R+_*S+p*H+m*F,o[6]=g*z+_*k+p*U+m*y,o[10]=g*E+_*O+p*B+m*P,o[14]=g*x+_*G+p*A+m*L,o[3]=b*R+T*S+M*H+w*F,o[7]=b*z+T*k+M*U+w*y,o[11]=b*E+T*O+M*B+w*P,o[15]=b*x+T*G+M*A+w*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],b=l*f-c*u,T=a*f-c*h,M=a*u-l*h,w=r*f-c*d,R=r*u-l*d,z=r*h-a*d;return e*(_*b-p*T+m*M)-i*(g*b-p*w+m*R)+s*(g*T-_*w+m*z)-o*(g*M-_*R+p*z)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-a*c)-i*(o*d-a*l)+s*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],b=e*a-i*r,T=e*l-s*r,M=e*c-o*r,w=i*l-s*a,R=i*c-o*a,z=s*c-o*l,E=d*_-h*g,x=d*p-u*g,S=d*m-f*g,k=h*p-u*_,O=h*m-f*_,G=u*m-f*p,H=b*G-T*O+M*k+w*S-R*x+z*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/H;return t[0]=(a*G-l*O+c*k)*U,t[1]=(s*O-i*G-o*k)*U,t[2]=(_*z-p*R+m*w)*U,t[3]=(u*R-h*z-f*w)*U,t[4]=(l*S-r*G-c*x)*U,t[5]=(e*G-s*S+o*x)*U,t[6]=(p*M-g*z-m*T)*U,t[7]=(d*z-u*M+f*T)*U,t[8]=(r*O-a*S+c*E)*U,t[9]=(i*S-e*O-o*E)*U,t[10]=(g*R-_*M+m*b)*U,t[11]=(h*M-d*R-f*b)*U,t[12]=(a*x-r*k-l*E)*U,t[13]=(e*k-i*x+s*E)*U,t[14]=(_*T-g*w-p*b)*U,t[15]=(d*w-h*T+u*b)*U,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,f=o*d,g=o*h,_=r*d,p=r*h,m=a*h,b=l*c,T=l*d,M=l*h,w=i.x,R=i.y,z=i.z;return s[0]=(1-(_+m))*w,s[1]=(f+M)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(u+m))*R,s[6]=(p+b)*R,s[7]=0,s[8]=(g+T)*z,s[9]=(p-b)*z,s[10]=(1-(u+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=xo.set(s[0],s[1],s[2]).length();const a=xo.set(s[4],s[5],s[6]).length(),l=xo.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Li.copy(this);const c=1/r,d=1/a,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=d,Li.elements[5]*=d,Li.elements[6]*=d,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,e.setFromRotationMatrix(Li),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Qi,l=!1){const c=this.elements,d=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(l)g=o/(r-o),_=r*o/(r-o);else if(a===Qi)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Xr)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Qi,l=!1){const c=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(l)g=1/(r-o),_=r/(r-o);else if(a===Qi)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===Xr)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xo=new q,Li=new en,Qg=new q(0,0,0),tv=new q(1,1,1),Cs=new q,ca=new q,pi=new q,Sh=new en,Eh=new er;class Os{constructor(t=0,e=0,i=0,s=Os.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-De(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Os.DEFAULT_ORDER="XYZ";let Ou=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ev=0;const Th=new q,yo=new er,as=new en,da=new q,lr=new q,nv=new q,iv=new er,Ah=new q(1,0,0),Ch=new q(0,1,0),Rh=new q(0,0,1),Lh={type:"added"},sv={type:"removed"},Mo={type:"childadded",child:null},ec={type:"childremoved",child:null};class gn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new q,e=new Os,i=new er,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Ae}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.multiply(yo),this}rotateOnWorldAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.premultiply(yo),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(lr,da,this.up):as.lookAt(da,lr,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(as),this.quaternion.premultiply(yo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sv),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,nv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,iv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gn.DEFAULT_UP=new q(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ne extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ov={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},ua={h:0,s:0,l:0};function ic(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ze.workingColorSpace){if(t=Nu(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=ic(r,o,t+1/3),this.g=ic(r,o,t),this.b=ic(r,o,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(o){o!==void 0&&parseFloat(o)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const i=t0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=qo(t.r),this.g=qo(t.g),this.b=qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ze.workingToColorSpace(Gn.copy(this),t),Math.round(De(Gn.r*255,0,255))*65536+Math.round(De(Gn.g*255,0,255))*256+Math.round(De(Gn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,o=Gn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=xn){ze.workingToColorSpace(Gn.copy(this),t);const e=Gn.r,i=Gn.g,s=Gn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(ua);const i=Ur(Rs.h,ua.h,e),s=Ur(Rs.s,ua.s,e),o=Ur(Rs.l,ua.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Yt;Yt.NAMES=t0;class rv extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Os,this.environmentIntensity=1,this.environmentRotation=new Os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Pi=new q,ls=new q,sc=new q,cs=new q,bo=new q,wo=new q,Ph=new q,oc=new q,rc=new q,ac=new q,lc=new sn,cc=new sn,dc=new sn;class Ti{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Pi.subVectors(s,e),ls.subVectors(i,e),sc.subVectors(t,e);const r=Pi.dot(Pi),a=Pi.dot(ls),l=Pi.dot(sc),c=ls.dot(ls),d=ls.dot(sc),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(r*d-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,cs.x),l.addScaledVector(r,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return lc.setScalar(0),cc.setScalar(0),dc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,i),dc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(lc,o.x),r.addScaledVector(cc,o.y),r.addScaledVector(dc,o.z),r}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),ls.subVectors(t,e),Pi.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Pi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Ti.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;bo.subVectors(s,i),wo.subVectors(o,i),oc.subVectors(t,i);const l=bo.dot(oc),c=wo.dot(oc);if(l<=0&&c<=0)return e.copy(i);rc.subVectors(t,s);const d=bo.dot(rc),h=wo.dot(rc);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(bo,r);ac.subVectors(t,o);const f=bo.dot(ac),g=wo.dot(ac);if(g>=0&&f<=g)return e.copy(o);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(wo,a);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Ph.subVectors(o,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(Ph,a);const m=1/(p+_+u);return r=_*m,a=u*m,e.copy(i).addScaledVector(bo,r).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ki{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Di):Di.fromBufferAttribute(o,r),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),fa.subVectors(this.max,cr),So.subVectors(t.a,cr),Eo.subVectors(t.b,cr),To.subVectors(t.c,cr),Ls.subVectors(Eo,So),Ps.subVectors(To,Eo),Gs.subVectors(So,To);let e=[0,-Ls.z,Ls.y,0,-Ps.z,Ps.y,0,-Gs.z,Gs.y,Ls.z,0,-Ls.x,Ps.z,0,-Ps.x,Gs.z,0,-Gs.x,-Ls.y,Ls.x,0,-Ps.y,Ps.x,0,-Gs.y,Gs.x,0];return!uc(e,So,Eo,To,fa)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,So,Eo,To,fa))?!1:(pa.crossVectors(Ls,Ps),e=[pa.x,pa.y,pa.z],uc(e,So,Eo,To,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ds=[new q,new q,new q,new q,new q,new q,new q,new q],Di=new q,ha=new ki,So=new q,Eo=new q,To=new q,Ls=new q,Ps=new q,Gs=new q,cr=new q,fa=new q,pa=new q,Vs=new q;function uc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Vs.fromArray(n,o);const a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),d=i.dot(Vs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const bn=new q,ma=new le;let av=0;class Xn extends ho{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:av++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jp,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),o=Qe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class e0 extends Xn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class n0 extends Xn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Be extends Xn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const lv=new ki,dr=new q,hc=new q;class fo{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lv.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);const e=dr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(hc)),this.expandByPoint(dr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let cv=0;const wi=new en,fc=new gn,Ao=new q,mi=new ki,ur=new ki,Ln=new q;class cn extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?n0:e0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ae().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Be(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];mi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(mi.min,ur.min),mi.expandByPoint(Ln),Ln.addVectors(mi.max,ur.max),mi.expandByPoint(Ln)):(mi.expandByPoint(ur.min),mi.expandByPoint(ur.max))}mi.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Ln.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ln));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ln.fromBufferAttribute(a,c),l&&(Ao.fromBufferAttribute(t,c),Ln.add(Ao)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new q,l[E]=new q;const c=new q,d=new q,h=new q,u=new le,f=new le,g=new le,_=new q,p=new q;function m(E,x,S){c.fromBufferAttribute(i,E),d.fromBufferAttribute(i,x),h.fromBufferAttribute(i,S),u.fromBufferAttribute(o,E),f.fromBufferAttribute(o,x),g.fromBufferAttribute(o,S),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const k=1/(f.x*g.y-g.x*f.y);isFinite(k)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(k),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(k),a[E].add(_),a[x].add(_),a[S].add(_),l[E].add(p),l[x].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,x=b.length;E<x;++E){const S=b[E],k=S.start,O=S.count;for(let G=k,H=k+O;G<H;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const T=new q,M=new q,w=new q,R=new q;function z(E){w.fromBufferAttribute(s,E),R.copy(w);const x=a[E];T.copy(x),T.sub(w.multiplyScalar(w.dot(x))).normalize(),M.crossVectors(R,x);const k=M.dot(l[E])<0?-1:1;r.setXYZW(E,T.x,T.y,T.z,k)}for(let E=0,x=b.length;E<x;++E){const S=b[E],k=S.start,O=S.count;for(let G=k,H=k+O;G<H;G+=3)z(t.getX(G+0)),z(t.getX(G+1)),z(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new q,o=new q,r=new q,a=new q,l=new q,c=new q,d=new q,h=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new Xn(u,d,h)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new cn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class i0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jp,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Kn=new q;class ts{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),o=Qe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){xl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ts(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const pc=new q,dv=new q,uv=new Ae;class Ns{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=pc.subVectors(i,e).cross(dv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(pc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||uv.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hv=0;class ks extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Ir,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zp,this.blendDst=Hp,this.blendEquation=Go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zl,this.stencilZFail=Zl,this.stencilZPass=Zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ns().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jo extends ks{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Co;const hr=new q,Ro=new q,Lo=new q,Po=new le,fr=new le,s0=new en,ga=new q,pr=new q,va=new q,Dh=new le,mc=new le,Ih=new le;class Yr extends gn{constructor(t=new Jo){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new cn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new i0(e,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new ts(i,3,0,!1)),Co.setAttribute("uv",new ts(i,2,3,!1))}this.geometry=Co,this.material=t,this.center=new le(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),s0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Lo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;_a(ga.set(-.5,-.5,0),Lo,r,Ro,s,o),_a(pr.set(.5,-.5,0),Lo,r,Ro,s,o),_a(va.set(.5,.5,0),Lo,r,Ro,s,o),Dh.set(0,0),mc.set(1,0),Ih.set(1,1);let a=t.ray.intersectTriangle(ga,pr,va,!1,hr);if(a===null&&(_a(pr.set(-.5,.5,0),Lo,r,Ro,s,o),mc.set(0,1),a=t.ray.intersectTriangle(ga,va,pr,!1,hr),a===null))return;const l=t.ray.origin.distanceTo(hr);l<t.near||l>t.far||e.push({distance:l,point:hr.clone(),uv:Ti.getInterpolation(hr,ga,pr,va,Dh,mc,Ih,new le),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _a(n,t,e,i,s,o){Po.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(fr.x=o*Po.x-s*Po.y,fr.y=s*Po.x+o*Po.y):fr.copy(Po),n.copy(t),n.x+=fr.x,n.y+=fr.y,n.applyMatrix4(s0)}const us=new q,gc=new q,xa=new q,ya=new q;class Il{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gc.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(gc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(xa),a=ya.dot(this.direction),l=-ya.dot(xa),c=ya.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-a,u=r*a-l,g=o*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gc).addScaledVector(xa,u),f}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);const i=us.dot(this.direction),s=us.dot(us)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,g=e.x-r.x,_=e.y-r.y,p=e.z-r.z,m=i.x-r.x,b=i.y-r.y,T=i.z-r.z,M=Math.abs(l),w=Math.abs(c),R=Math.abs(d);let z,E,x,S,k,O,G,H,U,B,A,F;if(M>=w&&M>=R?(x=l,O=h,U=g,F=m,l>=0?(z=c,E=d,S=u,k=f,G=_,H=p,B=b,A=T):(z=d,E=c,S=f,k=u,G=p,H=_,B=T,A=b)):w>=R?(x=c,O=u,U=_,F=b,c>=0?(z=d,E=l,S=f,k=h,G=p,H=g,B=T,A=m):(z=l,E=d,S=h,k=f,G=g,H=p,B=m,A=T)):(x=d,O=f,U=p,F=T,d>=0?(z=l,E=c,S=h,k=u,G=g,H=_,B=m,A=b):(z=c,E=l,S=u,k=h,G=_,H=g,B=b,A=m)),x===0)return null;const y=z/x,P=E/x,L=1/x,Y=S-y*O,Q=k-P*O,ot=G-y*U,Mt=H-P*U,Lt=B-y*F,X=A-P*F,J=Lt*Mt-X*ot,Rt=Y*X-Q*Lt,qt=ot*Q-Mt*Y;if(s){if(J<0||Rt<0||qt<0)return null}else if((J<0||Rt<0||qt<0)&&(J>0||Rt>0||qt>0))return null;const ht=J+Rt+qt;if(ht===0)return null;const Jt=L*(J*O+Rt*U+qt*F);return(ht>0?Jt<0:Jt>0)?null:this.at(Jt/ht,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xi extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Nh=new en,$s=new Il,Ma=new fo,Uh=new q,ba=new q,wa=new q,Sa=new q,vc=new q,Ea=new q,Oh=new q,Ta=new q;class ue extends gn{constructor(t=new cn,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ea.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(vc.fromBufferAttribute(h,t),r?Ea.addScaledVector(vc,d):Ea.addScaledVector(vc.sub(e),d))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(o),$s.copy(t.ray).recast(t.near),!(Ma.containsPoint($s.origin)===!1&&($s.intersectSphere(Ma,Uh)===null||$s.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(o).invert(),$s.copy(t.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,w=T;M<w;M+=3){const R=a.getX(M),z=a.getX(M+1),E=a.getX(M+2);s=Aa(this,m,t,i,c,d,h,R,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=Aa(this,r,t,i,c,d,h,b,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,w=T;M<w;M+=3){const R=M,z=M+1,E=M+2;s=Aa(this,m,t,i,c,d,h,R,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=p,T=p+1,M=p+2;s=Aa(this,r,t,i,c,d,h,b,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function fv(n,t,e,i,s,o,r,a){let l;if(t.side===oi?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===oo,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:n}}function Aa(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,ba),n.getVertexPosition(l,wa),n.getVertexPosition(c,Sa);const d=fv(n,t,e,i,ba,wa,Sa,Oh);if(d){const h=new q;Ti.getBarycoord(Oh,ba,wa,Sa,h),s&&(d.uv=Ti.getInterpolatedAttribute(s,a,l,c,h,new le)),o&&(d.uv1=Ti.getInterpolatedAttribute(o,a,l,c,h,new le)),r&&(d.normal=Ti.getInterpolatedAttribute(r,a,l,c,h,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new q,materialIndex:0};Ti.getNormal(ba,wa,Sa,u.normal),d.face=u,d.barycoord=h}return d}class pv extends Bn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=kn,d=kn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ws=new fo,mv=new le(.5,.5),Ca=new q;class Fu{constructor(t=new Ns,e=new Ns,i=new Ns,s=new Ns,o=new Ns,r=new Ns){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],d=o[4],h=o[5],u=o[6],f=o[7],g=o[8],_=o[9],p=o[10],m=o[11],b=o[12],T=o[13],M=o[14],w=o[15];if(s[0].setComponents(c-r,f-d,m-g,w-b).normalize(),s[1].setComponents(c+r,f+d,m+g,w+b).normalize(),s[2].setComponents(c+a,f+h,m+_,w+T).normalize(),s[3].setComponents(c-a,f-h,m-_,w-T).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,w-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-M).normalize(),e===Qi)s[5].setComponents(c+l,f+u,m+p,w+M).normalize();else if(e===Xr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);const e=mv.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class o0 extends ks{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yl=new q,Ml=new q,Fh=new en,mr=new Il,Ra=new fo,_c=new q,kh=new q;class gv extends gn{constructor(t=new cn,e=new o0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)yl.fromBufferAttribute(e,s-1),Ml.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=yl.distanceTo(Ml);t.setAttribute("lineDistance",new Be(i,1))}else xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=o,t.ray.intersectsSphere(Ra)===!1)return;Fh.copy(s).invert(),mr.copy(t.ray).applyMatrix4(Fh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=d.getX(_),b=d.getX(_+1),T=La(this,t,mr,l,m,b,_);T&&e.push(T)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(f),m=La(this,t,mr,l,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=La(this,t,mr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=La(this,t,mr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function La(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),Ml.fromBufferAttribute(a,o),e.distanceSqToSegment(yl,Ml,_c,kh)>i)return;_c.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:kh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Bh=new q,zh=new q;class vv extends gv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Bh.fromBufferAttribute(e,s),zh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bh.distanceTo(zh);t.setAttribute("lineDistance",new Be(i,1))}else xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class r0 extends ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hh=new en,$d=new Il,Pa=new fo,Da=new q;class _v extends gn{constructor(t=new cn,e=new r0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=o,t.ray.intersectsSphere(Pa)===!1)return;Hh.copy(s).invert(),$d.copy(t.ray).applyMatrix4(Hh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const p=c.getX(g);Da.fromBufferAttribute(h,p),Gh(Da,p,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,_=f;g<_;g++)Da.fromBufferAttribute(h,g),Gh(Da,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Gh(n,t,e,i,s,o,r){const a=$d.distanceSqToPoint(n);if(a<e){const l=new q;$d.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class a0 extends Bn{constructor(t=[],e=ro,i,s,o,r,a,l,c,d){super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ss extends Bn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kr extends Bn{constructor(t,e,i=is,s,o,r,a=kn,l=kn,c,d=bs,h=1){if(d!==bs&&d!==no)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class xv extends Kr{constructor(t,e=is,i=ro,s,o,r=kn,a=kn,l,c=bs){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,o,r,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class l0 extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends cn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(h,2));function g(_,p,m,b,T,M,w,R,z,E,x){const S=M/z,k=w/E,O=M/2,G=w/2,H=R/2,U=z+1,B=E+1;let A=0,F=0;const y=new q;for(let P=0;P<B;P++){const L=P*k-G;for(let Y=0;Y<U;Y++){const Q=Y*S-O;y[_]=Q*b,y[p]=L*T,y[m]=H,c.push(y.x,y.y,y.z),y[_]=0,y[p]=0,y[m]=R>0?1:-1,d.push(y.x,y.y,y.z),h.push(Y/z),h.push(1-P/E),A+=1}}for(let P=0;P<E;P++)for(let L=0;L<z;L++){const Y=u+L+U*P,Q=u+L+U*(P+1),ot=u+(L+1)+U*(P+1),Mt=u+(L+1)+U*P;l.push(Y,Q,Mt),l.push(Q,ot,Mt),F+=6}a.addGroup(f,F,x),f+=F,u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ku extends cn{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],d=e/2,h=Math.PI/2*t,u=e,f=2*h+u,g=i*2+o,_=s+1,p=new q,m=new q;for(let b=0;b<=g;b++){let T=0,M=0,w=0,R=0;if(b<=i){const x=b/i,S=x*Math.PI/2;M=-d-t*Math.cos(S),w=t*Math.sin(S),R=-t*Math.cos(S),T=x*h}else if(b<=i+o){const x=(b-i)/o;M=-d+x*e,w=t,R=0,T=h+x*u}else{const x=(b-i-o)/i,S=x*Math.PI/2;M=d+t*Math.sin(S),w=t*Math.cos(S),R=t*Math.sin(S),T=h+u+x*h}const z=Math.max(0,Math.min(1,T/f));let E=0;b===0?E=.5/s:b===g&&(E=-.5/s);for(let x=0;x<=s;x++){const S=x/s,k=S*Math.PI*2,O=Math.sin(k),G=Math.cos(k);m.x=-w*G,m.y=M,m.z=w*O,a.push(m.x,m.y,m.z),p.set(-w*G,R,w*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+E,z)}if(b>0){const x=(b-1)*_;for(let S=0;S<s;S++){const k=x+S,O=x+S+1,G=b*_+S,H=b*_+S+1;r.push(k,O,G),r.push(O,H,G)}}}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ku(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Nl extends cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new q,d=new le;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Un extends cn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let g=0;const _=[],p=i/2;let m=0;b(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(f,2));function b(){const M=new q,w=new q;let R=0;const z=(e-t)/i;for(let E=0;E<=o;E++){const x=[],S=E/o,k=S*(e-t)+t;for(let O=0;O<=s;O++){const G=O/s,H=G*l+a,U=Math.sin(H),B=Math.cos(H);w.x=k*U,w.y=-S*i+p,w.z=k*B,h.push(w.x,w.y,w.z),M.set(U,z,B).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-S),x.push(g++)}_.push(x)}for(let E=0;E<s;E++)for(let x=0;x<o;x++){const S=_[x][E],k=_[x+1][E],O=_[x+1][E+1],G=_[x][E+1];(t>0||x!==0)&&(d.push(S,k,G),R+=3),(e>0||x!==o-1)&&(d.push(k,O,G),R+=3)}c.addGroup(m,R,0),m+=R}function T(M){const w=g,R=new le,z=new q;let E=0;const x=M===!0?t:e,S=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*S,0),u.push(0,S,0),f.push(.5,.5),g++;const k=g;for(let O=0;O<=s;O++){const H=O/s*l+a,U=Math.cos(H),B=Math.sin(H);z.x=x*B,z.y=p*S,z.z=x*U,h.push(z.x,z.y,z.z),u.push(0,S,0),R.x=U*.5+.5,R.y=B*.5*S+.5,f.push(R.x,R.y),g++}for(let O=0;O<s;O++){const G=w+O,H=k+O;M===!0?d.push(H,H+1,G):d.push(H+1,H,G),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ul extends cn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),c(i),d(),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(o.slice(),3)),this.setAttribute("uv",new Be(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const T=new q,M=new q,w=new q;for(let R=0;R<e.length;R+=3)f(e[R+0],T),f(e[R+1],M),f(e[R+2],w),l(T,M,w,b)}function l(b,T,M,w){const R=w+1,z=[];for(let E=0;E<=R;E++){z[E]=[];const x=b.clone().lerp(M,E/R),S=T.clone().lerp(M,E/R),k=R-E;for(let O=0;O<=k;O++)O===0&&E===R?z[E][O]=x:z[E][O]=x.clone().lerp(S,O/k)}for(let E=0;E<R;E++)for(let x=0;x<2*(R-E)-1;x++){const S=Math.floor(x/2);x%2===0?(u(z[E][S+1]),u(z[E+1][S]),u(z[E][S])):(u(z[E][S+1]),u(z[E+1][S+1]),u(z[E+1][S]))}}function c(b){const T=new q;for(let M=0;M<o.length;M+=3)T.x=o[M+0],T.y=o[M+1],T.z=o[M+2],T.normalize().multiplyScalar(b),o[M+0]=T.x,o[M+1]=T.y,o[M+2]=T.z}function d(){const b=new q;for(let T=0;T<o.length;T+=3){b.x=o[T+0],b.y=o[T+1],b.z=o[T+2];const M=p(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;r.push(M,1-w)}g(),h()}function h(){for(let b=0;b<r.length;b+=6){const T=r[b+0],M=r[b+2],w=r[b+4],R=Math.max(T,M,w),z=Math.min(T,M,w);R>.9&&z<.1&&(T<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function f(b,T){const M=b*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){const b=new q,T=new q,M=new q,w=new q,R=new le,z=new le,E=new le;for(let x=0,S=0;x<o.length;x+=9,S+=6){b.set(o[x+0],o[x+1],o[x+2]),T.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),R.set(r[S+0],r[S+1]),z.set(r[S+2],r[S+3]),E.set(r[S+4],r[S+5]),w.copy(b).add(T).add(M).divideScalar(3);const k=p(w);_(R,S+0,b,k),_(z,S+2,T,k),_(E,S+4,M,k)}}function _(b,T,M,w){w<0&&b.x===1&&(r[T]=b.x-1),M.x===0&&M.z===0&&(r[T]=w/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.vertices,t.indices,t.radius,t.detail)}}class Bu extends Ul{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bu(t.radius,t.detail)}}class zu extends Ul{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zu(t.radius,t.detail)}}class Bi extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<d;m++){const b=m*u-r;for(let T=0;T<c;T++){const M=T*h-o;g.push(M,-b,0),_.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){const T=b+c*m,M=b+c*(m+1),w=b+1+c*(m+1),R=b+1+c*m;f.push(T,M,R),f.push(M,w,R)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Hu extends cn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let h=t;const u=(e-t)/s,f=new q,g=new le;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=o+p/i*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const b=m+p,T=b,M=b+i+1,w=b+i+2,R=b+1;a.push(T,M,R),a.push(M,w,R)}}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zi extends cn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new q,u=new q,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const b=[],T=m/i,M=r+T*a,w=t*Math.cos(M),R=Math.sqrt(t*t-w*w);let z=0;m===0&&r===0?z=.5/e:m===i&&l===Math.PI&&(z=-.5/e);for(let E=0;E<=e;E++){const x=E/e,S=s+x*o;h.x=-R*Math.cos(S),h.y=w,h.z=R*Math.sin(S),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(x+z,1-T),b.push(c++)}d.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){const T=d[m][b+1],M=d[m][b],w=d[m+1][b],R=d[m+1][b+1];(m!==0||r>0)&&f.push(T,M,R),(m!==i-1||l<Math.PI)&&f.push(M,w,R)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ii extends cn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new q,f=new q,g=new q;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let m=0;m<=s;m++){const b=m/s*o;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,b,M),l.push(b,T,M)}this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class yv extends cn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new q,o=new q;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const h=l[c],u=h.start,f=h.count;for(let g=u,_=u+f;g<_;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),b=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,b),Vh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(r,d),o.fromBufferAttribute(r,h),Vh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Be(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Vh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Qo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if($h(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if($h(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function jn(n){const t={};for(let e=0;e<n.length;e++){const i=Qo(n[e]);for(const s in i)t[s]=i[s]}return t}function $h(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function c0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const lo={clone:Qo,merge:jn};var bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qo(t.uniforms),this.uniformsGroups=Mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new en().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class d0 extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ai extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vd,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sv extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ev extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Wh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Wh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Tv{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Av=new Tv;class Gu{constructor(t){this.manager=t!==void 0?t:Av,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Do=new WeakMap;class Cv extends Gu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=xc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=Do.get(r);h===void 0&&(h=[],Do.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=qr("img");function l(){d(),e&&e(this);const h=Do.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Do.delete(this),o.manager.itemEnd(t)}function c(h){d(),s&&s(h),xc.remove(`image:${t}`);const u=Do.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}Do.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xc.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Rv extends Gu{constructor(t){super(t)}load(t,e,i,s){const o=new Bn,r=new Cv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Ol extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Lv extends Ol{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const yc=new en,Xh=new q,qh=new q;class Vu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fu,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xh),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ia=new q,Na=new er,$i=new q;let u0=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,Na,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Na,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ia,Na,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Na,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Ds=new q,Yh=new le,Kh=new le;class ii extends u0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Kh),e.subVectors(Kh,Yh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Pv extends Vu{constructor(){super(new ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=jo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class h0 extends Ol{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Pv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Dv extends Vu{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0}}class Fl extends Ol{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class kl extends u0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Iv extends Vu{constructor(){super(new kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zh extends Ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Iv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Nv extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Io=-90,No=1;class Uv extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ii(Io,No,t,e);s.layers=this.layers,this.add(s);const o=new ii(Io,No,t,e);o.layers=this.layers,this.add(o);const r=new ii(Io,No,t,e);r.layers=this.layers,this.add(r);const a=new ii(Io,No,t,e);a.layers=this.layers,this.add(a);const l=new ii(Io,No,t,e);l.layers=this.layers,this.add(l);const c=new ii(Io,No,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ov extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Fv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=kv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function kv(){this._document.hidden===!1&&this.reset()}class Wd extends i0{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const jh=new en;class Bv{constructor(t,e,i=0,s=1/0){this.ray=new Il(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ou,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(t,e=!0,i=[]){return Xd(t,this,i,e),i.sort(Jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Xd(t[s],this,i,e);return i.sort(Jh),i}}function Jh(n,t){return n.distance-t.distance}function Xd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Xd(o[r],t,e,!0)}}class f0{static{f0.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const Qh=new q,Ua=new q,Uo=new q,Oo=new q,Mc=new q,zv=new q,Hv=new q;class Gv{constructor(t=new q,e=new q){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Qh.subVectors(t,this.start),Ua.subVectors(this.end,this.start);const i=Ua.dot(Ua);if(i===0)return 0;let o=Ua.dot(Qh)/i;return e&&(o=De(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=zv,i=Hv){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,c=this.end,d=t.end;Uo.subVectors(c,a),Oo.subVectors(d,l),Mc.subVectors(a,l);const h=Uo.dot(Uo),u=Oo.dot(Oo),f=Oo.dot(Mc);if(h<=s&&u<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/u,r=De(r,0,1);else{const g=Uo.dot(Mc);if(u<=s)r=0,o=De(-g/h,0,1);else{const _=Uo.dot(Oo),p=h*u-_*_;p!==0?o=De((_*f-g*u)/p,0,1):o=0,r=(_*o+f)/u,r<0?(r=0,o=De(-g/h,0,1)):r>1&&(r=1,o=De((_-g)/h,0,1))}}return e.copy(a).addScaledVector(Uo,o),i.copy(l).addScaledVector(Oo,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function tf(n,t,e,i){const s=Vv(i);switch(e){case Yp:return n*t;case Zp:return n*t/s.components*s.byteLength;case Ru:return n*t/s.components*s.byteLength;case ao:return n*t*2/s.components*s.byteLength;case Lu:return n*t*2/s.components*s.byteLength;case Kp:return n*t*3/s.components*s.byteLength;case Oi:return n*t*4/s.components*s.byteLength;case Pu:return n*t*4/s.components*s.byteLength;case il:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pd:case gd:return Math.max(n,16)*Math.max(t,8)/4;case fd:case md:return Math.max(n,8)*Math.max(t,8)/2;case vd:case _d:case yd:case Md:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xd:case pl:case bd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ld:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Id:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Od:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fd:case kd:case Bd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zd:case Hd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ml:case Gd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vv(n){switch(n){case _i:case $p:return{byteLength:1,components:1};case $r:case Wp:case qn:return{byteLength:2,components:1};case Au:case Cu:return{byteLength:2,components:4};case is:case Tu:case Ji:return{byteLength:4,components:1};case Xp:case qp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xu}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function p0(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function $v(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jv=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p1=`#define PI 3.141592653589793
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
} // validated`,m1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",b1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,V1=`uniform sampler2D dfgLUT;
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
}`,$1=`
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,_x=`#define TOON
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
}`,xx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Wv,alphahash_pars_fragment:Xv,alphamap_fragment:qv,alphamap_pars_fragment:Yv,alphatest_fragment:Kv,alphatest_pars_fragment:Zv,aomap_fragment:jv,aomap_pars_fragment:Jv,batching_pars_vertex:Qv,batching_vertex:t1,begin_vertex:e1,beginnormal_vertex:n1,bsdfs:i1,iridescence_fragment:s1,bumpmap_pars_fragment:o1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:a1,clipping_planes_pars_vertex:l1,clipping_planes_vertex:c1,color_fragment:d1,color_pars_fragment:u1,color_pars_vertex:h1,color_vertex:f1,common:p1,cube_uv_reflection_fragment:m1,defaultnormal_vertex:g1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:x1,emissivemap_pars_fragment:y1,colorspace_fragment:M1,colorspace_pars_fragment:b1,envmap_fragment:w1,envmap_common_pars_fragment:S1,envmap_pars_fragment:E1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:F1,envmap_vertex:A1,fog_vertex:C1,fog_pars_vertex:R1,fog_fragment:L1,fog_pars_fragment:P1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:I1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:U1,lights_pars_begin:O1,lights_toon_fragment:k1,lights_toon_pars_fragment:B1,lights_phong_fragment:z1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:V1,lights_fragment_begin:$1,lights_fragment_maps:W1,lights_fragment_end:X1,lightprobes_pars_fragment:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:j1,map_fragment:J1,map_pars_fragment:Q1,map_particle_fragment:t_,map_particle_pars_fragment:e_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:o_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:d_,normal_pars_fragment:u_,normal_pars_vertex:h_,normal_vertex:f_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:__,opaque_fragment:x_,packing:y_,premultiplied_alpha_fragment:M_,project_vertex:b_,dithering_fragment:w_,dithering_pars_fragment:S_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:C_,shadowmap_vertex:R_,shadowmask_pars_fragment:L_,skinbase_vertex:P_,skinning_pars_vertex:D_,skinning_vertex:I_,skinnormal_vertex:N_,specularmap_fragment:U_,specularmap_pars_fragment:O_,tonemapping_fragment:F_,tonemapping_pars_fragment:k_,transmission_fragment:B_,transmission_pars_fragment:z_,uv_pars_fragment:H_,uv_pars_vertex:G_,uv_vertex:V_,worldpos_vertex:$_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:K_,cube_frag:Z_,depth_vert:j_,depth_frag:J_,distance_vert:Q_,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:ox,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:dx,meshnormal_vert:ux,meshnormal_frag:hx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:vx,meshtoon_frag:_x,points_vert:xx,points_frag:yx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:wx,sprite_frag:Sx},Xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},si={basic:{uniforms:jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:jn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:jn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:jn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:jn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:jn([Xt.points,Xt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:jn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:jn([Xt.common,Xt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:jn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:jn([Xt.sprite,Xt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:jn([Xt.common,Xt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:jn([Xt.lights,Xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};si.physical={uniforms:jn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const Oa={r:0,b:0,g:0},Ex=new en,m0=new Ae;m0.set(-1,0,0,0,1,0,0,0,1);function Tx(n,t,e,i,s,o){const r=new Yt(0);let a=s===!0?0:1,l,c,d=null,h=0,u=null;function f(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){const M=b.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(b){let T=!1;const M=f(b);M===null?p(r,a):M&&M.isColor&&(p(M,1),T=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,T){const M=f(T);M&&(M.isCubeTexture||M.mapping===Dl)?(c===void 0&&(c=new ue(new ti(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Qo(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m0),c.material.toneMapped=ze.getTransfer(M.colorSpace)!==je,(d!==M||h!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ue(new Bi(2,2),new wn({name:"BackgroundMaterial",uniforms:Qo(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ze.getTransfer(M.colorSpace)!==je,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,T){b.getRGB(Oa,c0(n)),e.buffers.color.setClear(Oa.r,Oa.g,Oa.b,T,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,T=1){r.set(b),a=T,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:g,addToRenderList:_,dispose:m}}function Ax(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(k,O,G,H,U){let B=!1;const A=h(k,H,G,O);o!==A&&(o=A,c(o.object)),B=f(k,H,G,U),B&&g(k,H,G,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,M(k,O,G,H),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function d(k){return n.deleteVertexArray(k)}function h(k,O,G,H){const U=H.wireframe===!0;let B=i[O.id];B===void 0&&(B={},i[O.id]=B);const A=k.isInstancedMesh===!0?k.id:0;let F=B[A];F===void 0&&(F={},B[A]=F);let y=F[G.id];y===void 0&&(y={},F[G.id]=y);let P=y[U];return P===void 0&&(P=u(l()),y[U]=P),P}function u(k){const O=[],G=[],H=[];for(let U=0;U<e;U++)O[U]=0,G[U]=0,H[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:H,object:k,attributes:{},index:null}}function f(k,O,G,H){const U=o.attributes,B=O.attributes;let A=0;const F=G.getAttributes();for(const y in F)if(F[y].location>=0){const L=U[y];let Y=B[y];if(Y===void 0&&(y==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),y==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),L===void 0||L.attribute!==Y||Y&&L.data!==Y.data)return!0;A++}return o.attributesNum!==A||o.index!==H}function g(k,O,G,H){const U={},B=O.attributes;let A=0;const F=G.getAttributes();for(const y in F)if(F[y].location>=0){let L=B[y];L===void 0&&(y==="instanceMatrix"&&k.instanceMatrix&&(L=k.instanceMatrix),y==="instanceColor"&&k.instanceColor&&(L=k.instanceColor));const Y={};Y.attribute=L,L&&L.data&&(Y.data=L.data),U[y]=Y,A++}o.attributes=U,o.attributesNum=A,o.index=H}function _(){const k=o.newAttributes;for(let O=0,G=k.length;O<G;O++)k[O]=0}function p(k){m(k,0)}function m(k,O){const G=o.newAttributes,H=o.enabledAttributes,U=o.attributeDivisors;G[k]=1,H[k]===0&&(n.enableVertexAttribArray(k),H[k]=1),U[k]!==O&&(n.vertexAttribDivisor(k,O),U[k]=O)}function b(){const k=o.newAttributes,O=o.enabledAttributes;for(let G=0,H=O.length;G<H;G++)O[G]!==k[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function T(k,O,G,H,U,B,A){A===!0?n.vertexAttribIPointer(k,O,G,U,B):n.vertexAttribPointer(k,O,G,H,U,B)}function M(k,O,G,H){_();const U=H.attributes,B=G.getAttributes(),A=O.defaultAttributeValues;for(const F in B){const y=B[F];if(y.location>=0){let P=U[F];if(P===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(P=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(P=k.instanceColor)),P!==void 0){const L=P.normalized,Y=P.itemSize,Q=t.get(P);if(Q===void 0)continue;const ot=Q.buffer,Mt=Q.type,Lt=Q.bytesPerElement,X=Mt===n.INT||Mt===n.UNSIGNED_INT||P.gpuType===Tu;if(P.isInterleavedBufferAttribute){const J=P.data,Rt=J.stride,qt=P.offset;if(J.isInstancedInterleavedBuffer){for(let ht=0;ht<y.locationSize;ht++)m(y.location+ht,J.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ht=0;ht<y.locationSize;ht++)p(y.location+ht);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let ht=0;ht<y.locationSize;ht++)T(y.location+ht,Y/y.locationSize,Mt,L,Rt*Lt,(qt+Y/y.locationSize*ht)*Lt,X)}else{if(P.isInstancedBufferAttribute){for(let J=0;J<y.locationSize;J++)m(y.location+J,P.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let J=0;J<y.locationSize;J++)p(y.location+J);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let J=0;J<y.locationSize;J++)T(y.location+J,Y/y.locationSize,Mt,L,Y*Lt,Y/y.locationSize*J*Lt,X)}}else if(A!==void 0){const L=A[F];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(y.location,L);break;case 3:n.vertexAttrib3fv(y.location,L);break;case 4:n.vertexAttrib4fv(y.location,L);break;default:n.vertexAttrib1fv(y.location,L)}}}}b()}function w(){x();for(const k in i){const O=i[k];for(const G in O){const H=O[G];for(const U in H){const B=H[U];for(const A in B)d(B[A].object),delete B[A];delete H[U]}}delete i[k]}}function R(k){if(i[k.id]===void 0)return;const O=i[k.id];for(const G in O){const H=O[G];for(const U in H){const B=H[U];for(const A in B)d(B[A].object),delete B[A];delete H[U]}}delete i[k.id]}function z(k){for(const O in i){const G=i[O];for(const H in G){const U=G[H];if(U[k.id]===void 0)continue;const B=U[k.id];for(const A in B)d(B[A].object),delete B[A];delete U[k.id]}}}function E(k){for(const O in i){const G=i[O],H=k.isInstancedMesh===!0?k.id:0,U=G[H];if(U!==void 0){for(const B in U){const A=U[B];for(const F in A)d(A[F].object),delete A[F];delete U[B]}delete G[H],Object.keys(G).length===0&&delete i[O]}}}function x(){S(),r=!0,o!==s&&(o=s,c(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Cx(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Rx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==Oi&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const E=z===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==_i&&z!==Ji&&!E&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(xe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:R}}function Lx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Ns,a=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||o&&!p)o?d(null):c();else{const b=o?0:i,T=b*4;let M=m.clippingState||null;l.value=M,M=d(g,u,T,f);for(let w=0;w!==T;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=f;T!==_;++T,M+=4)r.copy(h[T]).applyMatrix4(b,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const $o=4,Px=6,Dx=20,Ix=256,gr=new kl,ef=new Yt;let bc=null,wc=0,Sc=0,Ec=!1;const Nx=new q,Xs=new q;class nf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=Nx}=o;bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,wc,Sc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,Fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ro||t.mapping===Zo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:qn,format:Oi,colorSpace:gl,depthBuffer:!1},s=sf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ux(o)),this._blurMaterial=Fx(o,t,e),this._ggxMaterial=Ox(o,t,e)}return s}_compileMaterial(t){const e=new ue(new cn,t);this._renderer.compile(e,gr)}_sceneToCubeUV(t,e,i,s,o){const l=new ii(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ef),h.toneMapping=ns,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ue(new ti,new xi({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,m=!0):(p.color.copy(ef),m=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[T],o.y,o.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[T],o.z)):(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[T]));const w=this._cubeSize;Fo(s,M*w,T>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ro||t.mapping===Zo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Fo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,gr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,f=h*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-$o?i-g+$o:0),m=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Fo(o,p,m,3*_,2*_),s.setRenderTarget(o),s.render(a,gr),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,Fo(t,p,m,3*_,2*_),s.setRenderTarget(t),s.render(a,gr)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=o,c.mipInt.value=this._lodMax-i;const d=this._sizeLods[s],h=3*d*(s>this._lodMax-$o?s-this._lodMax+$o:0),u=4*(this._cubeSize-d);Fo(e,h,u,3*d,2*d),r.setRenderTarget(e),r.render(l,gr)}}function Ux(n){const t=[],e=[];let i=n;const s=n-$o+1+Px;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,g=new Float32Array(f*u*h),_=new Float32Array(f*u*h);for(let m=0;m<h;m++){const b=m%3*2/3-1,T=m>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];g.set(M,f*u*m);for(let w=0;w<u;w++){const R=d[w*2]*2-1,z=d[w*2+1]*2-1;m===0?Xs.set(1,z,R):m===1?Xs.set(-R,1,-z):m===2?Xs.set(-R,z,1):m===3?Xs.set(-1,z,-R):m===4?Xs.set(-R,-1,z):Xs.set(R,z,-1),Xs.toArray(_,(m*u+w)*f)}}const p=new cn;p.setAttribute("position",new Xn(g,f)),p.setAttribute("outputDirection",new Xn(_,f)),e.push(new ue(p,null)),i>$o&&i--}return{lodMeshes:e,sizeLods:t}}function sf(n,t,e){const i=new zn(n,t,e);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ox(n,t,e){return new wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ix,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Fx(n,t,e){return new wn({name:"SphericalGaussianBlur",defines:{SAMPLES:Dx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function of(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function rf(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Bl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class g0 extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new a0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),o=new wn({name:"CubemapFromEquirect",uniforms:Qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:es});o.uniforms.tEquirect.value=e;const r=new ue(s,o),a=e.minFilter;return e.minFilter===eo&&(e.minFilter=Pn),new Uv(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function kx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):o(u)}function o(u){if(u&&u.isTexture){const f=u.mapping;if(f===ql||f===Yl)if(t.has(u)){const g=t.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new g0(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const f=u.mapping,g=f===ql||f===Yl,_=f===ro||f===Zo;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new nf(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const b=u.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new nf(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function a(u,f){return f===ql?u.mapping=ro:f===Yl&&(u.mapping=Zo),u}function l(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Bx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Xo("WebGLRenderer: "+i+" extension not supported."),s}}}function zx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let T=0,M=b.length;T<M;T+=3){const w=b[T+0],R=b[T+1],z=b[T+2];u.push(w,R,R,z,z,w)}}else{const b=g.array;_=g.version;for(let T=0,M=b.length/3-1;T<M;T+=3){const w=T+0,R=T+1,z=T+2;u.push(w,R,R,z,z,w)}}const p=new(g.count>=65535?n0:e0)(u,1);p.version=_;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Hx(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,o,h*r),e.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,o,h*r,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Gx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Vx(n,t,e){const i=new WeakMap,s=new sn;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let x=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*w*4*h),z=new Qp(R,M,w,h);z.type=Ji,z.needsUpdate=!0;const E=T*4;for(let S=0;S<h;S++){const k=p[S],O=m[S],G=b[S],H=M*w*4*S;for(let U=0;U<k.count;U++){const B=U*E;f===!0&&(s.fromBufferAttribute(k,U),R[H+B+0]=s.x,R[H+B+1]=s.y,R[H+B+2]=s.z,R[H+B+3]=0),g===!0&&(s.fromBufferAttribute(O,U),R[H+B+4]=s.x,R[H+B+5]=s.y,R[H+B+6]=s.z,R[H+B+7]=0),_===!0&&(s.fromBufferAttribute(G,U),R[H+B+8]=s.x,R[H+B+9]=s.y,R[H+B+10]=s.z,R[H+B+11]=G.itemSize===4?s.w:1)}}u={count:h,texture:z,size:new le(M,w)},i.set(a,u),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function $x(n,t,e,i,s){let o=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=t.get(c,h);if(o.get(u)!==d&&(t.update(u),o.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==d&&(f.update(),o.set(f,d))}return u}function a(){o=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:a}}const Wx={[yu]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[wu]:"CUSTOM_TONE_MAPPING"};function Xx(n,t,e,i,s,o){const r=new zn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new cn;c.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Be([0,2,0,0,2,0],2));const d=new d0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ue(c,d),u=new kl(-1,1,1,-1,0,1);let f=null,g=null,_=!1,p,m=null,b=[],T=!1;this.setSize=function(M,w){r.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let R=0;R<b.length;R++){const z=b[R];z.setSize&&z.setSize(M,w)}},this.setEffects=function(M){b=M,T=b.length>0&&b[0].isRenderPass===!0;const w=r.width,R=r.height;b.length>0&&a===null&&(a=new zn(w,R,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(w,R,{type:qn,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<b.length;z++){const E=b[z];E.setSize&&E.setSize(w,R)}},this.begin=function(M,w){if(_||M.toneMapping===ns&&b.length===0)return!1;if(m=w,w!==null){const R=w.width,z=w.height;(r.width!==R||r.height!==z)&&this.setSize(R,z)}return T===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=ns,!0},this.hasRenderPass=function(){return T},this.end=function(M,w){M.toneMapping=p,_=!0;let R=r,z=a;for(let E=0;E<b.length;E++){const x=b[E];x.enabled!==!1&&(x.render(M,z,R,w),x.needsSwap!==!1&&(R=z,z=z===a?l:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,d.defines={},ze.getTransfer(f)===je&&(d.defines.SRGB_TRANSFER="");const E=Wx[g];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(m),M.render(h,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const v0=new Bn,qd=new Kr(1,1),_0=new Qp,x0=new Jg,y0=new a0,af=[],lf=[],cf=new Float32Array(16),df=new Float32Array(9),uf=new Float32Array(4);function nr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=af[s];if(o===void 0&&(o=new Float32Array(s),af[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zl(n,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;uf.set(i),n.uniformMatrix2fv(this.addr,!1,uf),Tn(e,i)}}function Jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),Tn(e,i)}}function Qx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;cf.set(i),n.uniformMatrix4fv(this.addr,!1,cf),Tn(e,i)}}function ty(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ey(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function ny(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function iy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function sy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function oy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function ry(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function ay(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function ly(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(qd.compareFunction=e.isReversedDepthBuffer()?Iu:Du,o=qd):o=v0,e.setTexture2D(t||o,s)}function cy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||x0,s)}function dy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||y0,s)}function uy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_0,s)}function hy(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return Kx;case 35666:return Zx;case 35674:return jx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return oy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(n,t){n.uniform1fv(this.addr,t)}function py(n,t){const e=nr(t,this.size,2);n.uniform2fv(this.addr,e)}function my(n,t){const e=nr(t,this.size,3);n.uniform3fv(this.addr,e)}function gy(n,t){const e=nr(t,this.size,4);n.uniform4fv(this.addr,e)}function vy(n,t){const e=nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _y(n,t){const e=nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xy(n,t){const e=nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yy(n,t){n.uniform1iv(this.addr,t)}function My(n,t){n.uniform2iv(this.addr,t)}function by(n,t){n.uniform3iv(this.addr,t)}function wy(n,t){n.uniform4iv(this.addr,t)}function Sy(n,t){n.uniform1uiv(this.addr,t)}function Ey(n,t){n.uniform2uiv(this.addr,t)}function Ty(n,t){n.uniform3uiv(this.addr,t)}function Ay(n,t){n.uniform4uiv(this.addr,t)}function Cy(n,t,e){const i=this.cache,s=t.length,o=zl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=qd:r=v0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Ry(n,t,e){const i=this.cache,s=t.length,o=zl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||x0,o[r])}function Ly(n,t,e){const i=this.cache,s=t.length,o=zl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||y0,o[r])}function Py(n,t,e){const i=this.cache,s=t.length,o=zl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||_0,o[r])}function Dy(n){switch(n){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return vy;case 35675:return _y;case 35676:return xy;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return wy;case 5125:return Sy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Py}}class Iy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hy(e.type)}}class Ny{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}}class Uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Tc=/(\w+)(\])?(\[|\.)?/g;function hf(n,t){n.seq.push(t),n.map[t.id]=t}function Oy(n,t,e){const i=n.name,s=i.length;for(Tc.lastIndex=0;;){const o=Tc.exec(i),r=Tc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){hf(e,c===void 0?new Iy(a,n,t):new Ny(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Uy(a),hf(e,h)),e=h}}}class al{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Oy(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ff(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Fy=37297;let ky=0;function By(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const pf=new Ae;function zy(n){ze._getMatrix(pf,ze.workingColorSpace,n);const t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case vl:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+By(n.getShaderSource(t),a)}else return o}function Hy(n,t){const e=zy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Gy={[yu]:"Linear",[Mu]:"Reinhard",[bu]:"Cineon",[Pl]:"ACESFilmic",[Su]:"AgX",[Eu]:"Neutral",[wu]:"Custom"};function Vy(n,t){const e=Gy[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new q;function $y(){ze.getLuminanceCoefficients(Fa);const n=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Xy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Rr(n){return n!==""}function gf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(Yy,Zy)}const Ky=new Map;function Zy(n,t){let e=Ie[t];if(e===void 0){const i=Ky.get(t);if(i!==void 0)e=Ie[i],xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Yd(e)}const jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(n){return n.replace(jy,Jy)}function Jy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function xf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Qy={[Dr]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function tM(n){return Qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eM={[ro]:"ENVMAP_TYPE_CUBE",[Zo]:"ENVMAP_TYPE_CUBE",[Dl]:"ENVMAP_TYPE_CUBE_UV"};function nM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":eM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const iM={[Zo]:"ENVMAP_MODE_REFRACTION"};function sM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const oM={[Gp]:"ENVMAP_BLENDING_MULTIPLY",[mg]:"ENVMAP_BLENDING_MIX",[gg]:"ENVMAP_BLENDING_ADD"};function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oM[n.combine]||"ENVMAP_BLENDING_NONE"}function aM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=tM(e),c=nM(e),d=sM(e),h=rM(e),u=aM(e),f=Wy(e),g=Xy(o),_=s.createProgram();let p,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?Ie.tonemapping_pars_fragment:"",e.toneMapping!==ns?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),r=Yd(r),r=gf(r,e),r=vf(r,e),a=Yd(a),a=gf(a,e),a=vf(a,e),r=_f(r),a=_f(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=b+p+r,M=b+m+a,w=ff(s,s.VERTEX_SHADER,T),R=ff(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(k){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(R)||"",U=O.trim(),B=G.trim(),A=H.trim();let F=!0,y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,R);else{const P=mf(s,w,"vertex"),L=mf(s,R,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+U+`
`+P+`
`+L)}else U!==""?xe("WebGLProgram: Program Info Log:",U):(B===""||A==="")&&(y=!1);y&&(k.diagnostics={runnable:F,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:A,prefix:m}})}s.deleteShader(w),s.deleteShader(R),E=new al(s,_),x=qy(s,_)}let E;this.getUniforms=function(){return E===void 0&&z(this),E};let x;this.getAttributes=function(){return x===void 0&&z(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Fy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}let cM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new uM(t),e.set(t,i)),i}}class uM{constructor(t){this.id=cM++,this.code=t,this.usedTimes=0}}function hM(n){return n===ao||n===pl||n===ml}function fM(n,t,e,i,s,o){const r=new Ou,a=new dM,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,x,S,k,O,G){const H=k.fog,U=O.geometry,B=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,A=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,F=t.get(E.envMap||B,A),y=F&&F.mapping===Dl?F.image.height:null,P=f[E.type];E.precision!==null&&(u=i.getMaxPrecision(E.precision),u!==E.precision&&xe("WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=L!==void 0?L.length:0;let Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let ot,Mt,Lt,X;if(P){const qe=si[P];ot=qe.vertexShader,Mt=qe.fragmentShader}else{ot=E.vertexShader,Mt=E.fragmentShader;const qe=a.getVertexShaderStage(E),He=a.getFragmentShaderStage(E);a.update(E,qe,He),Lt=qe.id,X=He.id}const J=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),qt=O.isInstancedMesh===!0,ht=O.isBatchedMesh===!0,Jt=!!E.map,he=!!E.matcap,fe=!!F,be=!!E.aoMap,Fe=!!E.lightMap,Ee=!!E.bumpMap&&E.wireframe===!1,Xe=!!E.normalMap,dn=!!E.displacementMap,hn=!!E.emissiveMap,Te=!!E.metalnessMap,Je=!!E.roughnessMap,et=E.anisotropy>0,fn=E.clearcoat>0,Oe=E.dispersion>0,$=E.retroreflectivity>0,C=E.iridescence>0,st=E.sheen>0,rt=E.transmission>0,vt=et&&!!E.anisotropyMap,Tt=fn&&!!E.clearcoatMap,Nt=fn&&!!E.clearcoatNormalMap,_t=fn&&!!E.clearcoatRoughnessMap,yt=C&&!!E.iridescenceMap,Ot=C&&!!E.iridescenceThicknessMap,Vt=st&&!!E.sheenColorMap,Bt=st&&!!E.sheenRoughnessMap,Dt=!!E.specularMap,ae=!!E.specularColorMap,ce=!!E.specularIntensityMap,ge=rt&&!!E.transmissionMap,tt=rt&&!!E.thicknessMap,Ft=!!E.gradientMap,gt=!!E.alphaMap,It=E.alphaTest>0,Ht=!!E.alphaHash,bt=!!E.extensions;let ne=ns;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ne=n.toneMapping);const ie={shaderID:P,shaderType:E.type,shaderName:E.name,vertexShader:ot,fragmentShader:Mt,defines:E.defines,customVertexShaderID:Lt,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:ht,batchingColor:ht&&O._colorsTexture!==null,instancing:qt,instancingColor:qt&&O.instanceColor!==null,instancingMorph:qt&&O.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Jt,matcap:he,envMap:fe,envMapMode:fe&&F.mapping,envMapCubeUVHeight:y,aoMap:be,lightMap:Fe,bumpMap:Ee,normalMap:Xe,displacementMap:dn,emissiveMap:hn,normalMapObjectSpace:Xe&&E.normalMapType===xg,normalMapTangentSpace:Xe&&E.normalMapType===Vd,packedNormalMap:Xe&&E.normalMapType===Vd&&hM(E.normalMap.format),metalnessMap:Te,roughnessMap:Je,anisotropy:et,anisotropyMap:vt,clearcoat:fn,clearcoatMap:Tt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:_t,dispersion:Oe,retroreflection:$,iridescence:C,iridescenceMap:yt,iridescenceThicknessMap:Ot,sheen:st,sheenColorMap:Vt,sheenRoughnessMap:Bt,specularMap:Dt,specularColorMap:ae,specularIntensityMap:ce,transmission:rt,transmissionMap:ge,thicknessMap:tt,gradientMap:Ft,opaque:E.transparent===!1&&E.blending===Ir&&E.alphaToCoverage===!1,alphaMap:gt,alphaTest:It,alphaHash:Ht,combine:E.combine,mapUv:Jt&&g(E.map.channel),aoMapUv:be&&g(E.aoMap.channel),lightMapUv:Fe&&g(E.lightMap.channel),bumpMapUv:Ee&&g(E.bumpMap.channel),normalMapUv:Xe&&g(E.normalMap.channel),displacementMapUv:dn&&g(E.displacementMap.channel),emissiveMapUv:hn&&g(E.emissiveMap.channel),metalnessMapUv:Te&&g(E.metalnessMap.channel),roughnessMapUv:Je&&g(E.roughnessMap.channel),anisotropyMapUv:vt&&g(E.anisotropyMap.channel),clearcoatMapUv:Tt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&g(E.sheenRoughnessMap.channel),specularMapUv:Dt&&g(E.specularMap.channel),specularColorMapUv:ae&&g(E.specularColorMap.channel),specularIntensityMapUv:ce&&g(E.specularIntensityMap.channel),transmissionMapUv:ge&&g(E.transmissionMap.channel),thicknessMapUv:tt&&g(E.thicknessMap.channel),alphaMapUv:gt&&g(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Xe||et),vertexNormals:!!U.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Jt||gt),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||U.attributes.normal===void 0&&Xe===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Q,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Jt&&E.map.isVideoTexture===!0&&ze.getTransfer(E.map.colorSpace)===je,decodeVideoTextureEmissive:hn&&E.emissiveMap.isVideoTexture===!0&&ze.getTransfer(E.emissiveMap.colorSpace)===je,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ei,flipSided:E.side===oi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:bt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&E.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const S in E.defines)x.push(S),x.push(E.defines[S]);return E.isRawShaderMaterial===!1&&(m(x,E),b(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function m(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numSunLights),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numSunLightShadows),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function b(E,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function T(E){const x=f[E.type];let S;if(x){const k=si[x];S=lo.clone(k.uniforms)}else S=E.uniforms;return S}function M(E,x){let S=d.get(x);return S!==void 0?++S.usedTimes:(S=new lM(n,x,E,s),c.push(S),d.set(x,S)),S}function w(E){if(--E.usedTimes===0){const x=c.indexOf(E);c[x]=c[c.length-1],c.pop(),d.delete(E.cacheKey),E.destroy()}}function R(E){a.remove(E)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:z}}function pM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function mM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function yf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=r(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=p,b.group=m),t++,b}function l(u,f,g,_,p,m,b){b.reversedDepth===!0&&(p=-p);const T=a(u,f,g,_,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,f,g,_,p,m){const b=a(u,f,g,_,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function d(u,f){e.length>1&&e.sort(u||mM),i.length>1&&i.sort(f||yf),s.length>1&&s.sort(f||yf)}function h(){for(let u=t,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:h,sort:d}}function gM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Mf,n.set(i,[r])):s>=o.length?(r=new Mf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function vM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Yt};break;case"SpotLight":e={position:new q,direction:new q,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function _M(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xM=0;function yM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function MM(n){const t=new vM,e=_M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,o=new en,r=new en;function a(c){let d=0,h=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,T=0,M=0,w=0,R=0,z=0,E=0,x=0,S=0;c.sort(yM);for(let O=0,G=c.length;O<G;O++){const H=c[O],U=H.color,B=H.intensity,A=H.distance;let F=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ao?F=H.shadow.map.texture:F=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)d+=U.r*B,h+=U.g*B,u+=U.b*B;else if(H.isLightProbe){for(let y=0;y<9;y++)i.probe[y].addScaledVector(H.sh.coefficients[y],B);S++}else if(H.isSunLight){const y=t.get(H);if(y.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const P=H.shadow,L=e.get(H);L.shadowIntensity=P.intensity,L.shadowBias=P.bias,L.shadowNormalBias=P.normalBias,L.shadowRadius=P.radius,L.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[g]=L,i.sunShadowMap[g]=F;const Y=P.getViewportCount();for(let Q=0;Q<Y;Q++)i.sunShadowMatrix[_+Q]=P.getMatrix(Q),i.sunShadowCascade[_+Q]=P._cascadeData[Q];_+=Y,g++}i.sun[f]=y,f++}else if(H.isDirectionalLight){const y=t.get(H);if(y.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const P=H.shadow,L=e.get(H);L.shadowIntensity=P.intensity,L.shadowBias=P.bias,L.shadowNormalBias=P.normalBias,L.shadowRadius=P.radius,L.shadowMapSize=P.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=H.shadow.matrix,w++}i.directional[p]=y,p++}else if(H.isSpotLight){const y=t.get(H);y.position.setFromMatrixPosition(H.matrixWorld),y.color.copy(U).multiplyScalar(B),y.distance=A,y.coneCos=Math.cos(H.angle),y.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),y.decay=H.decay,i.spot[b]=y;const P=H.shadow;if(H.map&&(i.spotLightMap[E]=H.map,E++,P.updateMatrices(H),H.castShadow&&x++),i.spotLightMatrix[b]=P.matrix,H.castShadow){const L=e.get(H);L.shadowIntensity=P.intensity,L.shadowBias=P.bias,L.shadowNormalBias=P.normalBias,L.shadowRadius=P.radius,L.shadowMapSize=P.mapSize,i.spotShadow[b]=L,i.spotShadowMap[b]=F,z++}b++}else if(H.isRectAreaLight){const y=t.get(H);y.color.copy(U).multiplyScalar(B),y.halfWidth.set(H.width*.5,0,0),y.halfHeight.set(0,H.height*.5,0),i.rectArea[T]=y,T++}else if(H.isPointLight){const y=t.get(H);if(y.color.copy(H.color).multiplyScalar(H.intensity),y.distance=H.distance,y.decay=H.decay,H.castShadow){const P=H.shadow,L=e.get(H);L.shadowIntensity=P.intensity,L.shadowBias=P.bias,L.shadowNormalBias=P.normalBias,L.shadowRadius=P.radius,L.shadowMapSize=P.mapSize,L.shadowCameraNear=P.camera.near,L.shadowCameraFar=P.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=H.shadow.matrix,R++}i.point[m]=y,m++}else if(H.isHemisphereLight){const y=t.get(H);y.skyColor.copy(H.color).multiplyScalar(B),y.groundColor.copy(H.groundColor).multiplyScalar(B),i.hemi[M]=y,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const k=i.hash;(k.sunLength!==f||k.directionalLength!==p||k.pointLength!==m||k.spotLength!==b||k.rectAreaLength!==T||k.hemiLength!==M||k.numSunShadows!==g||k.numDirectionalShadows!==w||k.numPointShadows!==R||k.numSpotShadows!==z||k.numSpotMaps!==E||k.numLightProbes!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+E-x,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=S,k.sunLength=f,k.directionalLength=p,k.pointLength=m,k.spotLength=b,k.rectAreaLength=T,k.hemiLength=M,k.numSunShadows=g,k.numDirectionalShadows=w,k.numPointShadows=R,k.numSpotShadows=z,k.numSpotMaps=E,k.numLightProbes=S,i.version=xM++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0,p=0;const m=d.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){const M=c[b];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function bf(n){const t=new MM(n),e=[],i=[],s=[];function o(u){h.camera=u,e.length=0,i.length=0,s.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function d(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function bM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new bf(n),t.set(s,[a])):o>=r.length?(a=new bf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,EM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],TM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],wf=new en,vr=new q,Ac=new q;function AM(n,t,e){let i=new Fu;const s=new le,o=new le,r=new sn,a=new Sv,l=new Ev,c={},d=e.maxTextureSize,h={[oo]:oi,[oi]:oo,[Ei]:Ei},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:wM,fragmentShader:SM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new cn;g.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(R,z,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Zm&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const x=n.getRenderTarget(),S=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=m!==this.type;G&&z.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(U=>U.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,U=R.length;H<U;H++){const B=R[H],A=B.shadow;if(A===void 0){xe("WebGLShadowMap:",B,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);const F=A.getFrameExtents();s.multiply(F),o.copy(A.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/F.x),s.x=o.x*F.x,A.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/F.y),s.y=o.y*F.y,A.mapSize.y=o.y));const y=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=y,A.map===null||G===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Cr){if(B.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new zn(s.x,s.y,{format:ao,type:qn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),A.map.texture.name=B.name+".shadowMap",A.map.depthTexture=new Kr(s.x,s.y,Ji),A.map.depthTexture.name=B.name+".shadowMapDepth",A.map.depthTexture.format=bs,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=kn,A.map.depthTexture.magFilter=kn}else B.isPointLight?(A.map=new g0(s.x),A.map.depthTexture=new xv(s.x,is)):(A.map=new zn(s.x,s.y),A.map.depthTexture=new Kr(s.x,s.y,is)),A.map.depthTexture.name=B.name+".shadowMap",A.map.depthTexture.format=bs,this.type===Dr?(A.map.depthTexture.compareFunction=y?Iu:Du,A.map.depthTexture.minFilter=Pn,A.map.depthTexture.magFilter=Pn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=kn,A.map.depthTexture.magFilter=kn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);const P=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();B.isPointLight!==!0&&A.updateMatrices(B,E);for(let L=0;L<P;L++){const Y=A.getCamera(L);if(B.isPointLight){const Q=A.camera,ot=A.matrix,Mt=B.distance||Q.far;Mt!==Q.far&&(Q.far=Mt,Q.updateProjectionMatrix()),vr.setFromMatrixPosition(B.matrixWorld),Q.position.copy(vr),Ac.copy(Q.position),Ac.add(EM[L]),Q.up.copy(TM[L]),Q.lookAt(Ac),Q.updateMatrixWorld(),ot.makeTranslation(-vr.x,-vr.y,-vr.z),wf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),A._frustum.setFromProjectionMatrix(wf,Q.coordinateSystem,Q.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,L),n.clear();else{L===0&&(n.setRenderTarget(A.map),n.clear());const Q=A.getViewport(L);r.set(o.x*Q.x,o.y*Q.y,o.x*Q.z,o.y*Q.w),O.viewport(r)}i=A.getFrustum(L),M(z,E,Y,B,this.type)}A.isPointLightShadow!==!0&&this.type===Cr&&b(A,E),A.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,S,k)};function b(R,z){const E=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new zn(s.x,s.y,{format:ao,type:qn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(z,null,E,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(z,null,E,f,_,null)}function T(R,z,E,x){let S=null;const k=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)S=k;else if(S=E.isPointLight===!0?l:a,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const O=S.uuid,G=z.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let U=H[G];U===void 0&&(U=S.clone(),H[G]=U,z.addEventListener("dispose",w)),S=U}if(S.visible=z.visible,S.wireframe=z.wireframe,x===Cr?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:h[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=n.properties.get(S);O.light=E}return S}function M(R,z,E,x,S){if(R.visible===!1)return;if(R.layers.test(z.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Cr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const G=t.update(R),H=R.material;if(Array.isArray(H)){const U=G.groups;for(let B=0,A=U.length;B<A;B++){const F=U[B],y=H[F.materialIndex];if(y&&y.visible){const P=T(R,y,x,S);R.onBeforeShadow(n,R,z,E,G,P,F),n.renderBufferDirect(E,null,G,P,R,F),R.onAfterShadow(n,R,z,E,G,P,F)}}}else if(H.visible){const U=T(R,H,x,S);R.onBeforeShadow(n,R,z,E,G,U,null),n.renderBufferDirect(E,null,G,U,R,null),R.onAfterShadow(n,R,z,E,G,U,null)}}const O=R.children;for(let G=0,H=O.length;G<H;G++)M(O[G],z,E,x,S)}function w(R){R.target.removeEventListener("dispose",w);for(const E in c){const x=c[E],S=R.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function CM(n,t){function e(){let tt=!1;const Ft=new sn;let gt=null;const It=new sn(0,0,0,0);return{setMask:function(Ht){gt!==Ht&&!tt&&(n.colorMask(Ht,Ht,Ht,Ht),gt=Ht)},setLocked:function(Ht){tt=Ht},setClear:function(Ht,bt,ne,ie,qe){qe===!0&&(Ht*=ie,bt*=ie,ne*=ie),Ft.set(Ht,bt,ne,ie),It.equals(Ft)===!1&&(n.clearColor(Ht,bt,ne,ie),It.copy(Ft))},reset:function(){tt=!1,gt=null,It.set(-1,0,0,0)}}}function i(){let tt=!1,Ft=!1,gt=null,It=null,Ht=null;return{setReversed:function(bt){if(Ft!==bt){const ne=t.get("EXT_clip_control");bt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Ft=bt;const ie=Ht;Ht=null,this.setClear(ie)}},getReversed:function(){return Ft},setTest:function(bt){bt?J(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(bt){gt!==bt&&!tt&&(n.depthMask(bt),gt=bt)},setFunc:function(bt){if(Ft&&(bt=Lg[bt]),It!==bt){switch(bt){case od:n.depthFunc(n.NEVER);break;case rd:n.depthFunc(n.ALWAYS);break;case ad:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case ld:n.depthFunc(n.EQUAL);break;case cd:n.depthFunc(n.GEQUAL);break;case dd:n.depthFunc(n.GREATER);break;case ud:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=bt}},setLocked:function(bt){tt=bt},setClear:function(bt){Ht!==bt&&(Ht=bt,Ft&&(bt=1-bt),n.clearDepth(bt))},reset:function(){tt=!1,gt=null,It=null,Ht=null,Ft=!1}}}function s(){let tt=!1,Ft=null,gt=null,It=null,Ht=null,bt=null,ne=null,ie=null,qe=null;return{setTest:function(He){tt||(He?J(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(He){Ft!==He&&!tt&&(n.stencilMask(He),Ft=He)},setFunc:function(He,yn,An){(gt!==He||It!==yn||Ht!==An)&&(n.stencilFunc(He,yn,An),gt=He,It=yn,Ht=An)},setOp:function(He,yn,An){(bt!==He||ne!==yn||ie!==An)&&(n.stencilOp(He,yn,An),bt=He,ne=yn,ie=An)},setLocked:function(He){tt=He},setClear:function(He){qe!==He&&(n.clearStencil(He),qe=He)},reset:function(){tt=!1,Ft=null,gt=null,It=null,Ht=null,bt=null,ne=null,ie=null,qe=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,T=null,M=null,w=null,R=null,z=null,E=new Yt(0,0,0),x=0,S=!1,k=null,O=null,G=null,H=null,U=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,F=0;const y=n.getParameter(n.VERSION);y.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(y)[1]),A=F>=1):y.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(y)[1]),A=F>=2);let P=null,L={};const Y=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),ot=new sn().fromArray(Y),Mt=new sn().fromArray(Q);function Lt(tt,Ft,gt,It){const Ht=new Uint8Array(4),bt=n.createTexture();n.bindTexture(tt,bt),n.texParameteri(tt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(tt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<gt;ne++)tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?n.texImage3D(Ft,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(Ft+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return bt}const X={};X[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(n.DEPTH_TEST),r.setFunc(Gr),Ee(!1),Xe(mh),J(n.CULL_FACE),be(es);function J(tt){d[tt]!==!0&&(n.enable(tt),d[tt]=!0)}function Rt(tt){d[tt]!==!1&&(n.disable(tt),d[tt]=!1)}function qt(tt,Ft){return u[tt]!==Ft?(n.bindFramebuffer(tt,Ft),u[tt]=Ft,tt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ft),tt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ft),!0):!1}function ht(tt,Ft){let gt=g,It=!1;if(tt){gt=f.get(Ft),gt===void 0&&(gt=[],f.set(Ft,gt));const Ht=tt.textures;if(gt.length!==Ht.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,ne=Ht.length;bt<ne;bt++)gt[bt]=n.COLOR_ATTACHMENT0+bt;gt.length=Ht.length,It=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,It=!0);It&&n.drawBuffers(gt)}function Jt(tt){return _!==tt?(n.useProgram(tt),_=tt,!0):!1}const he={[Go]:n.FUNC_ADD,[Jm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};he[tg]=n.MIN,he[eg]=n.MAX;const fe={[ng]:n.ZERO,[ig]:n.ONE,[sg]:n.SRC_COLOR,[zp]:n.SRC_ALPHA,[dg]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[rg]:n.DST_ALPHA,[og]:n.ONE_MINUS_SRC_COLOR,[Hp]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[ug]:n.CONSTANT_COLOR,[hg]:n.ONE_MINUS_CONSTANT_COLOR,[fg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function be(tt,Ft,gt,It,Ht,bt,ne,ie,qe,He){if(tt===es){p===!0&&(Rt(n.BLEND),p=!1);return}if(p===!1&&(J(n.BLEND),p=!0),tt!==jm){if(tt!==m||He!==S){if((b!==Go||w!==Go)&&(n.blendEquation(n.FUNC_ADD),b=Go,w=Go),He)switch(tt){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",tt);break}else switch(tt){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",tt);break}T=null,M=null,R=null,z=null,E.set(0,0,0),x=0,m=tt,S=He}return}Ht=Ht||Ft,bt=bt||gt,ne=ne||It,(Ft!==b||Ht!==w)&&(n.blendEquationSeparate(he[Ft],he[Ht]),b=Ft,w=Ht),(gt!==T||It!==M||bt!==R||ne!==z)&&(n.blendFuncSeparate(fe[gt],fe[It],fe[bt],fe[ne]),T=gt,M=It,R=bt,z=ne),(ie.equals(E)===!1||qe!==x)&&(n.blendColor(ie.r,ie.g,ie.b,qe),E.copy(ie),x=qe),m=tt,S=!1}function Fe(tt,Ft){tt.side===Ei?Rt(n.CULL_FACE):J(n.CULL_FACE);let gt=tt.side===oi;Ft&&(gt=!gt),Ee(gt),tt.blending===Ir&&tt.transparent===!1?be(es):be(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),r.setFunc(tt.depthFunc),r.setTest(tt.depthTest),r.setMask(tt.depthWrite),o.setMask(tt.colorWrite);const It=tt.stencilWrite;a.setTest(It),It&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),hn(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(tt){k!==tt&&(tt?n.frontFace(n.CW):n.frontFace(n.CCW),k=tt)}function Xe(tt){tt!==Ym?(J(n.CULL_FACE),tt!==O&&(tt===mh?n.cullFace(n.BACK):tt===Km?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),O=tt}function dn(tt){tt!==G&&(A&&n.lineWidth(tt),G=tt)}function hn(tt,Ft,gt){tt?(J(n.POLYGON_OFFSET_FILL),(H!==Ft||U!==gt)&&(H=Ft,U=gt,r.getReversed()&&(Ft=-Ft),n.polygonOffset(Ft,gt))):Rt(n.POLYGON_OFFSET_FILL)}function Te(tt){tt?J(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function Je(tt){tt===void 0&&(tt=n.TEXTURE0+B-1),P!==tt&&(n.activeTexture(tt),P=tt)}function et(tt,Ft,gt){gt===void 0&&(P===null?gt=n.TEXTURE0+B-1:gt=P);let It=L[gt];It===void 0&&(It={type:void 0,texture:void 0},L[gt]=It),(It.type!==tt||It.texture!==Ft)&&(P!==gt&&(n.activeTexture(gt),P=gt),n.bindTexture(tt,Ft||X[tt]),It.type=tt,It.texture=Ft)}function fn(){const tt=L[P];tt!==void 0&&tt.type!==void 0&&(n.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function C(){try{n.texSubImage2D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function st(){try{n.texSubImage3D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function Tt(){try{n.texStorage2D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function Nt(){try{n.texStorage3D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function _t(){try{n.texImage2D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function yt(){try{n.texImage3D(...arguments)}catch(tt){$e("WebGLState:",tt)}}function Ot(tt){return h[tt]!==void 0?h[tt]:n.getParameter(tt)}function Vt(tt,Ft){h[tt]!==Ft&&(n.pixelStorei(tt,Ft),h[tt]=Ft)}function Bt(tt){ot.equals(tt)===!1&&(n.scissor(tt.x,tt.y,tt.z,tt.w),ot.copy(tt))}function Dt(tt){Mt.equals(tt)===!1&&(n.viewport(tt.x,tt.y,tt.z,tt.w),Mt.copy(tt))}function ae(tt,Ft){let gt=c.get(Ft);gt===void 0&&(gt=new WeakMap,c.set(Ft,gt));let It=gt.get(tt);It===void 0&&(It=n.getUniformBlockIndex(Ft,tt.name),gt.set(tt,It))}function ce(tt,Ft){const It=c.get(Ft).get(tt);l.get(Ft)!==It&&(n.uniformBlockBinding(Ft,It,tt.__bindingPointIndex),l.set(Ft,It))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},P=null,L={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,T=null,M=null,w=null,R=null,z=null,E=new Yt(0,0,0),x=0,S=!1,k=null,O=null,G=null,H=null,U=null,ot.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:Rt,bindFramebuffer:qt,drawBuffers:ht,useProgram:Jt,setBlending:be,setMaterial:Fe,setFlipSided:Ee,setCullFace:Xe,setLineWidth:dn,setPolygonOffset:hn,setScissorTest:Te,activeTexture:Je,bindTexture:et,unbindTexture:fn,compressedTexImage2D:Oe,compressedTexImage3D:$,texImage2D:_t,texImage3D:yt,pixelStorei:Vt,getParameter:Ot,updateUBOMapping:ae,uniformBlockBinding:ce,texStorage2D:Tt,texStorage3D:Nt,texSubImage2D:C,texSubImage3D:st,compressedTexSubImage2D:rt,compressedTexSubImage3D:vt,scissor:Bt,viewport:Dt,reset:ge}}function RM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,d=new WeakMap,h=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _($,C){return g?new OffscreenCanvas($,C):qr("canvas")}function p($,C,st){let rt=1;const vt=Oe($);if((vt.width>st||vt.height>st)&&(rt=st/Math.max(vt.width,vt.height)),rt<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){const Tt=Math.floor(rt*vt.width),Nt=Math.floor(rt*vt.height);u===void 0&&(u=_(Tt,Nt));const _t=C?_(Tt,Nt):u;return _t.width=Tt,_t.height=Nt,_t.getContext("2d").drawImage($,0,0,Tt,Nt),xe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Tt+"x"+Nt+")."),_t}else return"data"in $&&xe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),$;return $}function m($){return $.generateMipmaps}function b($){n.generateMipmap($)}function T($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M($,C,st,rt,vt,Tt=!1){if($!==null){if(n[$]!==void 0)return n[$];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let Nt;rt&&(Nt=t.get("EXT_texture_norm16"),Nt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===n.RED&&(st===n.FLOAT&&(_t=n.R32F),st===n.HALF_FLOAT&&(_t=n.R16F),st===n.UNSIGNED_BYTE&&(_t=n.R8),st===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.R16_EXT),st===n.SHORT&&Nt&&(_t=Nt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.R8UI),st===n.UNSIGNED_SHORT&&(_t=n.R16UI),st===n.UNSIGNED_INT&&(_t=n.R32UI),st===n.BYTE&&(_t=n.R8I),st===n.SHORT&&(_t=n.R16I),st===n.INT&&(_t=n.R32I)),C===n.RG&&(st===n.FLOAT&&(_t=n.RG32F),st===n.HALF_FLOAT&&(_t=n.RG16F),st===n.UNSIGNED_BYTE&&(_t=n.RG8),st===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.RG16_EXT),st===n.SHORT&&Nt&&(_t=Nt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RG8UI),st===n.UNSIGNED_SHORT&&(_t=n.RG16UI),st===n.UNSIGNED_INT&&(_t=n.RG32UI),st===n.BYTE&&(_t=n.RG8I),st===n.SHORT&&(_t=n.RG16I),st===n.INT&&(_t=n.RG32I)),C===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),st===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),st===n.UNSIGNED_INT&&(_t=n.RGB32UI),st===n.BYTE&&(_t=n.RGB8I),st===n.SHORT&&(_t=n.RGB16I),st===n.INT&&(_t=n.RGB32I)),C===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),st===n.UNSIGNED_INT&&(_t=n.RGBA32UI),st===n.BYTE&&(_t=n.RGBA8I),st===n.SHORT&&(_t=n.RGBA16I),st===n.INT&&(_t=n.RGBA32I)),C===n.RGB&&(st===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.RGB16_EXT),st===n.SHORT&&Nt&&(_t=Nt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),C===n.RGBA){const yt=Tt?vl:ze.getTransfer(vt);st===n.FLOAT&&(_t=n.RGBA32F),st===n.HALF_FLOAT&&(_t=n.RGBA16F),st===n.UNSIGNED_BYTE&&(_t=yt===je?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.RGBA16_EXT),st===n.SHORT&&Nt&&(_t=Nt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function w($,C){let st;return $?C===null||C===is||C===Wr?st=n.DEPTH24_STENCIL8:C===Ji?st=n.DEPTH32F_STENCIL8:C===$r&&(st=n.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===is||C===Wr?st=n.DEPTH_COMPONENT24:C===Ji?st=n.DEPTH_COMPONENT32F:C===$r&&(st=n.DEPTH_COMPONENT16),st}function R($,C){return m($)===!0||$.isFramebufferTexture&&$.minFilter!==kn&&$.minFilter!==Pn?Math.log2(Math.max(C.width,C.height))+1:$.mipmaps!==void 0&&$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?C.mipmaps.length:1}function z($){const C=$.target;C.removeEventListener("dispose",z),x(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&h.delete(C)}function E($){const C=$.target;C.removeEventListener("dispose",E),k(C)}function x($){const C=i.get($);if(C.__webglInit===void 0)return;const st=$.source,rt=f.get(st);if(rt){const vt=rt[C.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S($),Object.keys(rt).length===0&&f.delete(st)}i.remove($)}function S($){const C=i.get($);n.deleteTexture(C.__webglTexture);const st=$.source,rt=f.get(st);delete rt[C.__cacheKey],r.memory.textures--}function k($){const C=i.get($);if($.depthTexture&&($.depthTexture.dispose(),i.remove($.depthTexture)),$.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let vt=0;vt<C.__webglFramebuffer[rt].length;vt++)n.deleteFramebuffer(C.__webglFramebuffer[rt][vt]);else n.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)n.deleteFramebuffer(C.__webglFramebuffer[rt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const st=$.textures;for(let rt=0,vt=st.length;rt<vt;rt++){const Tt=i.get(st[rt]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),r.memory.textures--),i.remove(st[rt])}i.remove($)}let O=0;function G(){O=0}function H(){return O}function U($){O=$}function B(){const $=O;return $>=s.maxTextures&&xe("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,$}function A($){const C=[];return C.push($.wrapS),C.push($.wrapT),C.push($.wrapR||0),C.push($.magFilter),C.push($.minFilter),C.push($.anisotropy),C.push($.internalFormat),C.push($.format),C.push($.type),C.push($.generateMipmaps),C.push($.premultiplyAlpha),C.push($.flipY),C.push($.unpackAlignment),C.push($.colorSpace),C.join()}function F($,C){const st=i.get($);if($.isVideoTexture&&et($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&st.__version!==$.version){const rt=$.image;if(rt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(st,$,C);return}}else $.isExternalTexture&&(st.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+C)}function y($,C){const st=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&st.__version!==$.version){Rt(st,$,C);return}else $.isExternalTexture&&(st.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+C)}function P($,C){const st=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&st.__version!==$.version){Rt(st,$,C);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+C)}function L($,C){const st=i.get($);if($.isCubeDepthTexture!==!0&&$.version>0&&st.__version!==$.version){qt(st,$,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+C)}const Y={[Vr]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[hd]:n.MIRRORED_REPEAT},Q={[kn]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[eo]:n.LINEAR_MIPMAP_LINEAR},ot={[Mg]:n.NEVER,[Tg]:n.ALWAYS,[bg]:n.LESS,[Du]:n.LEQUAL,[wg]:n.EQUAL,[Iu]:n.GEQUAL,[Sg]:n.GREATER,[Eg]:n.NOTEQUAL};function Mt($,C){if(C.type===Ji&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Pn||C.magFilter===Kl||C.magFilter===la||C.magFilter===eo||C.minFilter===Pn||C.minFilter===Kl||C.minFilter===la||C.minFilter===eo)&&xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri($,n.TEXTURE_WRAP_S,Y[C.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,Y[C.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,Y[C.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,Q[C.magFilter]),n.texParameteri($,n.TEXTURE_MIN_FILTER,Q[C.minFilter]),C.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,ot[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===kn||C.minFilter!==la&&C.minFilter!==eo||C.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");n.texParameterf($,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Lt($,C){let st=!1;$.__webglInit===void 0&&($.__webglInit=!0,C.addEventListener("dispose",z));const rt=C.source;let vt=f.get(rt);vt===void 0&&(vt={},f.set(rt,vt));const Tt=A(C);if(Tt!==$.__cacheKey){vt[Tt]===void 0&&(vt[Tt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,st=!0),vt[Tt].usedTimes++;const Nt=vt[$.__cacheKey];Nt!==void 0&&(vt[$.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(C)),$.__cacheKey=Tt,$.__webglTexture=vt[Tt].texture}return st}function X($,C,st){return Math.floor(Math.floor($/st)/C)}function J($,C,st,rt){const Tt=$.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,st,rt,C.data);else{Tt.sort((Vt,Bt)=>Vt.start-Bt.start);let Nt=0;for(let Vt=1;Vt<Tt.length;Vt++){const Bt=Tt[Nt],Dt=Tt[Vt],ae=Bt.start+Bt.count,ce=X(Dt.start,C.width,4),ge=X(Bt.start,C.width,4);Dt.start<=ae+1&&ce===ge&&X(Dt.start+Dt.count-1,C.width,4)===ce?Bt.count=Math.max(Bt.count,Dt.start+Dt.count-Bt.start):(++Nt,Tt[Nt]=Dt)}Tt.length=Nt+1;const _t=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Vt=0,Bt=Tt.length;Vt<Bt;Vt++){const Dt=Tt[Vt],ae=Math.floor(Dt.start/4),ce=Math.ceil(Dt.count/4),ge=ae%C.width,tt=Math.floor(ae/C.width),Ft=ce,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),e.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,ge,tt,Ft,gt,st,rt,C.data)}$.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function Rt($,C,st){let rt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=n.TEXTURE_3D);const vt=Lt($,C),Tt=C.source;e.bindTexture(rt,$.__webglTexture,n.TEXTURE0+st);const Nt=i.get(Tt);if(Tt.version!==Nt.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const gt=ze.getPrimaries(ze.workingColorSpace),It=C.colorSpace===Us?null:ze.getPrimaries(C.colorSpace),Ht=C.colorSpace===Us||gt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let yt=p(C.image,!1,s.maxTextureSize);yt=fn(C,yt);const Ot=o.convert(C.format,C.colorSpace),Vt=o.convert(C.type);let Bt=M(C.internalFormat,Ot,Vt,C.normalized,C.colorSpace,C.isVideoTexture);Mt(rt,C);let Dt;const ae=C.mipmaps,ce=C.isVideoTexture!==!0,ge=Nt.__version===void 0||vt===!0,tt=Tt.dataReady,Ft=R(C,yt);if(C.isDepthTexture)Bt=w(C.format===no,C.type),ge&&(ce?e.texStorage2D(n.TEXTURE_2D,1,Bt,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,yt.width,yt.height,0,Ot,Vt,null));else if(C.isDataTexture)if(ae.length>0){ce&&ge&&e.texStorage2D(n.TEXTURE_2D,Ft,Bt,ae[0].width,ae[0].height);for(let gt=0,It=ae.length;gt<It;gt++)Dt=ae[gt],ce?tt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Dt.width,Dt.height,Ot,Vt,Dt.data):e.texImage2D(n.TEXTURE_2D,gt,Bt,Dt.width,Dt.height,0,Ot,Vt,Dt.data);C.generateMipmaps=!1}else ce?(ge&&e.texStorage2D(n.TEXTURE_2D,Ft,Bt,yt.width,yt.height),tt&&J(C,yt,Ot,Vt)):e.texImage2D(n.TEXTURE_2D,0,Bt,yt.width,yt.height,0,Ot,Vt,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ce&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Bt,ae[0].width,ae[0].height,yt.depth);for(let gt=0,It=ae.length;gt<It;gt++)if(Dt=ae[gt],C.format!==Oi)if(Ot!==null)if(ce){if(tt)if(C.layerUpdates.size>0){const Ht=tf(Dt.width,Dt.height,C.format,C.type);for(const bt of C.layerUpdates){const ne=Dt.data.subarray(bt*Ht/Dt.data.BYTES_PER_ELEMENT,(bt+1)*Ht/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,bt,Dt.width,Dt.height,1,Ot,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Dt.width,Dt.height,yt.depth,Ot,Dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,Bt,Dt.width,Dt.height,yt.depth,0,Dt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Dt.width,Dt.height,yt.depth,Ot,Vt,Dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,Bt,Dt.width,Dt.height,yt.depth,0,Ot,Vt,Dt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ce&&ge&&e.texStorage2D(n.TEXTURE_2D,Ft,Bt,ae[0].width,ae[0].height);for(let gt=0,It=ae.length;gt<It;gt++)Dt=ae[gt],C.format!==Oi?Ot!==null?ce?tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,Dt.width,Dt.height,Ot,Dt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,Bt,Dt.width,Dt.height,0,Dt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?tt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Dt.width,Dt.height,Ot,Vt,Dt.data):e.texImage2D(n.TEXTURE_2D,gt,Bt,Dt.width,Dt.height,0,Ot,Vt,Dt.data)}else if(C.isDataArrayTexture)if(ce){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Bt,yt.width,yt.height,yt.depth),tt)if(C.layerUpdates.size>0){const gt=tf(yt.width,yt.height,C.format,C.type);for(const It of C.layerUpdates){const Ht=yt.data.subarray(It*gt/yt.data.BYTES_PER_ELEMENT,(It+1)*gt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,yt.width,yt.height,1,Ot,Vt,Ht)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ot,Vt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,yt.width,yt.height,yt.depth,0,Ot,Vt,yt.data);else if(C.isData3DTexture)ce?(ge&&e.texStorage3D(n.TEXTURE_3D,Ft,Bt,yt.width,yt.height,yt.depth),tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ot,Vt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,yt.width,yt.height,yt.depth,0,Ot,Vt,yt.data);else if(C.isFramebufferTexture){if(ge)if(ce)e.texStorage2D(n.TEXTURE_2D,Ft,Bt,yt.width,yt.height);else{let gt=yt.width,It=yt.height;for(let Ht=0;Ht<Ft;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,Bt,gt,It,0,Ot,Vt,null),gt>>=1,It>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),yt.parentNode!==gt){gt.appendChild(yt),h.add(C),gt.onpaint=It=>{const Ht=It.changedElements;for(const bt of h)Ht.includes(bt.image)&&(bt.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,yt);else{const Ht=n.RGBA,bt=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ht,bt,ne,yt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ce&&ge){const gt=Oe(ae[0]);e.texStorage2D(n.TEXTURE_2D,Ft,Bt,gt.width,gt.height)}for(let gt=0,It=ae.length;gt<It;gt++)Dt=ae[gt],ce?tt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Ot,Vt,Dt):e.texImage2D(n.TEXTURE_2D,gt,Bt,Ot,Vt,Dt);C.generateMipmaps=!1}else if(ce){if(ge){const gt=Oe(yt);e.texStorage2D(n.TEXTURE_2D,Ft,Bt,gt.width,gt.height)}tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,Vt,yt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Ot,Vt,yt);m(C)&&b(rt),Nt.__version=Tt.version,C.onUpdate&&C.onUpdate(C)}$.__version=C.version}function qt($,C,st){if(C.image.length!==6)return;const rt=Lt($,C),vt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+st);const Tt=i.get(vt);if(vt.version!==Tt.__version||rt===!0){e.activeTexture(n.TEXTURE0+st);const Nt=ze.getPrimaries(ze.workingColorSpace),_t=C.colorSpace===Us?null:ze.getPrimaries(C.colorSpace),yt=C.colorSpace===Us||Nt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Ot=C.isCompressedTexture||C.image[0].isCompressedTexture,Vt=C.image[0]&&C.image[0].isDataTexture,Bt=[];for(let bt=0;bt<6;bt++)!Ot&&!Vt?Bt[bt]=p(C.image[bt],!0,s.maxCubemapSize):Bt[bt]=Vt?C.image[bt].image:C.image[bt],Bt[bt]=fn(C,Bt[bt]);const Dt=Bt[0],ae=o.convert(C.format,C.colorSpace),ce=o.convert(C.type),ge=M(C.internalFormat,ae,ce,C.normalized,C.colorSpace),tt=C.isVideoTexture!==!0,Ft=Tt.__version===void 0||rt===!0,gt=vt.dataReady;let It=R(C,Dt);Mt(n.TEXTURE_CUBE_MAP,C);let Ht;if(Ot){tt&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ge,Dt.width,Dt.height);for(let bt=0;bt<6;bt++){Ht=Bt[bt].mipmaps;for(let ne=0;ne<Ht.length;ne++){const ie=Ht[ne];C.format!==Oi?ae!==null?tt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,ie.width,ie.height,ae,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,ge,ie.width,ie.height,0,ie.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,ie.width,ie.height,ae,ce,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,ge,ie.width,ie.height,0,ae,ce,ie.data)}}}else{if(Ht=C.mipmaps,tt&&Ft){Ht.length>0&&It++;const bt=Oe(Bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ge,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Vt){tt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Bt[bt].width,Bt[bt].height,ae,ce,Bt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ge,Bt[bt].width,Bt[bt].height,0,ae,ce,Bt[bt].data);for(let ne=0;ne<Ht.length;ne++){const qe=Ht[ne].image[bt].image;tt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,qe.width,qe.height,ae,ce,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,ge,qe.width,qe.height,0,ae,ce,qe.data)}}else{tt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ae,ce,Bt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ge,ae,ce,Bt[bt]);for(let ne=0;ne<Ht.length;ne++){const ie=Ht[ne];tt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,ae,ce,ie.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,ge,ae,ce,ie.image[bt])}}}m(C)&&b(n.TEXTURE_CUBE_MAP),Tt.__version=vt.version,C.onUpdate&&C.onUpdate(C)}$.__version=C.version}function ht($,C,st,rt,vt,Tt){const Nt=o.convert(st.format,st.colorSpace),_t=o.convert(st.type),yt=M(st.internalFormat,Nt,_t,st.normalized,st.colorSpace),Ot=i.get(C),Vt=i.get(st);if(Vt.__renderTarget=C,!Ot.__hasExternalTextures){const Bt=Math.max(1,C.width>>Tt),Dt=Math.max(1,C.height>>Tt);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,Tt,yt,Bt,Dt,C.depth,0,Nt,_t,null):e.texImage2D(vt,Tt,yt,Bt,Dt,0,Nt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,$),Je(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,vt,Vt.__webglTexture,0,Te(C)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,vt,Vt.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt($,C,st){if(n.bindRenderbuffer(n.RENDERBUFFER,$),C.depthBuffer){const rt=C.depthTexture,vt=rt&&rt.isDepthTexture?rt.type:null,Tt=w(C.stencilBuffer,vt),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Je(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(C),Tt,C.width,C.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(C),Tt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,$)}else{const rt=C.textures;for(let vt=0;vt<rt.length;vt++){const Tt=rt[vt],Nt=o.convert(Tt.format,Tt.colorSpace),_t=o.convert(Tt.type),yt=M(Tt.internalFormat,Nt,_t,Tt.normalized,Tt.colorSpace);Je(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(C),yt,C.width,C.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(C),yt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,yt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he($,C,st){const rt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,$),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=i.get(C.depthTexture);if(vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),rt){if(vt.__webglInit===void 0&&(vt.__webglInit=!0,C.depthTexture.addEventListener("dispose",z)),vt.__webglTexture===void 0){vt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,C.depthTexture);const Ot=o.convert(C.depthTexture.format),Vt=o.convert(C.depthTexture.type);let Bt;C.depthTexture.format===bs?Bt=n.DEPTH_COMPONENT24:C.depthTexture.format===no&&(Bt=n.DEPTH24_STENCIL8);for(let Dt=0;Dt<6;Dt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Bt,C.width,C.height,0,Ot,Vt,null)}}else F(C.depthTexture,0);const Tt=vt.__webglTexture,Nt=Te(C),_t=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,yt=C.depthTexture.format===no?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===bs)Je(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,Tt,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,Tt,0);else if(C.depthTexture.format===no)Je(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,Tt,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe($){const C=i.get($),st=$.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==$.depthTexture){const rt=$.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){const vt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",vt)};rt.addEventListener("dispose",vt),C.__depthDisposeCallback=vt}C.__boundDepthTexture=rt}if($.depthTexture&&!C.__autoAllocateDepthBuffer)if(st)for(let rt=0;rt<6;rt++)he(C.__webglFramebuffer[rt],$,rt);else{const rt=$.texture.mipmaps;rt&&rt.length>0?he(C.__webglFramebuffer[0],$,0):he(C.__webglFramebuffer,$,0)}else if(st){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=n.createRenderbuffer(),Jt(C.__webglDepthbuffer[rt],$,!1);else{const vt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Tt)}}else{const rt=$.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Jt(C.__webglDepthbuffer,$,!1);else{const vt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be($,C,st){const rt=i.get($);C!==void 0&&ht(rt.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&fe($)}function Fe($){const C=$.texture,st=i.get($),rt=i.get(C);$.addEventListener("dispose",E);const vt=$.textures,Tt=$.isWebGLCubeRenderTarget===!0,Nt=vt.length>1;if(Nt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=C.version,r.memory.textures++),Tt){st.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0){st.__webglFramebuffer[_t]=[];for(let yt=0;yt<C.mipmaps.length;yt++)st.__webglFramebuffer[_t][yt]=n.createFramebuffer()}else st.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){st.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)st.__webglFramebuffer[_t]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let _t=0,yt=vt.length;_t<yt;_t++){const Ot=i.get(vt[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),r.memory.textures++)}if($.samples>0&&Je($)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let _t=0;_t<vt.length;_t++){const yt=vt[_t];st.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[_t]);const Ot=o.convert(yt.format,yt.colorSpace),Vt=o.convert(yt.type),Bt=M(yt.internalFormat,Ot,Vt,yt.normalized,yt.colorSpace,$.isXRRenderTarget===!0),Dt=Te($);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Bt,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,st.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(st.__webglDepthRenderbuffer,$,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)ht(st.__webglFramebuffer[_t][yt],$,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else ht(st.__webglFramebuffer[_t],$,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(C)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let _t=0,yt=vt.length;_t<yt;_t++){const Ot=vt[_t],Vt=i.get(Ot);let Bt=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(Bt=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Bt,Vt.__webglTexture),Mt(Bt,Ot),ht(st.__webglFramebuffer,$,Ot,n.COLOR_ATTACHMENT0+_t,Bt,0),m(Ot)&&b(Bt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(_t=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,rt.__webglTexture),Mt(_t,C),C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)ht(st.__webglFramebuffer[yt],$,C,n.COLOR_ATTACHMENT0,_t,yt);else ht(st.__webglFramebuffer,$,C,n.COLOR_ATTACHMENT0,_t,0);m(C)&&b(_t),e.unbindTexture()}$.depthBuffer&&fe($)}function Ee($){const C=$.textures;for(let st=0,rt=C.length;st<rt;st++){const vt=C[st];if(m(vt)){const Tt=T($),Nt=i.get(vt).__webglTexture;e.bindTexture(Tt,Nt),b(Tt),e.unbindTexture()}}}const Xe=[],dn=[];function hn($){if($.samples>0){if(Je($)===!1){const C=$.textures,st=$.width,rt=$.height;let vt=n.COLOR_BUFFER_BIT;const Tt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get($),_t=C.length>1;if(_t)for(let Ot=0;Ot<C.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const yt=$.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ot=0;Ot<C.length;Ot++){if($.resolveDepthBuffer&&($.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);const Vt=i.get(C[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,st,rt,0,0,st,rt,vt,n.NEAREST),l===!0&&(Xe.length=0,dn.length=0,Xe.push(n.COLOR_ATTACHMENT0+Ot),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&(Xe.push(Tt),dn.push(Tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,dn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Ot=0;Ot<C.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);const Vt=i.get(C[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&l){const C=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Te($){return Math.min(s.maxSamples,$.samples)}function Je($){const C=i.get($);return $.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et($){const C=r.render.frame;d.get($)!==C&&(d.set($,C),$.update())}function fn($,C){const st=$.colorSpace,rt=$.format,vt=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||st!==gl&&st!==Us&&(ze.getTransfer(st)===je?(rt!==Oi||vt!==_i)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",st)),C}function Oe($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(c.width=$.naturalWidth||$.width,c.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(c.width=$.displayWidth,c.height=$.displayHeight):(c.width=$.width,c.height=$.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.getTextureUnits=H,this.setTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=y,this.setTexture3D=P,this.setTextureCube=L,this.rebindTextures=be,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function LM(n,t){function e(i,s=Us){let o;const r=ze.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===Au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$p)return n.BYTE;if(i===Wp)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===Tu)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===Ji)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===Yp)return n.ALPHA;if(i===Kp)return n.RGB;if(i===Oi)return n.RGBA;if(i===bs)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===Zp)return n.RED;if(i===Ru)return n.RED_INTEGER;if(i===ao)return n.RG;if(i===Lu)return n.RG_INTEGER;if(i===Pu)return n.RGBA_INTEGER;if(i===il||i===sl||i===ol||i===rl)if(r===je)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===il)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===il)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fd||i===pd||i===md||i===gd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===fd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===md)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vd||i===_d||i===xd||i===yd||i===Md||i===pl||i===bd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===vd||i===_d)return r===je?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===xd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===yd)return o.COMPRESSED_R11_EAC;if(i===Md)return o.COMPRESSED_SIGNED_R11_EAC;if(i===pl)return o.COMPRESSED_RG11_EAC;if(i===bd)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wd||i===Sd||i===Ed||i===Td||i===Ad||i===Cd||i===Rd||i===Ld||i===Pd||i===Dd||i===Id||i===Nd||i===Ud||i===Od)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===wd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Td)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ld)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Id)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ud)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Od)return r===je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fd||i===kd||i===Bd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Fd)return r===je?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===Hd||i===ml||i===Gd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===zd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Hd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`;class IM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new l0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new wn({vertexShader:PM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NM extends ho{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new IM,m={},b=e.getContextAttributes();let T=null,M=null;const w=[],R=[],z=new le;let E=null,x=null;const S=new ii;S.viewport=new sn;const k=new ii;k.viewport=new sn;const O=[S,k],G=new Ov;let H=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=w[X];return J===void 0&&(J=new nc,w[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=w[X];return J===void 0&&(J=new nc,w[X]=J),J.getGripSpace()},this.getHand=function(X){let J=w[X];return J===void 0&&(J=new nc,w[X]=J),J.getHandSpace()};function B(X){const J=R.indexOf(X.inputSource);if(J===-1)return;const Rt=w[J];Rt!==void 0&&(Rt.update(X.inputSource,X.frame,c||r),Rt.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",F);for(let X=0;X<w.length;X++){const J=R[X];J!==null&&(R[X]=null,w[X].disconnect(J))}H=null,U=null,p.reset();for(const X in m)delete m[X];if(t.setRenderTarget(T),f=null,u=null,h=null,s=null,M=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),x!==null){const X=x.camera;X.fov=x.fov,X.zoom=x.zoom,X.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",A),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,qt=null,ht=null;b.depth&&(ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=b.stencil?no:bs,qt=b.stencil?Wr:is);const Jt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(Jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new zn(u.textureWidth,u.textureHeight,{format:Oi,type:_i,depthTexture:new Kr(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new zn(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(X){for(let J=0;J<X.removed.length;J++){const Rt=X.removed[J],qt=R.indexOf(Rt);qt>=0&&(R[qt]=null,w[qt].disconnect(Rt))}for(let J=0;J<X.added.length;J++){const Rt=X.added[J];let qt=R.indexOf(Rt);if(qt===-1){for(let Jt=0;Jt<w.length;Jt++)if(Jt>=R.length){R.push(Rt),qt=Jt;break}else if(R[Jt]===null){R[Jt]=Rt,qt=Jt;break}if(qt===-1)break}const ht=w[qt];ht&&ht.connect(Rt)}}const y=new q,P=new q;function L(X,J,Rt){y.setFromMatrixPosition(J.matrixWorld),P.setFromMatrixPosition(Rt.matrixWorld);const qt=y.distanceTo(P),ht=J.projectionMatrix.elements,Jt=Rt.projectionMatrix.elements,he=ht[14]/(ht[10]-1),fe=ht[14]/(ht[10]+1),be=(ht[9]+1)/ht[5],Fe=(ht[9]-1)/ht[5],Ee=(ht[8]-1)/ht[0],Xe=(Jt[8]+1)/Jt[0],dn=he*Ee,hn=he*Xe,Te=qt/(-Ee+Xe),Je=Te*-Ee;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Je),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ht[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const et=he+Te,fn=fe+Te,Oe=dn-Je,$=hn+(qt-Je),C=be*fe/fn*et,st=Fe*fe/fn*et;X.projectionMatrix.makePerspective(Oe,$,C,st,et,fn),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,Rt=X.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),G.near=k.near=S.near=J,G.far=k.far=S.far=Rt,(H!==G.near||U!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),H=G.near,U=G.far),G.layers.mask=X.layers.mask|6,S.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;const qt=X.parent,ht=G.cameras;Y(G,qt);for(let Jt=0;Jt<ht.length;Jt++)Y(ht[Jt],qt);ht.length===2?L(G,S,k):G.projectionMatrix.copy(S.projectionMatrix),x===null&&X.isPerspectiveCamera&&(x={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,G,qt)};function Q(X,J,Rt){Rt===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(Rt.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=jo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(X){return m[X]};let ot=null;function Mt(X,J){if(d=J.getViewerPose(c||r),g=J,d!==null){const Rt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let qt=!1;Rt.length!==G.cameras.length&&(G.cameras.length=0,qt=!0);for(let fe=0;fe<Rt.length;fe++){const be=Rt[fe];let Fe=null;if(f!==null)Fe=f.getViewport(be);else{const Xe=h.getViewSubImage(u,be);Fe=Xe.viewport,fe===0&&(t.setRenderTargetTextures(M,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(M))}let Ee=O[fe];Ee===void 0&&(Ee=new ii,Ee.layers.enable(fe),Ee.viewport=new sn,O[fe]=Ee),Ee.matrix.fromArray(be.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(be.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),fe===0&&(G.matrix.copy(Ee.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),qt===!0&&G.cameras.push(Ee)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const fe=h.getDepthInformation(Rt[0]);fe&&fe.isValid&&fe.texture&&p.init(fe,s.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<Rt.length;fe++){const be=Rt[fe].camera;if(be){let Fe=m[be];Fe||(Fe=new l0,m[be]=Fe);const Ee=h.getCameraImage(be);Fe.sourceTexture=Ee}}}}for(let Rt=0;Rt<w.length;Rt++){const qt=R[Rt],ht=w[Rt];qt!==null&&ht!==void 0&&ht.update(qt,J,c||r)}ot&&ot(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const Lt=new p0;Lt.setAnimationLoop(Mt),this.setAnimationLoop=function(X){ot=X},this.dispose=function(){}}}const UM=new en,M0=new Ae;M0.set(-1,0,0,0,1,0,0,0,1);function OM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,c0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),_(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===oi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===oi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=t.get(m),T=b.envMap,M=b.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(M0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===oi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){const R=w.program;i.uniformBlockBinding(M,R)}function c(M,w){let R=s[M.id];R===void 0&&(p(M),R=d(M),s[M.id]=R,M.addEventListener("dispose",b));const z=w.program;i.updateUBOMapping(M,z);const E=t.render.frame;o[M.id]!==E&&(u(M),o[M.id]=E)}function d(M){const w=h();M.__bindingPointIndex=w;const R=n.createBuffer(),z=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,R),R}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],R=M.uniforms,z=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,x=R.length;E<x;E++){const S=R[E];if(Array.isArray(S))for(let k=0,O=S.length;k<O;k++)f(S[k],E,k,z);else f(S,E,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,R,z){if(_(M,w,R,z)===!0){const E=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let k=0;k<x.length;k++){const O=x[k],G=m(O);g(O,M.__data,S),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(S+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function g(M,w,R){typeof M=="number"||typeof M=="boolean"?w[0]=M:M.isMatrix3?(w[0]=M.elements[0],w[1]=M.elements[1],w[2]=M.elements[2],w[3]=0,w[4]=M.elements[3],w[5]=M.elements[4],w[6]=M.elements[5],w[7]=0,w[8]=M.elements[6],w[9]=M.elements[7],w[10]=M.elements[8],w[11]=0):ArrayBuffer.isView(M)?w.set(new M.constructor(M.buffer,M.byteOffset,w.length)):M.toArray(w,R)}function _(M,w,R,z){const E=M.value,x=w+"_"+R;if(z[x]===void 0)return typeof E=="number"||typeof E=="boolean"?z[x]=E:ArrayBuffer.isView(E)?z[x]=E.slice():z[x]=E.clone(),!0;{const S=z[x];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return z[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function p(M){const w=M.uniforms;let R=0;const z=16;for(let x=0,S=w.length;x<S;x++){const k=Array.isArray(w[x])?w[x]:[w[x]];for(let O=0,G=k.length;O<G;O++){const H=k[O],U=Array.isArray(H.value)?H.value:[H.value];for(let B=0,A=U.length;B<A;B++){const F=U[B],y=m(F),P=R%z,L=P%y.boundary,Y=P+L;R+=L,Y!==0&&z-Y<y.storage&&(R+=z-Y),H.__data=new Float32Array(y.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=R,R+=y.storage}}}const E=R%z;return E>0&&(R+=z-E),M.__size=R,M.__cache={},this}function m(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",M),w}function b(M){const w=M.target;w.removeEventListener("dispose",b);const R=r.indexOf(w.__bindingPointIndex);r.splice(R,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function T(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:c,dispose:T}}const kM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function BM(){return Wi===null&&(Wi=new pv(kM,16,16,ao,qn),Wi.name="DFG_LUT",Wi.minFilter=Pn,Wi.magFilter=Pn,Wi.wrapS=vs,Wi.wrapT=vs,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class zM{constructor(t={}){const{canvas:e=Cg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_i}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const _=f,p=new Set([Pu,Lu,Ru]),m=new Set([_i,is,$r,Wr,Au,Cu]),b=new Uint32Array(4),T=new Int32Array(4),M=new q;let w=null,R=null;const z=[],E=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let k=!1,O=null,G=null,H=null,U=null;this._outputColorSpace=xn;let B=0,A=0,F=null,y=-1,P=null;const L=new sn,Y=new sn;let Q=null;const ot=new Yt(0);let Mt=0,Lt=e.width,X=e.height,J=1,Rt=null,qt=null;const ht=new sn(0,0,Lt,X),Jt=new sn(0,0,Lt,X);let he=!1;const fe=new Fu;let be=!1,Fe=!1;const Ee=new en,Xe=new q,dn=new sn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Je(){return F===null?J:1}let et=i;function fn(I,Z){return e.getContext(I,Z)}let Oe,$,C,st,rt,vt,Tt,Nt,_t,yt,Ot,Vt,Bt,Dt,ae,ce,ge,tt,Ft,gt,It,Ht,bt;try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xu}`),e.addEventListener("webglcontextlost",qe,!1),e.addEventListener("webglcontextrestored",He,!1),e.addEventListener("webglcontextcreationerror",yn,!1),et===null){const Z="webgl2";if(et=fn(Z,I),et===null)throw fn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(I){throw e.removeEventListener("webglcontextlost",qe,!1),e.removeEventListener("webglcontextrestored",He,!1),e.removeEventListener("webglcontextcreationerror",yn,!1),$e("WebGLRenderer: "+I.message),I}function ne(){Oe=new Bx(et),Oe.init(),It=new LM(et,Oe),$=new Rx(et,Oe,t,It),C=new CM(et,Oe),$.reversedDepthBuffer&&u&&C.buffers.depth.setReversed(!0),G=et.createFramebuffer(),H=et.createFramebuffer(),U=et.createFramebuffer(),st=new Gx(et),rt=new pM,vt=new RM(et,Oe,C,rt,$,It,st),Tt=new kx(S),Nt=new $v(et),Ht=new Ax(et,Nt),_t=new zx(et,Nt,st,Ht),yt=new $x(et,_t,Nt,Ht,st),tt=new Vx(et,$,vt),ae=new Lx(rt),Ot=new fM(S,Tt,Oe,$,Ht,ae),Vt=new OM(S,rt),Bt=new gM,Dt=new bM(Oe),ge=new Tx(S,Tt,C,yt,g,l),ce=new AM(S,yt,$),bt=new FM(et,st,$,C),Ft=new Cx(et,Oe,st),gt=new Hx(et,Oe,st),st.programs=Ot.programs,S.capabilities=$,S.extensions=Oe,S.properties=rt,S.renderLists=Bt,S.shadowMap=ce,S.state=C,S.info=st}_!==_i&&(x=new Xx(_,e.width,e.height,a,s,o));const ie=new NM(S,et);this.xr=ie,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){const I=Oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(Lt,X,!1))},this.getSize=function(I){return I.set(Lt,X)},this.setSize=function(I,Z,ft=!0){if(ie.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=I,X=Z,e.width=Math.floor(I*J),e.height=Math.floor(Z*J),ft===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(Lt*J,X*J).floor()},this.setDrawingBufferSize=function(I,Z,ft){Lt=I,X=Z,J=ft,e.width=Math.floor(I*ft),e.height=Math.floor(Z*ft),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(_===_i){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(ht)},this.setViewport=function(I,Z,ft,ct){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,Z,ft,ct),C.viewport(L.copy(ht).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(Jt)},this.setScissor=function(I,Z,ft,ct){I.isVector4?Jt.set(I.x,I.y,I.z,I.w):Jt.set(I,Z,ft,ct),C.scissor(Y.copy(Jt).multiplyScalar(J).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(I){C.setScissorTest(he=I)},this.setOpaqueSort=function(I){Rt=I},this.setTransparentSort=function(I){qt=I},this.getClearColor=function(I){return I.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,ft=!0){let ct=0;if(I){let dt=!1;if(F!==null){const Ut=F.texture.format;dt=p.has(Ut)}if(dt){const Ut=F.texture.type,Qt=m.has(Ut),Gt=ge.getClearColor(),ee=ge.getClearAlpha(),re=Gt.r,ve=Gt.g,D=Gt.b;Qt?(b[0]=re,b[1]=ve,b[2]=D,b[3]=ee,et.clearBufferuiv(et.COLOR,0,b)):(T[0]=re,T[1]=ve,T[2]=D,T[3]=ee,et.clearBufferiv(et.COLOR,0,T))}else ct|=et.COLOR_BUFFER_BIT}Z&&(ct|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(ct|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&et.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),O=I},this.dispose=function(){e.removeEventListener("webglcontextlost",qe,!1),e.removeEventListener("webglcontextrestored",He,!1),e.removeEventListener("webglcontextcreationerror",yn,!1),ge.dispose(),Bt.dispose(),Dt.dispose(),rt.dispose(),Tt.dispose(),yt.dispose(),Ht.dispose(),bt.dispose(),Ot.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Hi),ie.removeEventListener("sessionend",ri),ai.stop()};function qe(I){I.preventDefault(),xl("WebGLRenderer: Context Lost."),k=!0}function He(){xl("WebGLRenderer: Context Restored."),k=!1;const I=st.autoReset,Z=ce.enabled,ft=ce.autoUpdate,ct=ce.needsUpdate,dt=ce.type;ne(),st.autoReset=I,ce.enabled=Z,ce.autoUpdate=ft,ce.needsUpdate=ct,ce.type=dt}function yn(I){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function An(I){const Z=I.target;Z.removeEventListener("dispose",An),po(Z)}function po(I){Ci(I),rt.remove(I)}function Ci(I){const Z=rt.get(I).programs;Z!==void 0&&(Z.forEach(function(ft){Ot.releaseProgram(ft)}),I.isShaderMaterial&&Ot.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,ft,ct,dt,Ut){Z===null&&(Z=hn);const Qt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Gt=mo(I,Z,ft,ct,dt);C.setMaterial(ct,Qt);let ee=ft.index,re=1;if(ct.wireframe===!0){if(ee=_t.getWireframeAttribute(ft),ee===void 0)return;re=2}const ve=ft.drawRange,D=ft.attributes.position;let W=ve.start*re,lt=(ve.start+ve.count)*re;Ut!==null&&(W=Math.max(W,Ut.start*re),lt=Math.min(lt,(Ut.start+Ut.count)*re)),ee!==null?(W=Math.max(W,0),lt=Math.min(lt,ee.count)):D!=null&&(W=Math.max(W,0),lt=Math.min(lt,D.count));const wt=lt-W;if(wt<0||wt===1/0)return;Ht.setup(dt,ct,Gt,ft,ee);let at,mt=Ft;if(ee!==null&&(at=Nt.get(ee),mt=gt,mt.setIndex(at)),dt.isMesh)ct.wireframe===!0?(C.setLineWidth(ct.wireframeLinewidth*Je()),mt.setMode(et.LINES)):mt.setMode(et.TRIANGLES);else if(dt.isLine){let xt=ct.linewidth;xt===void 0&&(xt=1),C.setLineWidth(xt*Je()),dt.isLineSegments?mt.setMode(et.LINES):dt.isLineLoop?mt.setMode(et.LINE_LOOP):mt.setMode(et.LINE_STRIP)}else dt.isPoints?mt.setMode(et.POINTS):dt.isSprite&&mt.setMode(et.TRIANGLES);if(dt.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))mt.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{const xt=dt._multiDrawStarts,ut=dt._multiDrawCounts,At=dt._multiDrawCount,Pt=ee?Nt.get(ee).bytesPerElement:1,Zt=rt.get(ct).currentProgram.getUniforms();for(let zt=0;zt<At;zt++)Zt.setValue(et,"_gl_DrawID",zt),mt.render(xt[zt]/Pt,ut[zt])}else if(dt.isInstancedMesh)mt.renderInstances(W,wt,dt.count);else if(ft.isInstancedBufferGeometry){const xt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,ut=Math.min(ft.instanceCount,xt);mt.renderInstances(W,wt,ut)}else mt.render(W,wt)};function Ss(I,Z,ft,ct){O!==null&&I.isNodeMaterial&&O.setObject(ct,I),be===!0&&ae.setState(I,ft,!1),I.transparent===!0&&I.side===Ei&&I.forceSinglePass===!1?(I.side=oi,I.needsUpdate=!0,ui(I,Z,ct),I.side=oo,I.needsUpdate=!0,ui(I,Z,ct),I.side=Ei):ui(I,Z,ct)}this.compile=function(I,Z,ft=null){ft===null&&(ft=I),O!==null&&O.renderStart(I,Z,ft),R=Dt.get(ft),R.init(Z),E.push(R),ft.traverseVisible(function(dt){dt.isLight&&dt.layers.test(Z.layers)&&(R.pushLight(dt),dt.castShadow&&R.pushShadow(dt))}),I!==ft&&I.traverseVisible(function(dt){dt.isLight&&dt.layers.test(Z.layers)&&(R.pushLight(dt),dt.castShadow&&R.pushShadow(dt))}),R.setupLights(),O!==null&&O.updateLights(R.state.lightsArray),Fe=this.localClippingEnabled,be=ae.init(this.clippingPlanes,Fe),be===!0&&ae.setGlobalState(this.clippingPlanes,Z),O!==null&&ce.render(R.state.shadowsArray,ft,Z);const ct=new Set;return I.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;const Ut=dt.material;if(Ut)if(Array.isArray(Ut))for(let Qt=0;Qt<Ut.length;Qt++){const Gt=Ut[Qt];Ss(Gt,ft,Z,dt),ct.add(Gt)}else Ss(Ut,ft,Z,dt),ct.add(Ut)}),R=E.pop(),O!==null&&O.renderEnd(),ct},this.compileAsync=function(I,Z,ft=null){const ct=this.compile(I,Z,ft);return new Promise(dt=>{function Ut(){if(ct.forEach(function(Qt){const ee=rt.get(Qt).currentProgram;(ee===void 0||ee.isReady())&&ct.delete(Qt)}),ct.size===0){dt(I);return}setTimeout(Ut,10)}Oe.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let zi=null;function Bs(I){zi&&zi(I)}function Hi(){ai.stop()}function ri(){ai.start()}const ai=new p0;ai.setAnimationLoop(Bs),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(I){zi=I,ie.setAnimationLoop(I),I===null?ai.stop():ai.start()},ie.addEventListener("sessionstart",Hi),ie.addEventListener("sessionend",ri),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(I,Z);const ft=ie.enabled===!0&&ie.isPresenting===!0,ct=x!==null&&(F===null||ft)&&x.begin(S,F);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(Z),Z=ie.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,Z,F),R=Dt.get(I,E.length),R.init(Z),R.state.textureUnits=vt.getTextureUnits(),E.push(R),Ee.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),fe.setFromProjectionMatrix(Ee,Qi,Z.reversedDepth),Fe=this.localClippingEnabled,be=ae.init(this.clippingPlanes,Fe),w=Bt.get(I,z.length),w.init(),z.push(w),ie.enabled===!0&&ie.isPresenting===!0){const Qt=S.xr.getDepthSensingMesh();Qt!==null&&li(Qt,Z,-1/0,S.sortObjects)}li(I,Z,0,S.sortObjects),w.finish(),O!==null&&O.updateLights(R.state.lightsArray),S.sortObjects===!0&&w.sort(Rt,qt),Te=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Te&&ge.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),be===!0&&ae.beginShadows();const dt=R.state.shadowsArray;if(ce.render(dt,I,Z),be===!0&&ae.endShadows(),(ct&&x.hasRenderPass())===!1){const Qt=w.opaque,Gt=w.transmissive;if(R.setupLights(),Z.isArrayCamera){const ee=Z.cameras;if(Gt.length>0)for(let re=0,ve=ee.length;re<ve;re++){const D=ee[re];di(Qt,Gt,I,D)}Te&&ge.render(I);for(let re=0,ve=ee.length;re<ve;re++){const D=ee[re];ci(w,I,D,D.viewport)}}else Gt.length>0&&di(Qt,Gt,I,Z),Te&&ge.render(I),ci(w,I,Z)}F!==null&&A===0&&(vt.updateMultisampleRenderTarget(F),vt.updateRenderTargetMipmap(F)),ct&&x.end(S),I.isScene===!0&&I.onAfterRender(S,I,Z),Ht.resetDefaultState(),y=-1,P=null,E.pop(),E.length>0?(R=E[E.length-1],vt.setTextureUnits(R.state.textureUnits),be===!0&&ae.setGlobalState(S.clippingPlanes,R.state.camera)):R=null,z.pop(),z.length>0?w=z[z.length-1]:w=null,O!==null&&O.renderEnd()};function li(I,Z,ft,ct){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)ft=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLightProbeGrid)R.pushLightProbeGrid(I);else if(I.isLight)R.pushLight(I),I.castShadow&&R.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(fe)){ct&&dn.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ee);const Qt=yt.update(I),Gt=I.material;Gt.visible&&w.push(I,Qt,Gt,ft,dn.z,null,Z)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(fe))){const Qt=yt.update(I),Gt=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),dn.copy(I.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),dn.copy(Qt.boundingSphere.center)),dn.applyMatrix4(I.matrixWorld).applyMatrix4(Ee)),Array.isArray(Gt)){const ee=Qt.groups;for(let re=0,ve=ee.length;re<ve;re++){const D=ee[re],W=Gt[D.materialIndex];W&&W.visible&&w.push(I,Qt,W,ft,dn.z,D,Z)}}else Gt.visible&&w.push(I,Qt,Gt,ft,dn.z,null,Z)}}const Ut=I.children;for(let Qt=0,Gt=Ut.length;Qt<Gt;Qt++)li(Ut[Qt],Z,ft,ct)}function ci(I,Z,ft,ct){const{opaque:dt,transmissive:Ut,transparent:Qt}=I;R.setupLightsView(ft),be===!0&&ae.setGlobalState(S.clippingPlanes,ft),ct&&C.viewport(L.copy(ct)),dt.length>0&&Cn(dt,Z,ft),Ut.length>0&&Cn(Ut,Z,ft),Qt.length>0&&Cn(Qt,Z,ft),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function di(I,Z,ft,ct){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ct.id]===void 0){const W=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ct.id]=new zn(1,1,{generateMipmaps:!0,type:W?qn:_i,minFilter:eo,samples:Math.max(4,$.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}const Ut=R.state.transmissionRenderTarget[ct.id],Qt=ct.viewport||L;Ut.setSize(Qt.z*S.transmissionResolutionScale,Qt.w*S.transmissionResolutionScale);const Gt=S.getRenderTarget(),ee=S.getActiveCubeFace(),re=S.getActiveMipmapLevel();S.setRenderTarget(Ut),S.getClearColor(ot),Mt=S.getClearAlpha(),Mt<1&&S.setClearColor(16777215,.5),S.clear(),Te&&ge.render(ft);const ve=S.toneMapping;S.toneMapping=ns;const D=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),R.setupLightsView(ct),be===!0&&ae.setGlobalState(S.clippingPlanes,ct),Cn(I,ft,ct),vt.updateMultisampleRenderTarget(Ut),vt.updateRenderTargetMipmap(Ut),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let W=!1;for(let lt=0,wt=Z.length;lt<wt;lt++){const at=Z[lt],{object:mt,geometry:xt,material:ut,group:At}=at;if(ut.side===Ei&&mt.layers.test(ct.layers)){const Pt=ut.side;ut.side=oi,ut.needsUpdate=!0,yi(mt,ft,ct,xt,ut,At),ut.side=Pt,ut.needsUpdate=!0,W=!0}}W===!0&&(vt.updateMultisampleRenderTarget(Ut),vt.updateRenderTargetMipmap(Ut))}S.setRenderTarget(Gt,ee,re),S.setClearColor(ot,Mt),D!==void 0&&(ct.viewport=D),S.toneMapping=ve}function Cn(I,Z,ft){const ct=Z.isScene===!0?Z.overrideMaterial:null;for(let dt=0,Ut=I.length;dt<Ut;dt++){const Qt=I[dt],{object:Gt,geometry:ee,group:re}=Qt;let ve=Qt.material;ve.allowOverride===!0&&ct!==null&&(ve=ct),Gt.layers.test(ft.layers)&&yi(Gt,Z,ft,ee,ve,re)}}function yi(I,Z,ft,ct,dt,Ut){O!==null&&dt.isNodeMaterial&&O.setObject(I,dt),I.onBeforeRender(S,Z,ft,ct,dt,Ut),I.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),dt.onBeforeRender(S,Z,ft,ct,I,Ut),dt.transparent===!0&&dt.side===Ei&&dt.forceSinglePass===!1?(dt.side=oi,dt.needsUpdate=!0,S.renderBufferDirect(ft,Z,ct,dt,I,Ut),dt.side=oo,dt.needsUpdate=!0,S.renderBufferDirect(ft,Z,ct,dt,I,Ut),dt.side=Ei):S.renderBufferDirect(ft,Z,ct,dt,I,Ut),I.onAfterRender(S,Z,ft,ct,dt,Ut)}function ui(I,Z,ft){Z.isScene!==!0&&(Z=hn);const ct=rt.get(I),dt=R.state.lights,Ut=R.state.shadowsArray,Qt=dt.state.version,Gt=Ot.getParameters(I,dt.state,Ut,Z,ft,R.state.lightProbeGridArray),ee=Ot.getProgramCacheKey(Gt);let re=ct.programs;ct.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,ct.fog=Z.fog;const ve=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ct.envMap=Tt.get(I.envMap||ct.environment,ve),ct.envMapRotation=ct.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,re===void 0&&(I.addEventListener("dispose",An),re=new Map,ct.programs=re);let D=re.get(ee);if(D!==void 0){if(ct.currentProgram===D&&ct.lightsStateVersion===Qt)return zs(I,Gt),D}else Gt.uniforms=Ot.getUniforms(I),O!==null&&I.isNodeMaterial&&O.build(I,ft,Gt),I.onBeforeCompile(Gt,S),D=Ot.acquireProgram(Gt,ee),re.set(ee,D),ct.uniforms=Gt.uniforms;const W=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(W.clippingPlanes=ae.uniform),zs(I,Gt),ct.needsLights=Dn(I),ct.lightsStateVersion=Qt,ct.needsLights&&(W.ambientLightColor.value=dt.state.ambient,W.lightProbe.value=dt.state.probe,W.sunLights.value=dt.state.sun,W.sunLightShadows.value=dt.state.sunShadow,W.directionalLights.value=dt.state.directional,W.directionalLightShadows.value=dt.state.directionalShadow,W.spotLights.value=dt.state.spot,W.spotLightShadows.value=dt.state.spotShadow,W.rectAreaLights.value=dt.state.rectArea,W.ltc_1.value=dt.state.rectAreaLTC1,W.ltc_2.value=dt.state.rectAreaLTC2,W.pointLights.value=dt.state.point,W.pointLightShadows.value=dt.state.pointShadow,W.hemisphereLights.value=dt.state.hemi,W.sunShadowMatrix.value=dt.state.sunShadowMatrix,W.sunShadowCascade.value=dt.state.sunShadowCascade,W.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,W.spotLightMatrix.value=dt.state.spotLightMatrix,W.spotLightMap.value=dt.state.spotLightMap,W.pointShadowMatrix.value=dt.state.pointShadowMatrix),ct.lightProbeGrid=R.state.lightProbeGridArray.length>0,ct.currentProgram=D,ct.uniformsList=null,D}function Es(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=al.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function zs(I,Z){const ft=rt.get(I);ft.outputColorSpace=Z.outputColorSpace,ft.batching=Z.batching,ft.batchingColor=Z.batchingColor,ft.instancing=Z.instancing,ft.instancingColor=Z.instancingColor,ft.instancingMorph=Z.instancingMorph,ft.skinning=Z.skinning,ft.morphTargets=Z.morphTargets,ft.morphNormals=Z.morphNormals,ft.morphColors=Z.morphColors,ft.morphTargetsCount=Z.morphTargetsCount,ft.numClippingPlanes=Z.numClippingPlanes,ft.numIntersection=Z.numClipIntersection,ft.vertexAlphas=Z.vertexAlphas,ft.vertexTangents=Z.vertexTangents,ft.toneMapping=Z.toneMapping}function or(I,Z){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;M.setFromMatrixPosition(Z.matrixWorld);for(let ft=0,ct=I.length;ft<ct;ft++){const dt=I[ft];if(dt.texture!==null&&dt.boundingBox.containsPoint(M))return dt}return null}function mo(I,Z,ft,ct,dt){Z.isScene!==!0&&(Z=hn),vt.resetTextureUnits();const Ut=Z.fog,Qt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?Z.environment:null,Gt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ze.workingColorSpace,ee=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,re=Tt.get(ct.envMap||Qt,ee),ve=ct.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,D=!!ft.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),W=!!ft.morphAttributes.position,lt=!!ft.morphAttributes.normal,wt=!!ft.morphAttributes.color;let at=ns;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(at=S.toneMapping);const mt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,xt=mt!==void 0?mt.length:0,ut=rt.get(ct),At=R.state.lights;if(be===!0&&(Fe===!0||I!==P)){const ye=I===P&&ct.id===y;ae.setState(ct,I,ye)}let Pt=!1;ct.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==At.state.version||ut.outputColorSpace!==Gt||dt.isBatchedMesh&&ut.batching===!1||!dt.isBatchedMesh&&ut.batching===!0||dt.isBatchedMesh&&ut.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&ut.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&ut.instancing===!1||!dt.isInstancedMesh&&ut.instancing===!0||dt.isSkinnedMesh&&ut.skinning===!1||!dt.isSkinnedMesh&&ut.skinning===!0||dt.isInstancedMesh&&ut.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&ut.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&ut.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&ut.instancingMorph===!1&&dt.morphTexture!==null||ut.envMap!==re||ct.fog===!0&&ut.fog!==Ut||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==ae.numPlanes||ut.numIntersection!==ae.numIntersection)||ut.vertexAlphas!==ve||ut.vertexTangents!==D||ut.morphTargets!==W||ut.morphNormals!==lt||ut.morphColors!==wt||ut.toneMapping!==at||ut.morphTargetsCount!==xt||!!ut.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(Pt=!0):(Pt=!0,ut.__version=ct.version);let Zt=ut.currentProgram;Pt===!0&&(Zt=ui(ct,Z,dt),O&&ct.isNodeMaterial&&O.onUpdateProgram(ct,Zt,ut));let zt=!1,se=!1,Re=!1;const me=Zt.getUniforms(),Se=ut.uniforms;if(C.useProgram(Zt.program)&&(zt=!0,se=!0,Re=!0),ct.id!==y&&(y=ct.id,se=!0),ut.needsLights){const ye=or(R.state.lightProbeGridArray,dt);ut.lightProbeGrid!==ye&&(ut.lightProbeGrid=ye,se=!0)}if(zt||P!==I){C.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),me.setValue(et,"projectionMatrix",I.projectionMatrix),me.setValue(et,"viewMatrix",I.matrixWorldInverse);const Kt=me.map.cameraPosition;Kt!==void 0&&Kt.setValue(et,Xe.setFromMatrixPosition(I.matrixWorld)),$.logarithmicDepthBuffer&&me.setValue(et,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&me.setValue(et,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,se=!0,Re=!0)}if(ut.needsLights&&(At.state.sunShadowMap.length>0&&me.setValue(et,"sunShadowMap",At.state.sunShadowMap,vt),At.state.directionalShadowMap.length>0&&me.setValue(et,"directionalShadowMap",At.state.directionalShadowMap,vt),At.state.spotShadowMap.length>0&&me.setValue(et,"spotShadowMap",At.state.spotShadowMap,vt),At.state.pointShadowMap.length>0&&me.setValue(et,"pointShadowMap",At.state.pointShadowMap,vt)),dt.isSkinnedMesh){me.setOptional(et,dt,"bindMatrix"),me.setOptional(et,dt,"bindMatrixInverse");const ye=dt.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),me.setValue(et,"boneTexture",ye.boneTexture,vt))}dt.isBatchedMesh&&(me.setOptional(et,dt,"batchingTexture"),me.setValue(et,"batchingTexture",dt._matricesTexture,vt),me.setOptional(et,dt,"batchingIdTexture"),me.setValue(et,"batchingIdTexture",dt._indirectTexture,vt),me.setOptional(et,dt,"batchingColorTexture"),dt._colorsTexture!==null&&me.setValue(et,"batchingColorTexture",dt._colorsTexture,vt));const We=ft.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&tt.update(dt,ft,Zt),(se||ut.receiveShadow!==dt.receiveShadow)&&(ut.receiveShadow=dt.receiveShadow,me.setValue(et,"receiveShadow",dt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&Z.environment!==null&&(Se.envMapIntensity.value=Z.environmentIntensity),Se.dfgLUT!==void 0&&(Se.dfgLUT.value=BM()),se){if(me.setValue(et,"toneMappingExposure",S.toneMappingExposure),ut.needsLights&&Et(Se,Re),Ut&&ct.fog===!0&&Vt.refreshFogUniforms(Se,Ut),Vt.refreshMaterialUniforms(Se,ct,J,X,R.state.transmissionRenderTarget[I.id]),ut.needsLights&&ut.lightProbeGrid){const ye=ut.lightProbeGrid;Se.probesSH.value=ye.texture,Se.probesMin.value.copy(ye.boundingBox.min),Se.probesMax.value.copy(ye.boundingBox.max),Se.probesResolution.value.copy(ye.resolution)}al.upload(et,Es(ut),Se,vt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(al.upload(et,Es(ut),Se,vt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&me.setValue(et,"center",dt.center),me.setValue(et,"modelViewMatrix",dt.modelViewMatrix),me.setValue(et,"normalMatrix",dt.normalMatrix),me.setValue(et,"modelMatrix",dt.matrixWorld),ct.uniformsGroups!==void 0){const ye=ct.uniformsGroups;for(let Kt=0,Ze=ye.length;Kt<Ze;Kt++){const Ue=ye[Kt];bt.update(Ue,Zt),bt.bind(Ue,Zt)}}return Zt}function Et(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.sunLights.needsUpdate=Z,I.sunLightShadows.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function Dn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,Z,ft){const ct=rt.get(I);ct.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),rt.get(I.texture).__webglTexture=Z,rt.get(I.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ft,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){const ft=rt.get(I);ft.__webglFramebuffer=Z,ft.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,ft=0){F=I,B=Z,A=ft;let ct=null,dt=!1,Ut=!1;if(I){const Gt=rt.get(I);if(Gt.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(et.FRAMEBUFFER,Gt.__webglFramebuffer),L.copy(I.viewport),Y.copy(I.scissor),Q=I.scissorTest,C.viewport(L),C.scissor(Y),C.setScissorTest(Q),y=-1;return}else if(Gt.__webglFramebuffer===void 0)vt.setupRenderTarget(I);else if(Gt.__hasExternalTextures)vt.rebindTextures(I,rt.get(I.texture).__webglTexture,rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const ve=I.depthTexture;if(Gt.__boundDepthTexture!==ve){if(ve!==null&&rt.has(ve)&&(I.width!==ve.image.width||I.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(I)}}const ee=I.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);const re=rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(re[Z])?ct=re[Z][ft]:ct=re[Z],dt=!0):I.samples>0&&vt.useMultisampledRTT(I)===!1?ct=rt.get(I).__webglMultisampledFramebuffer:Array.isArray(re)?ct=re[ft]:ct=re,L.copy(I.viewport),Y.copy(I.scissor),Q=I.scissorTest}else L.copy(ht).multiplyScalar(J).floor(),Y.copy(Jt).multiplyScalar(J).floor(),Q=he;if(ft!==0&&(ct=G),C.bindFramebuffer(et.FRAMEBUFFER,ct)&&C.drawBuffers(I,ct),C.viewport(L),C.scissor(Y),C.setScissorTest(Q),dt){const Gt=rt.get(I.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Gt.__webglTexture,ft)}else if(Ut){const Gt=Z;for(let ee=0;ee<I.textures.length;ee++){const re=rt.get(I.textures[ee]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+ee,re.__webglTexture,ft,Gt)}}else if(I!==null&&ft!==0){const Gt=rt.get(I.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Gt.__webglTexture,ft)}y=-1};function Ts(I){const Z=rt.get(I);return(Z.__readFormat!==I.format||Z.__readType!==I.type)&&(Z.__readFormat=I.format,Z.__readType=I.type,Z.__formatReadable=$.textureFormatReadable(I.format),Z.__typeReadable=$.textureTypeReadable(I.type)),Z}this.readRenderTargetPixels=function(I,Z,ft,ct,dt,Ut,Qt,Gt=0){if(!(I&&I.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(ee=ee[Qt]),ee){C.bindFramebuffer(et.FRAMEBUFFER,ee);try{const re=I.textures[Gt],ve=re.format,D=re.type;I.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Gt);const W=Ts(re);if(W.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(W.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-ct&&ft>=0&&ft<=I.height-dt&&et.readPixels(Z,ft,ct,dt,It.convert(ve),It.convert(D),Ut)}finally{const re=F!==null?rt.get(F).__webglFramebuffer:null;C.bindFramebuffer(et.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(I,Z,ft,ct,dt,Ut,Qt,Gt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(ee=ee[Qt]),ee)if(Z>=0&&Z<=I.width-ct&&ft>=0&&ft<=I.height-dt){C.bindFramebuffer(et.FRAMEBUFFER,ee);const re=I.textures[Gt],ve=re.format,D=re.type;I.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Gt);const W=Ts(re);if(W.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(W.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,lt),et.bufferData(et.PIXEL_PACK_BUFFER,Ut.byteLength,et.STREAM_READ),et.readPixels(Z,ft,ct,dt,It.convert(ve),It.convert(D),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);const wt=F!==null?rt.get(F).__webglFramebuffer:null;C.bindFramebuffer(et.FRAMEBUFFER,wt);const at=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Rg(et,at,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,lt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Ut),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(lt),et.deleteSync(at),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,ft=0){const ct=Math.pow(2,-ft),dt=Math.floor(I.image.width*ct),Ut=Math.floor(I.image.height*ct),Qt=Z!==null?Z.x:0,Gt=Z!==null?Z.y:0;vt.setTexture2D(I,0),et.copyTexSubImage2D(et.TEXTURE_2D,ft,0,0,Qt,Gt,dt,Ut),C.unbindTexture()},this.copyTextureToTexture=function(I,Z,ft=null,ct=null,dt=0,Ut=0){let Qt,Gt,ee,re,ve,D,W,lt,wt;const at=I.isCompressedTexture?I.mipmaps[Ut]:I.image;if(ft!==null)Qt=ft.max.x-ft.min.x,Gt=ft.max.y-ft.min.y,ee=ft.isBox3?ft.max.z-ft.min.z:1,re=ft.min.x,ve=ft.min.y,D=ft.isBox3?ft.min.z:0;else{const Se=Math.pow(2,-dt);Qt=Math.floor(at.width*Se),Gt=Math.floor(at.height*Se),I.isDataArrayTexture?ee=at.depth:I.isData3DTexture?ee=Math.floor(at.depth*Se):ee=1,re=0,ve=0,D=0}ct!==null?(W=ct.x,lt=ct.y,wt=ct.z):(W=0,lt=0,wt=0);const mt=It.convert(Z.format),xt=It.convert(Z.type);let ut;Z.isData3DTexture?(vt.setTexture3D(Z,0),ut=et.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(vt.setTexture2DArray(Z,0),ut=et.TEXTURE_2D_ARRAY):(vt.setTexture2D(Z,0),ut=et.TEXTURE_2D),C.activeTexture(et.TEXTURE0),C.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,Z.flipY),C.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),C.pixelStorei(et.UNPACK_ALIGNMENT,Z.unpackAlignment);const At=C.getParameter(et.UNPACK_ROW_LENGTH),Pt=C.getParameter(et.UNPACK_IMAGE_HEIGHT),Zt=C.getParameter(et.UNPACK_SKIP_PIXELS),zt=C.getParameter(et.UNPACK_SKIP_ROWS),se=C.getParameter(et.UNPACK_SKIP_IMAGES);C.pixelStorei(et.UNPACK_ROW_LENGTH,at.width),C.pixelStorei(et.UNPACK_IMAGE_HEIGHT,at.height),C.pixelStorei(et.UNPACK_SKIP_PIXELS,re),C.pixelStorei(et.UNPACK_SKIP_ROWS,ve),C.pixelStorei(et.UNPACK_SKIP_IMAGES,D);const Re=I.isDataArrayTexture||I.isData3DTexture,me=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){const Se=rt.get(I),We=rt.get(Z),ye=rt.get(Se.__renderTarget),Kt=rt.get(We.__renderTarget);C.bindFramebuffer(et.READ_FRAMEBUFFER,ye.__webglFramebuffer),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Ze=0;Ze<ee;Ze++)Re&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,rt.get(I).__webglTexture,dt,D+Ze),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,rt.get(Z).__webglTexture,Ut,wt+Ze)),et.blitFramebuffer(re,ve,Qt,Gt,W,lt,Qt,Gt,et.DEPTH_BUFFER_BIT,et.NEAREST);C.bindFramebuffer(et.READ_FRAMEBUFFER,null),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(dt!==0||I.isRenderTargetTexture||rt.has(I)){const Se=rt.get(I),We=rt.get(Z);C.bindFramebuffer(et.READ_FRAMEBUFFER,H),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,U);for(let ye=0;ye<ee;ye++)Re?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Se.__webglTexture,dt,D+ye):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Se.__webglTexture,dt),me?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,We.__webglTexture,Ut,wt+ye):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,We.__webglTexture,Ut),dt!==0?et.blitFramebuffer(re,ve,Qt,Gt,W,lt,Qt,Gt,et.COLOR_BUFFER_BIT,et.NEAREST):me?et.copyTexSubImage3D(ut,Ut,W,lt,wt+ye,re,ve,Qt,Gt):et.copyTexSubImage2D(ut,Ut,W,lt,re,ve,Qt,Gt);C.bindFramebuffer(et.READ_FRAMEBUFFER,null),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else me?I.isDataTexture||I.isData3DTexture?et.texSubImage3D(ut,Ut,W,lt,wt,Qt,Gt,ee,mt,xt,at.data):Z.isCompressedArrayTexture?et.compressedTexSubImage3D(ut,Ut,W,lt,wt,Qt,Gt,ee,mt,at.data):et.texSubImage3D(ut,Ut,W,lt,wt,Qt,Gt,ee,mt,xt,at):I.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Ut,W,lt,Qt,Gt,mt,xt,at.data):I.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Ut,W,lt,at.width,at.height,mt,at.data):et.texSubImage2D(et.TEXTURE_2D,Ut,W,lt,Qt,Gt,mt,xt,at);C.pixelStorei(et.UNPACK_ROW_LENGTH,At),C.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Pt),C.pixelStorei(et.UNPACK_SKIP_PIXELS,Zt),C.pixelStorei(et.UNPACK_SKIP_ROWS,zt),C.pixelStorei(et.UNPACK_SKIP_IMAGES,se),Ut===0&&Z.generateMipmaps&&et.generateMipmap(ut),C.unbindTexture()},this.initRenderTarget=function(I){rt.get(I).__webglFramebuffer===void 0&&vt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?vt.setTextureCube(I,0):I.isData3DTexture?vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?vt.setTexture2DArray(I,0):vt.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){B=0,A=0,F=null,C.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}}const HM=30,GM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function VM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new ss(n);return i.colorSpace=xn,i}function $M(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Ne;r.name="weather",n.add(r);const a=()=>{},l=VM(),c=[],d=7;for(let y=0;y<d;y++){const P=new Jo({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),L=new Yr(P);L.raycast=a,L.renderOrder=2;const Y=e*(.26+.14*(y*37%10)/10);L.scale.set(Y,Y*.5,1),L.userData={a:y/d*Math.PI*2+y%2*.3,r:e*(.62+.12*(y%3)),h:4.6+y%3*.9,rank:y*3%d},L.visible=!1,r.add(L),c.push(L)}const h=900,u=new Float32Array(h*6),f=new Float32Array(h*3);for(let y=0;y<h;y++)f[y*3]=Math.random(),f[y*3+1]=Math.random(),f[y*3+2]=Math.random();const g=new cn;g.setAttribute("position",new Xn(u,3).setUsage(_l));const _=new o0({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new vv(g,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let m=null;function b(){if(m||!o)return;const y=document.createElement("canvas");y.className="rain-flat",o.insertBefore(y,o.firstChild?.nextSibling||null),m={cvs:y,ctx:y.getContext("2d"),raf:0,last:0,drops:[]};for(let L=0;L<140;L++)m.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const P=L=>{if(m.raf=requestAnimationFrame(P),L-m.last<1e3/24)return;const Y=Math.min(.1,(L-(m.last||L))/1e3);m.last=L;const{cvs:Q,ctx:ot}=m,Mt=Math.min(1.5,window.devicePixelRatio||1),Lt=Q.clientWidth,X=Q.clientHeight;(Q.width!==Math.round(Lt*Mt)||Q.height!==Math.round(X*Mt))&&(Q.width=Math.round(Lt*Mt),Q.height=Math.round(X*Mt)),ot.setTransform(Mt,0,0,Mt,0,0),ot.clearRect(0,0,Lt,X);const J=(M.snow||0)>(M.rain||0),Rt=Math.min(1,Math.max(M.rain||0,M.snow||0)),qt=Math.round(m.drops.length*Rt),ht=S*.25;ot.strokeStyle=J?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*R})`,ot.fillStyle="rgba(255,255,255,0.85)",ot.lineWidth=1,ot.beginPath();for(let Jt=0;Jt<qt;Jt++){const he=m.drops[Jt];he.y+=Y*(J?.08:1.1)*he.s,he.x+=Y*ht*(J?.3:1),he.y>1&&(he.y-=1,he.x=Math.random()),he.x>1?he.x-=1:he.x<0&&(he.x+=1);const fe=he.x*Lt+(J?Math.sin(L/700+Jt)*6:0),be=he.y*X;J?(ot.moveTo(fe+1.6,be),ot.arc(fe,be,1.6*he.s,0,Math.PI*2)):(ot.moveTo(fe,be),ot.lineTo(fe-ht*14,be-16*he.s))}J?ot.fill():ot.stroke()};m.raf=requestAnimationFrame(P)}function T(){m&&(cancelAnimationFrame(m.raf),m.cvs.remove(),m=null)}let M={clouds:0},w=0,R=1,z=0,E=6,x=3,S=.15,k=0,O=0,G=0,H=3;const U=e*.62;function B(y){const P=M.rain||0,L=M.snow||0,Y=Math.round(h*Math.min(1,Math.max(P,L)));g.setDrawRange(0,Y*2);const Q=L>P?1.4:9,ot=L>P?.06:.32;for(let Mt=0;Mt<Y;Mt++){const Lt=Mt*3,X=t.x-U+f[Lt]*U*2,J=t.z-U+f[Lt+2]*U*2,Rt=X>i.minX&&X<i.maxX&&J>i.minZ&&J<i.maxZ,qt=E-(Rt?x:z);f[Lt+1]=(f[Lt+1]+y*Q/qt)%1;const ht=f[Lt+1],Jt=L>P?Math.sin(O*1.3+Mt)*.12:0,he=X+S*ht*.6+Jt,fe=J+k*ht*.6,be=E-ht*qt,Fe=Mt*6;u[Fe]=he,u[Fe+1]=be,u[Fe+2]=fe,u[Fe+3]=he-S*ot*.6,u[Fe+4]=be+ot,u[Fe+5]=fe-k*ot*.6}g.attributes.position.needsUpdate=!0,_.color.set(L>P?16777215:11454719),_.opacity=(L>P?.85:.38)*(.6+.4*R)}function A(){const y=new Yt("#5d6679").lerp(new Yt(M.rain||M.storm?"#c9ced8":"#ffffff"),R);c.forEach(P=>{const L=P.userData.rank<Math.round(w*d)?1:0;P.material.opacity=L*(.42+.3*R)*Math.min(1,w*1.6),P.material.color.copy(y),G>0&&P.material.color.lerp(new Yt("#ffffff"),G),P.visible=P.material.opacity>.01})}function F(){for(const y of c){const{a:P,r:L,h:Y}=y.userData;y.position.set(t.x+Math.cos(P)*L,z+Y,t.z+Math.sin(P)*L)}}return{root:r,set(y){M={clouds:0,...y?GM[y.condition]||{}:{}};const P=Number(y?.windBearing),L=Math.min(1.2,(Number(y?.windSpeed)||10)/30);if(Number.isFinite(P)){const Y=(P+180)*Math.PI/180;S=Math.sin(Y)*L,k=-Math.cos(Y)*L}this.refresh(),F(),A()},refresh(){const y=!!(M.rain||M.snow);p.visible=y&&!s(),p.visible&&B(0),y&&s()?b():T()},place(y,P){z=y.elevation,x=z+(y.wallHeight||3)+.05,E=x+3.5,R=P,F(),A(),p.visible&&B(0)},get overcast(){return M.clouds||0},get flash(){return G},get animating(){return p.visible||!!M.storm||Math.abs(w-(M.clouds||0))>.01||G>0},update(y){O+=y;let P=!1;const L=M.clouds||0;if(Math.abs(w-L)>.01?(w+=(L-w)*(1-Math.exp(-y*1.5)),P=!0):w!==L&&(w=L,P=!0),w>0)for(const Y of c)Y.userData.a+=y*.012;return M.storm&&(H-=y,H<=0&&(G=1,H=4+Math.random()*8)),G>0&&(G=Math.max(0,G-y*3.2),P=!0),w>0&&(F(),A()),p.visible&&(B(y),P=!0),P},dispose(){T(),l.dispose(),g.dispose(),_.dispose(),c.forEach(y=>y.material.dispose()),r.parent?.remove(r)}}}const WM=new URL("media/acs-tv.jpg",document.baseURI).href;class Hl{constructor(){this.color=new Yt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new Rv().load(WM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let c=0;c<s.length;c+=4)o+=s[c],r+=s[c+1],a+=s[c+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,xn).multiplyScalar(2.2)}catch{}this.pending=!0,Hl.onReady?.()}),this.texture.colorSpace=xn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const ll={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ir{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const XM=new kl(-1,1,1,-1,0,1);class qM extends cn{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}}const YM=new qM;class Gl{constructor(t){this._mesh=new ue(YM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,XM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class KM extends ir{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof wn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lo.clone(t.uniforms),this.material=new wn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Gl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sf extends ir{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class ZM extends ir{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class jM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new le);this._width=i.width,this._height=i.height,e=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new KM(ll),this.copyPass.material.blending=es,this.timer=new Fv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sf!==void 0&&(r instanceof Sf?i=!0:r instanceof ZM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class JM extends ir{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const QM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class tr extends ir{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new le(t.x,t.y):new le(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(o,r,{type:qn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new zn(o,r,{type:qn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new zn(o,r,{type:qn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}const a=QM;this.highPassUniforms=lo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new le(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lo.clone(ll.uniforms),this.blendMaterial=new wn({uniforms:this.copyUniforms,vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader,premultipliedAlpha:!0,blending:fl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new xi,this._fsQuad=new Gl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=tr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=tr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,c=a+l;s.push((r*a+(r+1)*l)/c),o.push(c)}return new wn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new wn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}tr.BlurDirectionX=new le(1,0);tr.BlurDirectionY=new le(0,1);const ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class t2 extends ir{constructor(){super(),this.isOutputPass=!0,this.uniforms=lo.clone(ka.uniforms),this.material=new d0({name:ka.name,uniforms:this.uniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader}),this._fsQuad=new Gl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _r=new q;function Si(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;_r.copy(t),_r[i]=0,_r.normalize();const c=.5*r/(r+a),d=1-_r.angleTo(n)/l;return Math.sign(_r[e])===1?d*c:a/(r+a)+c+c*(1-d)}class $u extends ti{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,c=new q,d=new q(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new q,p=.5/r;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=d.x*Math.sign(l.x)+c.x*o,h[m+1]=d.y*Math.sign(l.y)+c.y*o,h[m+2]=d.z*Math.sign(l.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[b+0]=Si(_,c,"z","y",o,i),f[b+1]=1-Si(_,c,"y","z",o,e);break;case 1:_.set(-1,0,0),f[b+0]=1-Si(_,c,"z","y",o,i),f[b+1]=1-Si(_,c,"y","z",o,e);break;case 2:_.set(0,1,0),f[b+0]=1-Si(_,c,"x","z",o,t),f[b+1]=Si(_,c,"z","x",o,i);break;case 3:_.set(0,-1,0),f[b+0]=1-Si(_,c,"x","z",o,t),f[b+1]=1-Si(_,c,"z","x",o,i);break;case 4:_.set(0,0,1),f[b+0]=1-Si(_,c,"x","y",o,t),f[b+1]=1-Si(_,c,"y","x",o,e);break;case 5:_.set(0,0,-1),f[b+0]=Si(_,c,"x","y",o,t),f[b+1]=1-Si(_,c,"y","x",o,e);break}}static fromJSON(t){return new $u(t.width,t.height,t.depth,t.segments,t.radius)}}const Ef=new Map,Wu=new WeakSet,e2=n=>Wu.has(n);function nt(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=Ef.get(r);return a||(a=new Ai({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Yt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Wu.add(a),Ef.set(r,a)),a}function j(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new $u(n,t,e,2,o):new ti(n,t,e);return r.translate(0,t/2,0),new ue(r,i)}function oe(n,t,e,i,s=28){const o=new Un(n,t,e,s);return o.translate(0,e/2,0),new ue(o,i)}function V(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function Fs(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Tf=2.4;function sr(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new ss(e);return i.wrapS=i.wrapT=Vr,i.colorSpace=xn,i.anisotropy=8,i}function co(n,t){const e=new Yt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function Af(n){return sr(1024,(t,e)=>{const i=Fs(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=co(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){const d=r*o+i()*o;t.beginPath(),t.moveTo(a,d),t.lineTo(a+l,d+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function Cf(n,t,e){return sr(512,(i,s)=>{const o=Fs(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=co(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function n2(){return sr(512,(n,t)=>{const e=Fs(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=co("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function i2(){return sr(512,(n,t)=>{const e=Fs(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=co("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function s2(){return sr(512,(n,t)=>{const e=Fs(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=co("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,c=r*s;for(n.beginPath(),n.moveTo(l,c);c<(r+1)*s;)l+=(e()-.5)*34,c+=10+e()*18,n.lineTo(l,c);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function o2(){return sr(512,(n,t)=>{const e=Fs(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=co("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=co("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const Rf={marble:s2,carpet:o2,paving:n2,grass:i2,oak:()=>Af("#c7a47c"),walnut:()=>Af("#94705a"),tile:()=>Cf("#d5dade",4,"#aab0b8"),stone:()=>Cf("#a2a7ae",3,"#7c828b")},Ba=new Map;function r2(n){const t=Rf[n]?n:"oak";return Ba.has(t)||(Ba.set(t,new Ai({map:Rf[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),Wu.add(Ba.get(t))),Ba.get(t)}function a2(n,t){const e=new Bi(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/Tf,i.getZ(r)/Tf);const o=new ue(e,r2(t));return o.receiveShadow=!0,o}const Vo=.2,b0=.1,Lf=.14,ko=1e-4,Pf=.15,Df=.05,l2=.28,xr=n=>Math.round(n*1e3);function c2(n){const t=new Map,e=(a,l)=>{const c=`${a}:${xr(l)}`;return t.has(c)||t.set(c,{axis:a,c:l,edges:[],openings:[]}),t.get(c)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],c=l?`x:${xr(a.from[1])}`:`z:${xr(a.from[0])}`,d=t.get(c);if(!d)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];d.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(d=>[xr(d.a),xr(d.b)]))].sort((d,h)=>d-h).map(d=>d/1e3),c=[];for(let d=0;d<l.length-1;d++){const h=(l[d]+l[d+1])/2,u=a.edges.filter(_=>_.a<h&&h<_.b);if(!u.length||u.length>1&&u.every(_=>_.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:l[d],b:l[d+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},g=c[c.length-1];g&&Math.abs(g.b-f.a)<ko&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:c.push(f)}c.forEach((d,h)=>{d.freeA=!(c[h-1]&&Math.abs(c[h-1].b-d.a)<ko),d.freeB=!(c[h+1]&&Math.abs(c[h+1].a-d.b)<ko)}),i.push(...c)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?Vo:b0)/2,r=(a,l)=>i.filter(c=>c.axis!==a.axis&&s(c)&&Math.abs(c.c-l)<ko&&c.a-ko<=a.c&&a.c<=c.b+ko);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function d2(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,c,d,h,u,f]of a){const g=u==="h"?c:l;let _=[[u==="h"?l:c,u==="h"?d:h]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:f<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[b,T]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,w])=>[[M,Math.min(w,b)],[Math.max(M,T),w]].filter(([R,z])=>z-R>1e-6))}for(const[p,m]of _)t.push(u==="h"?[p,g,m,g]:[g,p,g,m])}}return t}function u2(n,t=n.levels[0]){const e=new Ne,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===t.id),a=n.openings.filter(S=>S.level===t.id),{minX:l,minZ:c,maxX:d,maxZ:h}=t.bounds;if(t.elevation===0){const S=j(d-l+.7,.3,h-c+.7,nt("#141927",{rough:.9}),{r:.12});V(S,(l+d)/2,-.305,(c+h)/2),S.receiveShadow=!0,e.add(S)}else{const S=nt("#1d2232",{rough:.9});for(const k of r){const O=j(k.w+Vo,hl-.01,k.d+Vo,S,{r:0});V(O,k.x+k.w/2,-hl,k.z+k.d/2),O.receiveShadow=!0,e.add(O)}}for(const S of r){const k=a2(S,S.floor);k.userData={kind:"room",id:S.id},i.push(k),e.add(k)}const u=new xi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:Ei}),f=o+.06;for(const S of new Set(r.filter(k=>k.active===!1).map(k=>k.id))){const k=r.filter(O=>O.id===S);for(const O of k){const G=new ue(new Bi(O.w,O.d),u);G.rotation.x=-Math.PI/2,G.position.set(O.x+O.w/2,f+.002,O.z+O.d/2),G.renderOrder=5,e.add(G)}for(const[O,G,H,U]of d2(k)){const B=Math.hypot(H-O,U-G),A=new ue(new Bi(B,f),u);A.position.set((O+H)/2,f/2+.002,(G+U)/2),G===U?A.rotation.y=0:A.rotation.y=Math.PI/2,A.renderOrder=5,e.add(A)}}const g=nt(t.wallColor||"#e7e3db",{rough:.95}),_=nt("#262b3a",{rough:.8}),p=[g,g,_,g,g,g],m=new xi({colorWrite:!1,depthWrite:!1}),b=new Ai({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),T=nt("#2c3142",{rough:.6}),M=(S,k,O,G,H,U,B=p,A=e)=>{const F=O-k,y=S.axis==="x"?new ti(F,H-G,U):new ti(U,H-G,F),P=new ue(y,B),L=(k+O)/2;return P.position.set(S.axis==="x"?L:S.c,(G+H)/2,S.axis==="x"?S.c:L),P.castShadow=P.receiveShadow=!0,A.add(P),P},w=new Map,R=(S,k)=>{const O=`${S},${k}`;if(!w.has(O)){const G={nx:S,nz:k,tall:new Ne,curb:new Ne,near:null,up:1};e.add(G.tall,G.curb),w.set(O,G)}return w.get(O)},z=r.filter(S=>!S.outdoor);for(const S of c2({roomParts:z,openings:a})){const k=S.kind==="exterior",O=k?Vo:b0,G=S.a-S.extA,H=S.b+S.extB,U=S.opening?.type;let B=e;if(k&&U!=="open"){const F=(y,P)=>{const L=M(S,G,H,y,P,O+.02,m,e);L.receiveShadow=!1};U==="window"?(F(0,S.opening.sill),F(Math.min(S.opening.head,s),s+.05)):F(0,s+.05)}if(k){const F=R(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);U!=="door"&&M(S,G,H,0,Lf,O,p,F.curb),B=F.tall}if(U==="door"||U==="open")continue;const A=k?s:o;if(U==="window"&&k){const{sill:F,head:y}=S.opening;M(S,G,H,0,F,O,p,B),M(S,G,H,Math.min(y,s),s,O,p,B);const P=M(S,G,H,F,y,.03,b,B);P.castShadow=!1;const L=.05,Y=[[G,G+L,F,y],[H-L,H,F,y],[G,H,F,F+L],[G,H,y-L,y]];H-G>1.2&&Y.push([(G+H)/2-L/2,(G+H)/2+L/2,F,y]);for(const[Q,ot,Mt,Lt]of Y)M(S,Q,ot,Mt,Lt,.07,T,B);continue}U!=="window"&&(M(S,G,H,0,A,O,p,B),!k&&o<s&&(M(S,G,H,o,s,.04,m).receiveShadow=!1))}for(const S of z){const k=new ue(new ti(S.w+Vo,.06,S.d+Vo),m);k.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),k.castShadow=!0,e.add(k)}const E=Lf/s,x=S=>{const k=S.up===0;S.curb.visible=k,S.tall.visible=!k,S.tall.scale.y=E+(1-E)*S.up*S.up*(3-2*S.up)};return{group:e,floors:i,glass:b,view(S,k){for(const O of w.values()){const G=O.nx*S+O.nz*k;O.near===null?(O.near=G>Pf,O.up=O.near?0:1,x(O)):O.near=G>Pf+(O.near?-Df:Df)}},update(S){let k=!1,O=!1;for(const G of w.values()){const H=G.near?0:1;if(G.up===H)continue;const U=S/l2;G.up=H>G.up?Math.min(H,G.up+U):Math.max(H,G.up-U),x(G),G.up===H?O=!0:k=!0}return k?"moving":O?"stopped":null}}}const Is="#a98459",Bo="#5a4334",hs="#eceae5",Sn="#1b1c21",zo="#9a9fa8",ln=(...n)=>{const t=new Ne;return t.add(...n.flat().filter(Boolean)),t};function cl(n,t=.75){return`#${new Yt(n).multiplyScalar(t).getHexString()}`}function Yi(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(V(oe(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function If(n,t,e,i){const s=nt(e,{rough:1}),o=nt(cl(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Yi(n,t,.1,nt(Sn,{rough:.5}),.08),V(j(n,.2,t,o,{r:.05}),0,.1,0),V(j(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const d of[-1,1])l.push(V(j(r,.36,t,o,{r:.08}),d*(n/2-r/2),.3,0));const c=a/i;for(let d=0;d<i;d++){const h=-a/2+c*(d+.5);l.push(V(j(c-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const u=V(j(c-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return ln(l)}function za(n=Sn){const t=nt(n,{rough:.7}),e=V(j(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,ln(...Yi(.42,.42,.44,t,.04,.015),V(j(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const Nf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Uf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Of=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Ha({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=nt(e||Nf[t%Nf.length],{rough:.85}),o=nt(i,{rough:.85}),r=nt(Uf[t%Uf.length],{rough:.7}),a=nt(Of[t%Of.length],{rough:.9}),l=nt("#141414",{rough:.6}),c=new ue(new Zi(.105,18,14),r),d=new ue(new Zi(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ne;return n==="sit"?(h.add(V(j(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),V(j(.3,.47,.12,o,{r:.04}),0,.02,.36),V(j(.3,.05,.22,l,{r:.02}),0,0,.42),V(j(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),V(j(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),V(j(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),V(j(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),V(j(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),V(j(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),c.position.set(0,.49+.8,-.05)):(h.add(V(j(.13,.82,.15,o,{r:.05}),-.085,.03,0),V(j(.13,.82,.15,o,{r:.05}),.085,.03,0),V(j(.14,.05,.26,l,{r:.02}),-.085,0,.04),V(j(.14,.05,.26,l,{r:.02}),.085,0,.04),V(j(.4,.6,.23,s,{r:.08}),0,.82,0),V(j(.085,.58,.1,s,{r:.04}),-.245,.84,0),V(j(.085,.58,.1,s,{r:.04}),.245,.84,0),V(j(.08,.08,.08,r,{r:.03}),0,1.4,0)),c.position.set(0,1.56,0)),d.position.copy(c.position).add(new q(0,.012,-.012)),h.add(c,d),h}function h2(n){return[V(j(n,.04,.65,nt(Is,{rough:.55}),{r:.012}),0,.72,0),...Yi(n,.65,.72,nt(Sn),.06,.02),V(j(.56,.34,.025,nt(Sn,{rough:.3}),{r:.008}),0,.86,-.18),V(j(.2,.1,.12,nt(Sn),{r:.008}),0,.76,-.18)]}function qs(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(V(j(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const w0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=ln(V(j(n[0],.016,n[1],nt(t,{rough:1}),{r:.006}),0,0,0),V(j(n[0]-.24,.018,n[1]-.24,nt(cl(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=If(n,.95,t,n>2?3:2),i=V(j(.36,.36,.12,nt("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return If(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=nt(Is,{rough:.6});return ln(V(j(n,.04,.58,t,{r:.015}),0,.36,0),V(j(n-.16,.02,.44,nt(Sn,{rough:.5}),{r:.008}),0,.14,0),...Yi(n,.58,.36,nt(Sn,{rough:.5}),.07,.015),V(j(.24,.035,.17,nt("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),V(oe(.05,.04,.09,nt(hs,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new Ai({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return ln(V(j(n,.36,.4,nt(Bo,{rough:.6}),{r:.015}),0,.1,0),...Yi(n,.4,.1,nt(Sn),.08,.015),...qs(n,.3,.13,.2,3,nt(Sn)),V(j(t+.03,e+.03,.035,nt(Sn,{rough:.4}),{r:.008}),0,.72,-.15),V(j(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),V(j(.5,.07,.09,nt("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return ln(V(j(n,.36,.4,nt(Bo,{rough:.6}),{r:.015}),0,.1,0),...Yi(n,.4,.1,nt(Sn),.08,.015),...qs(n,.3,.13,.2,3,nt(Sn)))},sideboard({width:n=1.6}){return ln(...Yi(n,.42,.16,nt(Sn),.07,.015),V(j(n,.6,.42,nt(Is,{rough:.6}),{r:.015}),0,.16,0),...qs(n,.54,.19,.21,4,nt(Bo)),V(oe(.07,.05,.26,nt("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),V(j(.3,.05,.2,nt("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=nt("#b48d63",{rough:.55}),s=ln(V(j(n,.05,.95,i,{r:.02}),0,.71,0),...Yi(n,.95,.71,nt(Sn,{rough:.5}),.1,.028),V(oe(.16,.1,.07,nt(hs,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,c=r<o?o:t-o,d=za("#2b2e37");d.position.set(-n/2+n/c*(l+.5),0,a*(.95/2+.12)),d.rotation.y=a>0?Math.PI:0,s.add(d)}return s},island({width:n=2,stools:t=3}){const e=ln(V(j(n-.12,.88,.62,nt("#39424f",{rough:.7}),{r:.015}),0,0,-.04),V(j(n,.05,.86,nt("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(ln(V(oe(.16,.16,.012,nt(Sn,{rough:.4})),s,0,.62),V(oe(.015,.015,.64,nt(zo,{rough:.3,metal:.8}),10),s,0,.62),V(oe(.17,.15,.05,nt("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=nt("#e4e1da",{rough:.6}),i=nt("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=ln(V(j(n,.86,.6,e,{r:.008}),0,0,0),...qs(n,.78,.06,.3,s,i),V(j(n+.02,.04,.63,nt("#33363d",{rough:.35}),{r:.008}),0,.86,.005),V(j(.58,.012,.5,nt("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),V(j(.5,.012,.38,nt(zo,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),V(oe(.015,.015,.24,nt(zo,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(V(j(n,.72,.35,e,{r:.008}),0,1.48,-.125),...qs(n,.66,1.51,.05,s,i),V(j(.7,.1,.42,nt("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=nt("#c5c9d0",{rough:.35,metal:.5});return ln(V(j(.7,1.92,.68,n,{r:.025}),0,0,0),V(j(.66,.008,.005,nt("#7c8088"),{r:0}),0,1.25,.34),V(j(.02,.5,.03,nt("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),V(j(.02,.4,.03,nt("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=nt("#f1efea",{rough:1}),s=ln(V(j(n+.1,.26,2.1+.04,nt(Bo,{rough:.7}),{r:.03}),0,.04,0),V(j(n+.16,1.02,.1,nt(cl(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),V(j(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),V(j(n+.05,.13,2.1*.63,nt(t,{rough:1}),{r:.06}),0,.4,2.1*.17),V(j(n+.06,.05,.3,nt(cl(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=V(j(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return ln(V(j(.46,.44,.4,nt(Is,{rough:.6}),{r:.015}),0,.06,0),...Yi(.46,.4,.06,nt(Sn),.06,.014),V(j(.4,.006,.005,nt(Bo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=ln(...Yi(n,.45,.1,nt(Sn),.06,.015),V(j(n,.74,.45,nt(hs,{rough:.6}),{r:.015}),0,.1,0),V(oe(.09,.07,.18,nt("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(V(j(n-.06,.006,.005,nt("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=Fs(Math.round(n*1e3)),e=[nt("#3f7d52",{rough:.9}),nt("#4f9462",{rough:.9}),nt("#35694a",{rough:.9})],i=ln(V(oe(.17,.12,.3,nt("#d7d0c4",{rough:.8})),0,0,0),V(oe(.15,.15,.02,nt("#3a2c22",{rough:1})),0,.285,0),V(oe(.015,.02,n*.55,nt("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),c=t()*Math.PI*2,d=new ue(new Bu(.13+t()*.1,1),e[o%3]);d.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),d.scale.y=.75+t()*.3,i.add(d)}return i},vanity({width:n=1}){const t=new Ai({color:"#b9c7dc",roughness:.12,metalness:.9});return ln(V(j(n,.62,.48,nt(Is,{rough:.6}),{r:.012}),0,.2,0),...qs(n,.56,.23,.24,2,nt(Bo)),V(j(n+.03,.04,.5,nt(hs,{rough:.25}),{r:.012}),0,.82,0),V(oe(.19,.15,.1,nt(hs,{rough:.2})),0,.86,.02),V(oe(.012,.012,.2,nt(zo,{rough:.2,metal:.9}),10),0,.86,-.18),V(j(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return ln(V(j(1.7,.56,.78,nt(hs,{rough:.25}),{r:.1}),0,0,0),V(j(1.5,.02,.58,nt("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),V(oe(.014,.014,.2,nt(zo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=nt(hs,{rough:.25}),t=V(oe(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=V(oe(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,ln(V(j(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=za("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...h2(n),i];if(t){const o=Ha({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return ln(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?Ha({pose:n,look:t,shirt:e,pants:i}):ln(za("#2b2e37"),Ha({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return ln(V(j(n,t,.6,nt(hs,{rough:.6}),{r:.015}),0,0,0),...qs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),nt("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=Fs(Math.round(n*100+t*7)),i=nt(Is,{rough:.6}),s=ln(V(j(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(V(j(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(V(j(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let c=-n/2+.06;for(;c<n/2-.12;){const d=.03+e()*.04,h=.2+e()*.1;s.add(V(j(d,h,.2,nt(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),c+d/2,l+.03,0)),c+=d+.004,e()<.12&&(c+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=nt(hs,{rough:.45}),o=nt(Is,{rough:.5}),r=t/2,a=za("#2b2e37");return a.position.z=r-1,ln(V(j(n,1.08,.1,s,{r:.02}),0,0,r-.05),V(j(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),V(j(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),V(j(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),V(j(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),V(j(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),V(j(.5,.32,.025,nt(Sn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[V(Ha({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=nt("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return ln(V(j(n,e-.09,t,nt("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),V(j(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),V(j(n*.7,.04,.16,nt(zo,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),V(j(n+.016,.09,t+.016,nt("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=nt("#d9d4cb",{rough:.9}),a=nt(Is,{rough:.6}),l=new Ne;for(let f=0;f<i;f++){const g=t/2-o*(f+.5);l.add(V(j(n,s*f+s-.03,o,r,{r:0}),0,0,g)),l.add(V(j(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const c=nt(Sn,{rough:.5}),d=Math.atan2(e,t),h=Math.hypot(e,t),u=V(j(.04,.04,h,c,{r:.015}),n/2-.03,e/2+.9,0);u.rotation.x=d,l.add(u);for(const f of[.1,.5,.9])l.add(V(j(.025,.9,.025,c,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},bl=Object.keys(w0);function f2(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function p2(n){const t=new Ne;for(const e of n){const i=w0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=ws.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const Cc=n=>n==null?[]:Array.isArray(n)?n:[n],Rc=n=>n.split(".")[1]||"",m2=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),g2={s:1,sec:1,min:60,h:3600};function Ff(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function v2(n){const t=Ve(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,c=Object.keys(i).filter(p=>p.startsWith("automation.")),d=await Promise.all(c.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let h=null;if(d.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,g=p=>Cc(p).map(f).filter(Boolean),_=(p,m)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&f(p.entity_id)===m};for(const[p,m]of d){if(!m)continue;const b=Cc(m.actions??m.action).filter(T=>T&&T.enabled!==!1);for(const T of Cc(m.triggers??m.trigger)){if(!T||T.enabled===!1)continue;const M=T.trigger??T.platform;if(M==="state"&&String(T.to)==="on"||M==="device"&&T.type==="turned_on")for(const R of g(T.entity_id)){const z=b.findIndex(S=>_(S,R));if(z<0)continue;const E=Ff(T.for);let x=null;if(E)x={mode:"for",delay:E};else{const S=b.slice(0,z).filter(k=>k.delay!=null).reduce((k,O)=>k+(Ff(O.delay)??NaN),0);S>0&&(x={mode:"delay",delay:S})}x&&l.set(R,[...l.get(R)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const b=r(m),T=Rc(m),M=(S,k)=>b.find(O=>a(O)===S)||(i[k]?k:null),w={entity:m,autos:l.get(m)||[]},R=M("auto_off_at",`sensor.${T}_auto_off_at`);R&&(w.tplink={at:R,enabled:M("auto_off_enabled",`switch.${T}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${T}_turn_off_in`)});const z=b.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),E=(S,k)=>{let O=0;for(;O<S.length&&S[O]===k[O];)O++;return O},x=z.sort((S,k)=>E(Rc(k),T)-E(Rc(S),T))[0];x&&(w.countdown=x),(w.tplink||w.countdown||w.autos.length)&&e.set(p.id,w)}return e}function _2(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!m2(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),c=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(c)&&c>0?c*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],c=Number(l?.state)*(g2[l?.attributes?.unit_of_measurement]||1);if(c>0){const d=Date.parse(l.last_updated)+c*1e3,h=i.get(n.countdown),u=h&&h.since===s.last_changed?Math.max(h.total,c):c;i.set(n.countdown,{since:s.last_changed,total:u}),d>e&&o.push({ends:d,total:u,how:"Timer"})}}for(const l of n.autos){const c=t[l.automation];if(!c||c.state!=="on")continue;let d=null;if(l.mode==="for")d=Date.parse(s.last_changed)+l.delay*1e3;else if(c.attributes?.current>0){const h=Date.parse(c.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(d=h+l.delay*1e3)}d>e&&o.push({ends:d,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,c)=>l.ends-c.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function S0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function x2(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function Lc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function y2(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await v2(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),c=setInterval(()=>{const d=Ve()?.states;if(!d||!s.size)return;const h=new Map;for(const[u,f]of s){const g=_2(f,d,Date.now(),o);g&&h.set(u,g)}e?.(h)},i);return()=>{r=!0,clearInterval(c),clearInterval(l)}}const Ga=128,M2=.024;function b2(){const n=document.createElement("canvas");n.width=n.height=Ga;const t=n.getContext("2d"),e=new ss(n);e.colorSpace=xn;const i=new Yr(new Jo({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(M2),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=S0(r.left),c=r.left<60,d=`${l}|${Math.round(a*240)}|${c}`;if(d===s)return!1;s=d;const h=Ga/2;return t.clearRect(0,0,Ga,Ga),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=c?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const E0=1200,Zr=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",kf={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},yr=[[2200,new Yt("#ff9438")],[3e3,new Yt("#ffbd7a")],[4200,new Yt("#ffe2c2")],[6500,new Yt("#dfe9ff")]];function w2(n,t=new Yt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<yr.length-1;i++){const[s,o]=yr[i],[r,a]=yr[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(yr[yr.length-1][1])}function dl(n,t=new Yt){return n.color?t.set(n.color):w2(n.temp,t)}const fs="#23262e";function Pe(){return new Ai({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ho(n,t){const e=new h0(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function vn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Fl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const S2={ceiling(n,t){const e=n.y??t-.14;return{parts:[V(oe(.012,.012,t-e-.05,nt(fs),8),0,e+.05,0)],glow:[V(oe(.27,.27,.055,Pe(),40),0,e,0)],lights:[Ho(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new ue(new Zi(.17,32,20),Pe());return i.position.set(0,e,0),{parts:[V(oe(.006,.006,t-e-.15,nt(fs),6),0,e+.15,0),V(oe(.04,.05,.05,nt(fs,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Ho(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>V(oe(.055,.045,.1,Pe(),20),s,e-.05,0));return{parts:[V(j(.95,.03,.05,nt(fs,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Ho(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=oe(.14,.19,.3,Pe(),32);return{parts:[V(oe(.15,.16,.025,nt(fs,{rough:.4,metal:.5})),0,0,0),V(oe(.011,.011,1.3,nt(fs,{rough:.4,metal:.5}),8),0,.02,0)],glow:[V(t,0,1.28,0)],lights:[vn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[V(oe(.065,.075,.02,nt(fs,{rough:.4,metal:.5})),0,t,0),V(oe(.01,.01,.18,nt(fs,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[V(oe(.085,.125,.17,Pe(),28),0,t+.18,0)],lights:[vn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(vn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[V(j(e,.022,.022,Pe(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=nt("#c9a25a",{rough:.28,metal:.85}),s=Pe(),o=[V(oe(.008,.008,t-e-.12,i,8),0,e+.12,0),V(oe(.07,.03,.06,i,20),0,t-.06,0),V(new ue(new Zi(.075,24,16),i),0,e+.05,0),V(oe(.02,.05,.12,i,16),0,e-.1,0)],r=new ue(new Ii(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(V(r,0,e-.02,0));const a=[],l=6;for(let c=0;c<l;c++){const d=c/l*Math.PI*2,h=Math.cos(d)*.4,u=Math.sin(d)*.4,f=j(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-d,o.push(V(f,0,e+.03,0)),o.push(V(oe(.028,.02,.05,i,14),h,e+.03,u));const g=new ue(new Zi(.038,16,12),s);g.scale.y=1.35,a.push(V(g,h,e+.12,u))}for(let c=0;c<12;c++){const d=(c+.5)/12*Math.PI*2,h=new ue(new zu(.022),s);h.scale.y=1.8,a.push(V(h,Math.cos(d)*.4,e-.09,Math.sin(d)*.4))}return{parts:o,glow:a,lights:[vn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=nt("#b8925a",{rough:.35,metal:.75});return{parts:[V(j(.07,.16,.02,e,{r:.006}),0,t-.08,.11),V(j(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[V(oe(.05,.05,.2,Pe(),24),0,t-.1,.2)],lights:[vn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),vn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(vn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[V(j(e,.045,.04,nt("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[V(j(e-.02,.014,.012,Pe(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=nt("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[V(j(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let d=0;d<o;d++){const h=-i/2+i/o*(d+.5);r.push(V(oe(.008,.008,.05,s,8),h,e-.085,0)),r.push(V(oe(.035,.04,.12,s,18),h,e-.2,0)),a.push(V(oe(.03,.03,.006,Pe(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),c=[];for(let d=0;d<l;d++){const h=-i/2+i/l*(d+.5),u=Ho((n.intensity??18)/l,e-.22);u.position.x=h,u.target.position.x=h,d>0&&(u.castShadow=!1,u.userData.canShadow=!1),c.push(u)}return{parts:r,glow:a,lights:c,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(vn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[V(j(i,.02,.07,nt("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[V(j(i-.02,.008,.05,Pe(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(vn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[V(j(i,.1,.035,nt("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),V(j(i,.02,.16,nt("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[V(j(i-.04,.012,.012,Pe(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=nt("#2b2e33",{rough:.55,metal:.35});return{parts:[V(oe(.05,.06,.5,e,20),0,t,0),V(oe(.075,.075,.025,e,24),0,t+.58,0)],glow:[V(oe(.052,.052,.08,Pe(),20),0,t+.5,0)],lights:[vn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[V(oe(.065,.065,.012,nt("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[V(oe(.047,.047,.006,Pe(),24),0,e-.017,0)],lights:[Ho(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=nt("#b8925a",{rough:.3,metal:.8}),s=j(.02,.02,.14,i,{r:.006});return{parts:[V(j(.06,.08,.015,i,{r:.006}),0,t-.04,.11),V(s,0,t-.01,.18),V(j(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[V(j(e-.04,.006,.03,Pe(),{r:.002}),0,t-.021,.255)],lights:[vn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[V(j(.12,.07,.015,nt("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[V(j(.09,.012,.01,Pe(),{r:.003}),0,t-.026,.118)],lights:[vn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[V(oe(.075,.075,.012,nt("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[V(oe(.055,.055,.014,Pe(),24),0,t+.001,0)],lights:[vn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=nt("#1f2125",{rough:.5,metal:.4}),i=oe(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[V(j(.06,.16,.02,e,{r:.006}),0,t-.08,.11),V(j(.03,.03,.1,e,{r:.006}),0,t+.02,.16),V(j(.17,.02,.17,e,{r:.004}),0,t-.3,.27),V(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>V(j(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[V(j(.13,.22,.13,Pe(),{r:.01}),0,t-.27,.27)],lights:[vn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=nt("#1d1f24",{rough:.5}),s=[V(oe(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Pe(),a=[0,.18,.08,.26,.12];return a.forEach((l,c)=>{const d=c/a.length*Math.PI*2,h=c===0?0:.17,u=Math.cos(d)*h,f=Math.sin(d)*h,g=e+.15-l;s.push(V(oe(.004,.004,t-g-.07,i,6),u,g+.07,f)),o.push(V(new ue(new Zi(.075,24,16),r),u,g,f))}),{parts:s,glow:o,lights:[vn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new ue(new Ii(i,.022,12,96),Pe());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(V(oe(.003,.003,t-e,nt("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[V(s,0,e,0)],lights:[vn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=nt("#2a2c30",{rough:.45,metal:.5}),i=new Ne;i.add(V(j(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(V(j(.2,.13,.01,Pe(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=Ho(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[V(j(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=nt("#eceef0",{rough:.35}),i=nt("#18191d",{rough:.6}),s=new ue(new Ii(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ue(new Ii(.045,.008,8,40),Pe());return{parts:[V(j(.24,.36,.1,e,{r:.03}),0,t-.18,.16),V(j(.19,.3,.004,i,{r:.02}),0,t-.15,.211),V(s,.17,t-.06,.16),V(j(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[V(o,0,t+.02,.215)],lights:[vn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return A2(n);const t=nt(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=nt("#1b2633",{rough:.08,metal:.4}),i=nt("#141518",{rough:.8}),s=nt("#b9bdc3",{rough:.3,metal:.85}),o=[V(j(1.86,.5,4.6,t,{r:.16}),0,.2,0),V(j(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),V(j(1.5,.06,2,t,{r:.03}),0,1.11,-.3),V(j(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),V(j(1.66,.12,.04,nt("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),V(j(1.66,.06,.04,nt("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const c of[-1,1]){const d=oe(.34,.34,.24,i,28);d.geometry.translate(0,-.12,0),d.rotation.z=Math.PI/2,o.push(V(d,l*.82,.34,c*1.45));const h=oe(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(V(h,l*.95,.34,c*1.45))}o.push(V(j(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=j(.02,.09,.14,Pe(),{r:.01}),a=j(1.2,.015,.02,Pe(),{r:.006});return{parts:o,glow:[V(r,-.935,.66,-1.5),V(a,0,.74,.7)],lights:[vn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=nt(n.color||"#d8cbb8",{rough:.95}),o=oe(.014,.014,e+.2,nt("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=c=>{const d=new Ne,h=8,u=e/2/h;for(let f=0;f<h;f++){const g=(f+.5)*u*-c;d.add(V(j(u*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return d.position.x=c*e/2,d.userData.anim=!0,d},a=r(-1),l=r(1);return{parts:[V(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:c=>{const d=1-.82*c;a.scale.x=d,l.scale.x=d},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=nt("#e6e4df",{rough:.5}),o=nt("#d9d7d1",{rough:.55}),r=.06,a=n.outside===!1?.2:-.2,l=n.outside===!1?.21:-.21,c=Math.max(1,Math.round(i/r)),d=new Ne;d.position.set(0,e-.18,a),d.userData.anim=!0;for(let f=0;f<c;f++)d.add(V(j(t,r-.008,.02,o,{r:.006}),0,-(f+1)*r,0));const h=new Ne;h.add(V(j(t,.035,.03,s,{r:.008}),0,0,0)),h.position.set(0,e-.18-i-.035,a),h.userData.anim=!0;const u=new Ne;return u.add(d,h),{parts:[V(j(t+.08,.18,.22,s,{r:.02}),0,e-.18,l),V(j(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,a),V(j(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,a),u],glow:[],lights:[],cover:f=>{const g=Math.max(1e-4,1-f);d.scale.y=g,h.position.y=e-.18-c*r*g-.035},hit:[t+.2,i+.2,.9,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[V(j(.085,.125,.012,nt("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[V(j(.032,.062,.014,Pe(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=nt("#3a3d44",{rough:.6});return{parts:[V(j(.075,.12,.012,nt("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),V(j(.03,.028,.004,e,{r:.003}),0,t+.014,.118),V(j(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[V(j(.012,.012,.006,Pe(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=nt("#9aa0a8",{rough:.35,metal:.7}),s=new Ne;for(let o=0;o<4;o++){const r=V(j(.62,.012,.13,nt("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ne;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[V(oe(.012,.012,t-e-.12,i,8),0,e+.12,0),V(oe(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[V(new ue(new Zi(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Pe()),0,e+.04,0)],lights:n.hasLight===!1?[]:[vn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=nt("#1c1e22",{rough:.55}),o=nt("#2c3036",{rough:.45,metal:.3}),r=(_,p,m,b,T)=>{const M=new ue(_,p);return M.position.set(m,b,T),M},a=(_,p,m,b=o)=>r(new Ii(_,p,6,48),b,0,e,m),l=r(new Un(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=Ei;const c=_=>Array.from({length:8},(p,m)=>{const b=r(new Un(.0025,.0025,i*2-.01,4),o,0,e,_);return b.rotation.z=m*Math.PI/8,b}),d=r(new Un(.065,.075,.07,28),s,0,e,-.085);d.rotation.x=Math.PI/2;const h=r(new Un(.035,.035,.008,24),nt("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const u=new Ne;for(let _=0;_<3;_++){const p=new Ne;p.add(V(j(.12,.075,.006,nt("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,u.add(p)}u.position.set(0,e,.012);const f=_=>V(j(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),g=_=>{const p=r(new Un(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[V(j(.38,.035,.2,s,{r:.016}),0,t,-.01),V(oe(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),l,d,h,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...c(.055),a(i,.008,-.055),a(.11,.003,-.055),...c(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=nt(fs,{rough:.5,metal:.3}),e=new Ne;for(let i=0;i<3;i++){const s=new Ne;s.add(V(j(.16,.06,.01,nt("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[V(oe(.16,.18,.03,t,24),0,0,0),V(oe(.015,.015,.97,t,8),0,.03,0),V(oe(.07,.07,.12,t,20),0,1,0),V(new ue(new Ii(.2,.008,6,40),t),0,1.05,.09),e],glow:[V(j(.02,.02,.01,Pe()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new Ai({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Hl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[V(j(e+.03,e*.58,.04,nt("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[V(j(.3,.02,.18,nt("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),V(j(.06,.03,.03,nt("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[V(j(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[vn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[V(j(e,.065,.12,nt("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),V(j(e-.04,.045,.004,nt("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[V(j(.05,.008,.004,Pe(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=nt("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[V(oe(.11,.12,.02,e,20),0,0,0),V(oe(.012,.012,t-.1,e,8),0,.02,0)],V(j(.14,.2,.13,e,{r:.015}),0,t-.1,0),V(oe(.045,.045,.006,nt("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),V(oe(.018,.018,.006,nt("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[V(j(.012,.012,.004,Pe()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Bf(n,"#9cc8ff")},fridge(){const n=nt("#c5c9d0",{rough:.35,metal:.5}),t=nt("#70747c",{metal:.7,rough:.3});return{parts:[V(j(.7,1.92,.68,n,{r:.025}),0,0,0),V(j(.66,.008,.005,nt("#7c8088"),{r:0}),0,1.25,.34),V(j(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),V(j(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[V(j(.06,.02,.006,Pe(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Bf(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[V(j(.07,.05,.025,nt("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[V(j(.012,.012,.004,Pe(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=nt("#eef0f2",{rough:.45}),t=new ue(new Nl(.5,40),new Ai({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[V(oe(.045,.05,.024,n),0,0,0),t],glow:[V(oe(.012,.012,.004,Pe(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=nt("#eceef0",{rough:.4}),i=nt("#b9bec6",{rough:.6});return{parts:[V(j(.1,.13,.045,e,{r:.012}),0,t-.065,.13),V(j(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[V(j(.016,.016,.006,Pe(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[V(j(.11,.11,.03,nt("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),V(j(.075,.045,.003,nt("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[V(j(.06,.012,.004,Pe(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=nt(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=nt("#c8a050",{rough:.28,metal:.9}),r=nt(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(m,b,T,M=20)=>{const w=new ue(new Un(m,m,b,M),T);return w.rotation.z=Math.PI/2,w},l=a(.03,.9,s);l.position.set(0,t,i);const c=a(.07,.16,o,24);c.position.set(0,t,i);const d=a(.05,.04,o,6);d.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const u=new ue(new Un(.018,.018,.07,12),o);u.position.set(0,t+.1,i);const f=new Ne;f.position.set(0,t+.14,i);const g=new ue(new Un(.036,.036,.035,20),r),_=j(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=j(.12,.045,.075,nt("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(g,_,p),f.userData.anim=!0,{parts:[l,d,h,c,u,f],glow:[V(oe(.014,.014,.006,Pe(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:m=>{f.rotation.y=-(1-m)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=n.outside?-1:1,i=nt("#e9ebee",{rough:.45}),s=nt("#2b2e35",{rough:.7}),o=Pe();return{parts:[V(j(.34,.38,.12,i,{r:.04}),0,t-.19,e*.17),V(j(.24,.15,.012,s,{r:.012}),0,t-.15,e*.232)],glow:[V(j(.28,.09,.08,o,{r:.03}),0,t+.09,e*.18)],lights:[],hit:[.7,.7,.8,t],strobe:!0}},bike(){const n=nt("#2b3038",{rough:.35,metal:.6}),t=nt("#15171b",{rough:.8}),e=nt("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(R,z,E=.022,x=n)=>{const S=new q(0,R[0],R[1]),k=new q(0,z[0],z[1]),O=new ue(new Un(E,E,S.distanceTo(k),12),x);return O.position.copy(S).add(k).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new q(0,1,0),k.clone().sub(S).normalize()),O},a=R=>{const z=[],E=new ue(new Ii(i,.03,10,48),t),x=new ue(new Ii(i-.035,.011,8,48),e);for(const k of[E,x])k.rotation.y=Math.PI/2,k.position.set(0,s,R),z.push(k);for(let k=0;k<8;k++){const O=new ue(new Un(.003,.003,(i-.04)*2,4),e);O.rotation.x=k*Math.PI/8,O.position.set(0,s,R),z.push(O)}const S=new ue(new Un(.03,.03,.1,16),e);return S.rotation.z=Math.PI/2,S.position.set(0,s,R),z.push(S),z},l=[.3,-.05],c=[.8,-.2],d=[.9,.4],h=[.7,.46],u=new ue(new Un(.075,.075,.07,24),nt("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-o);const f=new ue(new Un(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);g.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],m=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new ue(new ti(.09,.4,.085),nt("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const T=new ue(new ti(.094,.16,.012),Pe());T.rotation.x=_,T.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const M=V(j(.15,.05,.26,t,{r:.02}),0,.93,-.28),w=new ue(new Un(.014,.014,.62,12),t);return w.rotation.z=Math.PI/2,w.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),u,f,g,b,M,w,r(l,h,.03),r(l,c,.024),r(c,d,.022),r(h,d,.03),r(l,[s,-o],.015),r([c[0]-.03,c[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(c,[.93,-.25],.014,e),r(d,[1.02,.34],.016)],glow:[T],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[V(j(t,t,t,nt("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[V(j(.03,.03,.006,Pe()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Bf(n,t){const o=nt("#eef0f2",{rough:.45}),r=nt("#b9bec7",{rough:.25,metal:.8}),a=nt("#2a2e36",{rough:.5}),l=new Ne,c=new Ai({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),d=V(new ue(new Nl(.14,32),c),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=V(j(.025,.1,.01,nt("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Ne;g.add(f),g.rotation.z=u*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const h=new ue(new Ii(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[V(j(.6,.85,.6,o,{r:.03}),0,0,0),V(j(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),V(oe(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[d,V(j(.03,.012,.006,Pe(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Mr=null;function E2(){if(Mr)return Mr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),Mr=new ss(n),Mr.userData.shared=!0,Mr}const zf=new Yt,Va={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class T2{constructor(t,e){this.cfg=t,this.id=t.id;const i=S2[t.type](t,e);this.group=new Ne,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=ws.degToRad(t.rot||0),this.model=new Ne,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Yr(new Jo({map:E2(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Va[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Va[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Va[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Va[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ue(new ti(s,o,r),new xi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Yt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=E0,t={...t,value:o,on:o!=null,color:kf[Zr(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,dl(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=kf[Zr(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=b2(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(zf.set("#5b6b93")),s.color.copy(zf.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function A2(n){const t=nt(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=nt("#141c26",{rough:.06,metal:.45}),i=nt("#121316",{rough:.85}),s=nt("#2a2c31",{rough:.6}),o=nt("#c3c7cd",{rough:.28,metal:.85}),r=[V(j(1.96,.2,4.7,s,{r:.06}),0,.26,0),V(j(1.94,.62,4.74,t,{r:.12}),0,.42,0),V(j(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),V(j(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),V(j(1.86,.05,1.55,t,{r:.03}),0,1,1.55),V(j(1.86,.08,.05,nt("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),V(j(1.3,.22,.04,i,{r:.03}),0,.6,2.37),V(j(1.8,.07,.04,nt("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const c of[-1,1]){r.push(V(j(.04,.04,2.4,o,{r:.015}),c*.78,1.66,-.32)),r.push(V(j(.1,.08,.22,t,{r:.02}),c*1.02,1.08,.95));for(const d of[-1,1]){const h=oe(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(V(h,c*.86,.4,d*1.5));const u=oe(.27,.27,.02,o,22);u.geometry.translate(0,-.01,0),u.rotation.z=Math.PI/2,r.push(V(u,c*1.01,.4,d*1.5)),r.push(V(j(.06,.12,1.02,s,{r:.03}),c*.99,.78,d*1.5))}}const a=j(.02,.09,.14,Pe(),{r:.01}),l=j(1.4,.015,.02,Pe(),{r:.006});return{parts:r,glow:[V(a,-.985,.9,-1.6),V(l,0,1.04,.85)],lights:[vn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Hf=new ki,$a=new q;class T0 extends Nv{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Be(t,3)),this.setAttribute("uv",new Be(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Wd(e,6,1);return this.setAttribute("instanceStart",new ts(i,3,0)),this.setAttribute("instanceEnd",new ts(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Wd(e,6,1);return this.setAttribute("instanceColorStart",new ts(i,3,0)),this.setAttribute("instanceColorEnd",new ts(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new yv(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Hf.setFromBufferAttribute(e),this.boundingBox.union(Hf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)$a.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared($a)),$a.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared($a));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Xt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new le},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};si.line={uniforms:lo.merge([Xt.common,Xt.fog,Xt.line]),vertexShader:`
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
		`};class A0 extends wn{constructor(t){super({type:"LineMaterial",uniforms:lo.clone(si.line.uniforms),vertexShader:si.line.vertexShader,fragmentShader:si.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Pc=new sn,Gf=new q,Vf=new q,In=new sn,Nn=new sn,Xi=new sn,Dc=new q,Ic=new en,On=new Gv,$f=new q,Wa=new ki,Xa=new fo,qi=new sn;let ji,io;function Wf(n,t,e){return qi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),qi.multiplyScalar(1/qi.w),qi.x=io/e.width,qi.y=io/e.height,qi.applyMatrix4(n.projectionMatrixInverse),qi.multiplyScalar(1/qi.w),Math.abs(Math.max(qi.x,qi.y))}function C2(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){On.start.fromBufferAttribute(s,a),On.end.fromBufferAttribute(o,a),On.applyMatrix4(e);const c=new q,d=new q;ji.distanceSqToSegment(On.start,On.end,d,c),d.distanceTo(c)<io*.5&&t.push({point:d,pointOnLine:c,distance:ji.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function R2(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),h=-t.near;ji.at(1,Xi),Xi.w=1,Xi.applyMatrix4(t.matrixWorldInverse),Xi.applyMatrix4(i),Xi.multiplyScalar(1/Xi.w),Xi.x*=o.x/2,Xi.y*=o.y/2,Xi.z=0,Dc.copy(Xi),Ic.multiplyMatrices(t.matrixWorldInverse,r);for(let u=0,f=d;u<f;u++){if(In.fromBufferAttribute(l,u),Nn.fromBufferAttribute(c,u),In.w=1,Nn.w=1,In.applyMatrix4(Ic),Nn.applyMatrix4(Ic),In.z>h&&Nn.z>h)continue;if(In.z>h){const T=In.z-Nn.z,M=(In.z-h)/T;In.lerp(Nn,M)}else if(Nn.z>h){const T=Nn.z-In.z,M=(Nn.z-h)/T;Nn.lerp(In,M)}In.applyMatrix4(i),Nn.applyMatrix4(i),In.multiplyScalar(1/In.w),Nn.multiplyScalar(1/Nn.w),In.x*=o.x/2,In.y*=o.y/2,Nn.x*=o.x/2,Nn.y*=o.y/2,On.start.copy(In),On.start.z=0,On.end.copy(Nn),On.end.z=0;const _=On.closestPointToPointParameter(Dc,!0);On.at(_,$f);const p=ws.lerp(In.z,Nn.z,_),m=p>=-1&&p<=1,b=Dc.distanceTo($f)<io*.5;if(m&&b){On.start.fromBufferAttribute(l,u),On.end.fromBufferAttribute(c,u),On.start.applyMatrix4(r),On.end.applyMatrix4(r);const T=new q,M=new q;ji.distanceSqToSegment(On.start,On.end,M,T),e.push({point:M,pointOnLine:T,distance:ji.origin.distanceTo(M),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Xf extends ue{constructor(t=new T0,e=new A0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)Gf.fromBufferAttribute(e,r),Vf.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Gf.distanceTo(Vf);const o=new Wd(s,2,1);return t.setAttribute("instanceDistanceStart",new ts(o,1,0)),t.setAttribute("instanceDistanceEnd",new ts(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ji=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;io=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),Xa.copy(a.boundingSphere).applyMatrix4(r);let c;if(i)c=io*.5;else{const h=Math.max(s.near,Xa.distanceToPoint(ji.origin));c=Wf(s,h,l.resolution)}if(Xa.radius+=c,ji.intersectsSphere(Xa)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Wa.copy(a.boundingBox).applyMatrix4(r);let d;if(i)d=io*.5;else{const h=Math.max(s.near,Wa.distanceToPoint(ji.origin));d=Wf(s,h,l.resolution)}Wa.expandByScalar(d),ji.intersectsBox(Wa)!==!1&&(i?C2(this,e):R2(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Pc),this.material.uniforms.resolution.value.set(Pc.z,Pc.w))}}const Jn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Nc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},L2={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},C0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},qa=72,P2=2.5,qf=.02;class D2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ne,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=C0[t.wall];const e=new Ne;e.position.z=.1+.105;const i=nt("#f3f4f6",{rough:.35});this.led=new Ai({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=j(.8,.012,.075,nt("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ne,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new ss(this.canvas),this.tex.colorSpace=xn;const s=nt("#fbfbfc",{rough:.18}),o=nt("#d9dce1",{rough:.5}),r=[];for(let c=0;c<7;c++)r.push(V(j(.84,.004,.008,o,{r:0}),0,.145,-.075+c*.022));this.screen=new ue(new Bi(.1,.0375),new xi({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(V(j(.94,.29,.21,i,{r:.05}),0,-.145,0),V(j(.9,.2,.012,s,{r:.006}),0,-.075,.104),V(j(.82,.03,.09,nt("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),V(j(.94,.006,.012,nt("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,V(j(.115,.05,.004,nt("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),V(this.screen,.3,.005,.1135),V(j(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Fl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new T0;if(l.setPositions(new Float32Array(qa*6)),l.setColors(new Float32Array(qa*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(_l),this.flowCol.setUsage(_l),this.flow=new Xf(l,new A0({linewidth:2.4,vertexColors:!0,blending:fl,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=qf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let c=1;c<4;c++){const d=new Ne;d.rotation.y=c*Math.PI/2;const h=new Xf(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,d.add(h),this.group.add(d),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=qf-(t.y+this.flow.position.y),this.seeds=Array.from({length:qa},(c,d)=>({phase:d*.618034%1,u:d*.381966%1*2-1,speed:.8+d*.7548%1*.5,wobble:d*2.399%(Math.PI*2)})),this.hit=new ue(new ti(1.2,.6,.6),new xi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Yt(Jn.cool),this.goalColor=this.color.clone(),this.speed=Nc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=nt("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(V(j(.64,.035,.64,s,{r:.012}),0,-.035,0),V(j(.38,.004,.38,o,{r:.004}),0,-.038,0),V(this.screen,.2,-.039,.2),V(j(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=j(.46,.006,.05,r,{r:.004}),c=new Ne;c.rotation.y=a*Math.PI/2,c.add(V(l,0,-.04,.25)),e.add(c)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(V(j(1.2,.02,.16,s,{r:.006}),0,-.02,0),V(j(1.12,.004,.1,r,{r:.002}),0,-.022,0),V(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(V(j(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(V(j(.52,1.76,.3,i,{r:.05}),0,0,0),V(j(.48,1.3,.012,s,{r:.01}),0,.08,.15),V(j(.42,.2,.012,r,{r:.01}),0,1.42,.152),V(this.screen,0,1.2,.158),V(j(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Yt(Jn[t.mode]||Jn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Jn[t.mode]||Jn.cool),this.speed=Nc[t.fan]??Nc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:L2[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=ws.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=ws.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,c=(d,h,u,f)=>{const g=P2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+d.wobble+h*5)*.035*h,m=-s*g-.35*h*h,b=Math.max(0,this.floorY-m);u[f]=d.u*(_+b*.5)+p,u[f+1]=m+b,u[f+2]=o*g+b*.6};for(let d=0;d<qa;d++){const h=this.seeds[d],u=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,u-.085);c(h,u,t.array,d*6),c(h,f,t.array,d*6+3);const g=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[d*6]=r*g,e.array[d*6+1]=a*g,e.array[d*6+2]=l*g,e.array[d*6+3]=r*g*.1,e.array[d*6+4]=a*g*.1,e.array[d*6+5]=l*g*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class I2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ne,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=C0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new ss(this.canvas),this.tex.colorSpace=xn;const e=new Ne;e.position.z=.11,this.led=new Ai({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(V(j(.11,.14,.022,nt("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),V(new ue(new Bi(.084,.105),new xi({map:this.tex,toneMapped:!1})),0,.008,.0125),V(j(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Fl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ue(new ti(.45,.45,.4),new xi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Yt(Jn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Yt(Jn[t.mode]||Jn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Jn[t.mode]||Jn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const N2=n=>n.type==="thermostat"?new I2(n):new D2(n),wl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Vn=.04,U2=1/0,O2=.45,Yf=.6;function Kf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const c=l*t;let d=0;for(let h=0;h<=i&&h<t;h++)d+=o[c+h];for(let h=0;h<t;h++)r[c+h]=d/s,h+i+1<t&&(d+=o[c+h+i+1]),h-i>=0&&(d-=o[c+h-i])}for(let l=0;l<t;l++){let c=0;for(let d=0;d<=i&&d<e;d++)c+=r[d*t+l];for(let d=0;d<e;d++)o[d*t+l]=c/s,d+i+1<e&&(c+=r[(d+i+1)*t+l]),d-i>=0&&(c-=r[(d-i)*t+l])}}return o}const Zf=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function F2(n,t,e){const i=new Ne,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,c=Math.max(1,Math.ceil((a-o)/Vn)),d=Math.max(1,Math.ceil((l-r)/Vn)),h=n.roomParts.filter(w=>w.level===e.id),u=[...new Set(h.map(w=>w.id))],f=new Int16Array(c*d).fill(-1);for(const w of h){const R=u.indexOf(w.id),z=Math.max(0,Math.floor((w.x-o)/Vn)),E=Math.min(c,Math.ceil((w.x+w.w-o)/Vn)),x=Math.max(0,Math.floor((w.z-r)/Vn)),S=Math.min(d,Math.ceil((w.z+w.d-r)/Vn));for(let k=x;k<S;k++)f.fill(R,k*c+z,k*c+E)}const g=new Set(t.flatMap(w=>w.members)),_=n.lights.filter(w=>w.level===e.id&&!w.plate&&(g.has(w.id)||!w.dumb&&!w.device));if(!_.length)return{group:i,meshes:s};const p=_.map(w=>u.indexOf(w.room)),m=u.map((w,R)=>_.map((z,E)=>E).filter(z=>p[z]===R)),b=new Int16Array(c*d).fill(-1),T=new Float32Array(c*d).fill(1/0);for(let w=0;w<d;w++){const R=r+(w+.5)*Vn;for(let z=0;z<c;z++){const E=f[w*c+z];if(E<0)continue;const x=o+(z+.5)*Vn;let S=1/0,k=-1;for(const O of m[E]){const G=x-_[O].pos[0],H=R-_[O].pos[1],U=G*G+H*H;U<S&&(S=U,k=O)}b[w*c+z]=k,T[w*c+z]=Math.sqrt(S)}}const M=Math.max(1,Math.round(O2/Vn));return t.forEach((w,R)=>{const z=new Set(_.map((X,J)=>w.members.includes(X.id)?J:-1).filter(X=>X>=0));if(!z.size)return;const E=new Set([...z].map(X=>u.indexOf(_[X].room)));let x=0;const S=[...z];for(let X=0;X<S.length;X++)for(let J=X+1;J<S.length;J++)x=Math.max(x,Math.hypot(_[S[X]].pos[0]-_[S[J]].pos[0],_[S[X]].pos[1]-_[S[J]].pos[1]));const k=Math.max(Yf+.3,Math.min(U2,1.05*x/2)),O=new Float32Array(c*d);for(let X=0;X<c*d;X++)z.has(b[X])&&T[X]<k&&E.has(f[X])&&(O[X]=1);for(const X of z){const[J,Rt]=_[X].pos,qt=Math.ceil(Yf/Vn),ht=Math.round((J-o)/Vn),Jt=Math.round((Rt-r)/Vn);for(let he=Math.max(0,Jt-qt);he<Math.min(d,Jt+qt+1);he++)for(let fe=Math.max(0,ht-qt);fe<Math.min(c,ht+qt+1);fe++)(fe-ht)**2+(he-Jt)**2<=qt*qt&&E.has(f[he*c+fe])&&(O[he*c+fe]=1)}const G=new Float32Array(c*d);for(let X=0;X<c*d;X++)E.has(f[X])&&(G[X]=1);const H=Kf(O,c,d,M),U=Kf(G,c,d,M),B=new Float32Array(c*d);for(let X=0;X<c*d;X++)B[X]=G[X]&&U[X]>.001?H[X]/U[X]:0;const A=document.createElement("canvas");A.width=c,A.height=d;const F=A.getContext("2d"),y=F.createImageData(c,d),P=new Yt(w.color||wl[R%wl.length]),[L,Y,Q]=[P.r*255,P.g*255,P.b*255];for(let X=0;X<c*d;X++){const J=B[X],Rt=Zf(.4,.5,J),qt=Rt*(1-Zf(.5,.62,J)),ht=Rt*.32+qt*.68;y.data[X*4]=L,y.data[X*4+1]=Y,y.data[X*4+2]=Q,y.data[X*4+3]=Math.round(ht*255)}F.putImageData(y,0,0);const ot=new ss(A);ot.colorSpace=xn;const Mt=new ue(new Bi(c*Vn,d*Vn),new xi({map:ot,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Mt.rotation.x=-Math.PI/2,Mt.position.set(o+c*Vn/2,.008+(t.length-R)*.002,r+d*Vn/2),Mt.renderOrder=2+t.length-R;const Lt=new Uint8Array(c*d);for(let X=0;X<c*d;X++)Lt[X]=B[X]>.45?1:0;Mt.userData={kind:"zone",id:w.id,level:0,goal:0,mask:Lt,W:c,H:d},i.add(Mt),s.set(w.id,Mt)}),{group:i,meshes:s}}const k2=4;function B2(){const n=new Ai({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new ue(new ku(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new ue(new Zi(.12,20,14),n);e.position.y=1.08+.12;const i=new Ne;i.add(t,e);const s=new ue(new Hu(.22,.3,40),new xi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:Ei}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ne;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function z2(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(c=>c.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,c,d)=>l.find(h=>c>=h.x&&c<=h.x+h.w&&d>=h.z&&d<=h.z+h.d);for(const l of n.lights.filter(c=>c.type==="presence")){const c=B2();t(l.level)?.add(c.g),e.set(l.id,{cfg:l,...c,state:null,level:0,goal:0,clock:0,target:new q,lying:!1})}function a(l,c){const{cfg:d}=l,h=s(d.room);if(c.inBed){const p=i.filter(m=>r(h,m.pos[0],m.pos[1])).sort((m,b)=>Math.hypot(m.pos[0]-d.pos[0],m.pos[1]-d.pos[1])-Math.hypot(b.pos[0]-d.pos[0],b.pos[1]-d.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ws.degToRad(p.rot||0),!0}l.lying=!1;const u=ws.degToRad(d.rot||0);let f,g;if(Number.isFinite(c.distance)&&c.distance>0)f=d.pos[0]+Math.sin(u)*c.distance,g=d.pos[1]+Math.cos(u)*c.distance;else{const p=h[0];f=p?p.x+p.w/2:d.pos[0],g=p?p.z+p.d/2:d.pos[1]}let _=null;for(const p of h){const m=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),T=Math.hypot(m-f,b-g);(!_||T<_.d)&&(_={d:T,cx:m,cz:b})}return _&&(f=_.cx,g=_.cz),l.target.set(f,0,g),l.yaw=Math.atan2(d.pos[0]-f,d.pos[1]-g),!0}return{figures:e,set(l,c){const d=e.get(l);if(!d)return;d.state=c;const h=!o.has(d.cfg.room)&&!!(c&&(c.present||c.inBed))&&a(d,c);d.goal=h?1:0,h&&d.level<.01&&d.g.position.copy(d.target)},update(l){let c=!1;for(const d of e.values()){const h=1-Math.exp(-l*k2);if(Math.abs(d.goal-d.level)>.003?(d.level+=(d.goal-d.level)*h,c=!0):d.level=d.goal,d.g.visible=d.level>.01,!d.g.visible)continue;d.mat.opacity=.85*d.level,d.ring.material.opacity=(d.lying?0:.55)*d.level;const u=d.target.clone().sub(d.g.position);u.length()>.005&&(d.g.position.addScaledVector(u,1-Math.exp(-l*3)),c=!0),d.g.rotation.y=d.yaw||0,d.person.rotation.x=d.lying?-Math.PI/2:0,d.person.position.set(0,d.lying?.18:0,d.lying?.66:0),d.state?.moving&&!d.lying?(d.clock+=l,d.person.rotation.z=Math.sin(d.clock*3.2)*.06,d.person.position.y=Math.abs(Math.sin(d.clock*3.2))*.03,c=!0):d.person.rotation.z=0}return c}}}const H2=24,G2=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,ps=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new Yt(t)]);function V2(n,t){for(let e=1;e<ps.length;e++)if(n<=ps[e][0])return t.copy(ps[e-1][1]).lerp(ps[e][1],(n-ps[e-1][0])/(ps[e][0]-ps[e-1][0]));return t.copy(ps[ps.length-1][1])}let Ys=null;function $2(){if(Ys)return Ys;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const c of[-256,0,256]){const d=t.createRadialGradient(s+l,o+c,0,s+l,o+c,r);d.addColorStop(0,`rgba(255,255,255,${a})`),d.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=d,t.fillRect(s+l-r,o+c-r,r*2,r*2)}}return Ys=new ss(n),Ys.wrapS=Ys.wrapT=Vr,Ys.userData.shared=!0,Ys}let br=null;function W2(){if(br)return br;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),br=new ss(n),br.userData.shared=!0,br}const X2=[.55,1.2,1.85],jf=()=>{};function q2(n,t,{low:e=()=>!1}={}){const i=new Map,s=new Yt;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(b=>b.id===r.room);if(!a.length)continue;const l=n.levels.find(b=>b.id===r.level)?.wallHeight??2.6,c=new Ne;c.name=`air:${r.id}`,c.visible=!1;const d=[];for(const b of a)X2.forEach((T,M)=>{const w=$2().clone();w.repeat.set(b.w/2.2,b.d/2.2),w.userData.shared=!1;const R=new ue(new Bi(b.w-.1,b.d-.1),new xi({map:w,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));R.rotation.x=-Math.PI/2,R.position.set(b.x+b.w/2,T*(l/2.6),b.z+b.d/2),R.raycast=jf,R.renderOrder=4,c.add(R),d.push({m:R,tex:w,vx:(M%2?-1:1)*(.012+.006*M),vz:M%2?.008:-.01})});const h=a.reduce((b,T)=>b+T.w*T.d,0),u=Math.min(260,Math.round(h*10)),f=new Float32Array(u*3),g=[];for(let b=0;b<u;b++){const T=a[Math.floor(Math.random()*a.length)],M={x:T.x+.1+Math.random()*(T.w-.2),z:T.z+.1+Math.random()*(T.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};g.push(M),f.set([M.x,M.y,M.z],b*3)}const _=new cn;_.setAttribute("position",new Xn(f,3).setUsage(_l));const p=new r0({map:W2(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),m=new _v(_,p);m.raycast=jf,m.frustumCulled=!1,m.renderOrder=4,c.add(m),t(r.level)?.add(c),i.set(r.id,{g:c,layers:d,motes:m,geo:_,pos:f,seeds:g,N:u,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;V2(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=G2(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const c=Math.abs(l.shown-l.goal)>.005;if(c&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),c&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const d of l.layers)d.tex.offset.x+=d.vx*r,d.tex.offset.y+=d.vz*r;for(let d=0;d<l.N;d++){const h=l.seeds[d];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[d*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[d*3+1]=h.y,l.pos[d*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const R0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],Y2=n=>R0.some(t=>n[t]),K2=n=>n.userData?.live===!0;function L0(n){return!K2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function Z2(n){return L0(n)?["bake",n.type,...R0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Uc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(u,f)=>{for(let g=u;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&o.push(u)});const r=new Map,a=[],l=[],c=new en;for(const u of o){if(t(u)||e(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const g=u.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),c.copy(f.matrixWorld).invert().multiply(u.matrixWorld),_.applyMatrix4(c);const p=c.determinant()<0,m=_.attributes.position.count,b=[].concat(u.material),T=Array.isArray(u.material)&&_.groups.length?_.groups:[{start:0,count:m,materialIndex:0}];let M=!1;for(const w of T){const R=b[w.materialIndex];if(!R)continue;const z=Math.min(w.count,m-w.start);if(z<=0)continue;const E=`${Z2(R)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(E)||x.set(E,{mat:R,bake:L0(R),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),x.get(E).parts.push({g:_,start:w.start,count:z,color:R.color,vc:R.vertexColors,flip:p}),M=!0}M&&a.push(u)}const d=[],h=[];for(const[u,f]of r)for(const g of f.values()){const _=g.parts.reduce((x,S)=>x+S.count,0),p=Y2(g.mat),m=new Float32Array(_*3),b=new Float32Array(_*3),T=p?new Float32Array(_*2):null,M=g.bake?new Float32Array(_*3):null;let w=0;for(const x of g.parts){const S=x.g.attributes.position,k=x.g.attributes.normal,O=x.g.attributes.uv,G=x.g.attributes.color;for(let H=0;H<x.count;H++){let U=x.start+H;if(x.flip){const A=H%3;A&&(U+=A===1?1:-1)}const B=w+H;if(m[B*3]=S.getX(U),m[B*3+1]=S.getY(U),m[B*3+2]=S.getZ(U),b[B*3]=k.getX(U),b[B*3+1]=k.getY(U),b[B*3+2]=k.getZ(U),T&&(T[B*2]=O?O.getX(U):0,T[B*2+1]=O?O.getY(U):0),M){let A=x.color.r,F=x.color.g,y=x.color.b;x.vc&&G&&(A*=G.getX(U),F*=G.getY(U),y*=G.getZ(U)),M[B*3]=A,M[B*3+1]=F,M[B*3+2]=y}}w+=x.count}const R=new cn;R.setAttribute("position",new Xn(m,3)),R.setAttribute("normal",new Xn(b,3)),T&&R.setAttribute("uv",new Xn(T,2)),M&&R.setAttribute("color",new Xn(M,3)),R.computeBoundingSphere(),R.computeBoundingBox(),h.push(R);let z=g.mat;g.bake&&(z=g.mat.clone(),z.vertexColors=!0,z.color.setRGB(1,1,1),h.push(z));const E=new ue(R,z);E.castShadow=g.cast,E.receiveShadow=g.recv,E.renderOrder=g.order,E.layers.mask=g.layers,E.userData.batched=!0,g.mat.colorWrite===!1&&(E.userData.blocker=!0),E.matrixAutoUpdate=!1,u.add(E),d.push(E)}for(const u of l)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:d,originals:a,dispose(){for(const u of d)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of h)u.dispose();d.length=0}}}const Oc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,j2=`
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
}`,J2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,Q2=`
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
}`,Ya=(n,t,e={})=>new zn(Math.max(1,n),Math.max(1,t),{type:qn,minFilter:Pn,magFilter:Pn,depthBuffer:!1,...e});class tb{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=Ya(4,4,{depthBuffer:!0,samples:o}),this.sceneB=Ya(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Ya(4,4),b:Ya(4,4)})),this.down=new wn({uniforms:{tex:{value:null},texel:{value:new le},threshold:{value:i},knee:{value:s}},vertexShader:Oc,fragmentShader:j2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new wn({uniforms:{tex:{value:null},dir:{value:new le}},vertexShader:Oc,fragmentShader:J2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new wn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Oc,fragmentShader:Q2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Gl(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let c=0;c<this.levels.length;c++){const d=this.levels[c],h=c===0?this.scene:this.levels[c-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=c===0?this.threshold:0,this.pass(this.down,d.a),r.tex.value=d.a.texture,r.dir.value.set(1/d.a.width,0),this.pass(this.blur,d.b),r.tex.value=d.b.texture,r.dir.value.set(0,1/d.b.height),this.pass(this.blur,d.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const c=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);c>=1?this.prev=null:l=c*c*(3-2*c)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Kd=null;const Zd={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Jf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function eb(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(Jf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,c=a+Jf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,c)}
		} /* house3d */${n.slice(c)}`}function nb({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(Kd)return;Kd={lightCull:n,oneTapLampShadows:t};const e=Ie;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const c=eb(i,r,a,l);c?(i=c,Zd[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Zd.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const ib=()=>Kd,jd="house3d.quality",sb=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function ob(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function rb(){try{const n=localStorage.getItem(jd);return n==="low"||n==="high"?n:null}catch{return null}}function ab(n){try{n==="low"||n==="high"?localStorage.setItem(jd,n):localStorage.removeItem(jd)}catch{}}function lb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&ab(n==="auto"?null:n);const t=ob(),e=rb();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:sb.test(t)||i,source:"auto",gpu:t}}const ys=lb();console.info(`[house3d] quality: ${ys.low?"low":"high"} (${ys.source}; GPU: ${ys.gpu||"unknown"})`);const P0="house3d:layout",Xu="house3d.gfx",D0=n=>{try{return localStorage.getItem(n)}catch{return null}},qu=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function I0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=D0(P0);return t==="split"||t==="stack"?t:null}function cb(n){qu(P0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const N0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},U0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},db=ys.low?{...N0}:{...U0},Jd={low:{...N0},full:{...U0}};function Yu(){try{return JSON.parse(D0(Xu)||"{}")||{}}catch{return{}}}const gi=()=>({...db,...Yu()});function Qd(n){return qu(Xu,JSON.stringify({...Yu(),...n})),gi()}function ub(){return qu(Xu,null),gi()}const O0=()=>Object.keys(Yu()).length>0;function Sl(){document.documentElement.classList.toggle("lowpower",!!gi().flatUI)}const hb="#0a0e1a",Zn=ws.degToRad,Ka=ws.clamp,fb=6,pb=89,mb=.3,gb=1.2,Za=1,vb=.35;function F0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:c=null,level:d,background:h=hb,renderer:u=null,graphics:f=null}){const g={...gi(),...f};nb({lightCull:!!g.lightCull,oneTapLampShadows:!!g.fastShaders});const _=ib(),p=u||new zM({canvas:n,antialias:g.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,b=(N,K,it={})=>n.addEventListener(N,K,{...it,signal:m.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,g.pixelRatio)),p.toneMapping=Pl,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=Dr,p.shadowMap.autoUpdate=!1;const T=new rv;T.background=new Yt(h);const M=new ii(24,1,.5,120),{minX:w,minZ:R,maxX:z,maxZ:E}=t.bounds,x=new q((w+z)/2,0,(R+E)/2),S=Math.max(z-w,E-R),k=new Map(t.levels.map(N=>[N.id,N]));let O=k.get(d)||t.levels[0];const G=t.camera.azimuth,H=t.camera.elevation,U=[];let B=null,A=3,F=!1;const y=new Map,P=new Map;let L=null;const Y=.15;for(const N of t.levels){const K=new Ne;K.position.y=N.elevation;const it=u2(t,N),pt=p2(t.furniture.filter(Ct=>Ct.level===N.id));K.add(it.group,pt),T.add(K),y.set(N.id,{group:K,house:it}),g.batch&&(U.push(Uc(it.group,{isScope:Ct=>Ct.parent===it.group&&Ct.isGroup})),U.push(Uc(pt)))}const Q=U.flatMap(N=>N.made.filter(K=>K.userData.blocker));for(const N of Q)N.visible=!1;const ot=new Map,Mt=z2(t,N=>y.get(N)?.group),Lt=q2(t,N=>y.get(N)?.group,{low:()=>!!g.batch});let X=0;const J=N=>{N?.isCo2&&Lt.set(N.id,N.co2Value)},Rt=[],qt=[];for(const N of t.lights){const K=new T2(N,k.get(N.level).wallHeight);ot.set(N.id,K),y.get(N.level).group.add(K.group);for(const it of K.lights)it.userData.canShadow&&(it.shadow.autoUpdate=!1,Rt.push(it.shadow),qt.push(it))}const ht=[...ot.values()].filter(N=>N.movie);Hl.onReady=()=>de(2);const Jt={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},he=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),fe=()=>g.lampShadows?Math.max(0,Math.min(he,g.lampShadowCap??he)):0,be=N=>N.lights.some(K=>K.intensity>0);function Fe(N){if(g.shadowMix!==!1)return null;if(B?.castShadow)return"SpotLight";for(const K of N){const it=K.lights.find(pt=>pt.userData.canShadow);if(it)return it.type}return null}const Ee=(N,K)=>N.lights.some(it=>it.userData.canShadow&&(!K||it.type===K));let Xe=null;const dn=(N,K)=>N.lights.find(it=>it.userData.canShadow&&(!K||it.type===K))?.type;function hn(N=!1){const K=[...ot.values()].filter($t=>$t.cfg.level===O.id).sort(($t,kt)=>(g.lightBudget?be(kt)-be($t):0)||(Jt[$t.cfg.type]??9)-(Jt[kt.cfg.type]??9)),it=Fe(K);if(N&&Xe&&Xe.level===O.id&&Xe.only===it){const $t={...Xe.counts},kt=new Set,jt=new Set,we=Le=>{const fi=dn(Le,it);fi&&$t[fi]>0&&!kt.has(Le)&&(kt.add(Le),$t[fi]--,jt.add(Le.cfg.room))};for(const Le of K)jt.has(Le.cfg.room)||we(Le);for(const Le of K)we(Le);for(const Le of ot.values()){const fi=kt.has(Le);for(const ar of Le.lights)ar.userData.canShadow&&(ar.castShadow=fi&&(!it||ar.type===it))}return}const pt=[],Ct=new Set;for(const $t of K){if(pt.length>=fe())break;Ee($t,it)&&!Ct.has($t.cfg.room)&&(pt.push($t),Ct.add($t.cfg.room))}for(const $t of K){if(pt.length>=fe())break;Ee($t,it)&&!pt.includes($t)&&pt.push($t)}for(const $t of ot.values()){const kt=pt.includes($t);for(const jt of $t.lights)jt.userData.canShadow&&(jt.castShadow=kt&&(!it||jt.type===it))}const te={PointLight:0,SpotLight:0};for(const $t of pt){const kt=dn($t,it);kt in te&&te[kt]++}Xe={level:O.id,only:it,counts:te}}const Te=new Map;for(const N of t.acs){const K=N2(N);Te.set(N.id,K),y.get(N.level).group.add(K.group)}if(g.batch){const N=K=>K.userData?.anim===!0;for(const K of[...ot.values(),...Te.values()])U.push(Uc(K.group,{isScope:N}))}let Je=[];function et(){for(const[N,{group:K}]of y)K.visible=k.get(N).elevation<=O.elevation;for(const N of[...ot.values(),...Te.values()])N.group.visible=N.cfg.level===O.id;Je=[...[...ot.values()].filter(N=>N.group.visible).map(N=>N.hit),...[...Te.values()].filter(N=>N.group.visible).map(N=>N.hit),...y.get(O.id).house.floors],hn(),$.target.position.set(x.x,O.elevation,x.z),L?.(),A=3}function fn(N){const K=Zn(G),it=Math.sin(K)*3.2+1.5,pt=Math.cos(K)*3.2-1.5,Ct=Zn(N-G),te=Math.cos(Ct),$t=Math.sin(Ct);$.position.set(x.x+it*te+pt*$t,O.elevation+10,x.z+pt*te-it*$t)}const Oe=new Lv(9348863,724503,.42);T.add(Oe);const $=new Zh(11124991,.6);$.castShadow=!1,$.shadow.mapSize.set(2048,2048);const C=$.shadow.camera;C.left=C.bottom=-S*.85,C.right=C.top=S*.85,C.near=1,C.far=30,et(),$.shadow.bias=-8e-4,$.shadow.normalBias=.04,$.shadow.radius=4,T.add($,$.target);const st=Zn(t.north||0),rt=new q(Math.sin(st),0,-Math.cos(st)),vt=new q(Math.cos(st),0,Math.sin(st)),Tt=new Zh(16771010,0);Tt.castShadow=!0,B=Tt,Tt.shadow.mapSize.setScalar(g.sunDetail),Object.assign(Tt.shadow.camera,{left:-S*.85,bottom:-S*.85,right:S*.85,top:S*.85,near:1,far:40}),Tt.shadow.bias=-8e-4,Tt.shadow.normalBias=.04,Tt.shadow.radius=3,T.add(Tt,Tt.target);const Nt=new Map;for(const N of t.openings){if(N.type!=="window")continue;const K=N.from[1]===N.to[1],it=Math.abs(K?N.to[0]-N.from[0]:N.to[1]-N.from[1]),pt=[(N.from[0]+N.to[0])/2,(N.from[1]+N.to[1])/2],Ct=(te,$t)=>t.roomParts.find(kt=>kt.level===N.level&&te>kt.x&&te<kt.x+kt.w&&$t>kt.z&&$t<kt.z+kt.d);for(const te of[1,-1]){const $t=K?0:te,kt=K?te:0,jt=Ct(pt[0]-$t*.15,pt[1]-kt*.15);!jt||Ct(pt[0]+$t*.15,pt[1]+kt*.15)||(Nt.has(jt.id)||Nt.set(jt.id,[]),Nt.get(jt.id).push({nx:$t,nz:kt,area:it*Math.max(.3,(N.head??2.1)-(N.sill??.85)),level:N.level,mid:pt,len:it,sill:N.sill??.85,head:N.head??2.1}))}}const _t=[];for(const[N,K]of Nt){const it=t.roomParts.filter(we=>we.id===N),pt=Math.min(...it.map(we=>we.x)),Ct=Math.max(...it.map(we=>we.x+we.w)),te=Math.min(...it.map(we=>we.z)),$t=Math.max(...it.map(we=>we.z+we.d)),kt=k.get(it[0].level),jt=new Fl(16773596,0,Math.max(Ct-pt,$t-te)*1.3,1.4);jt.position.set((pt+Ct)/2,kt.elevation+kt.wallHeight*.75,(te+$t)/2),T.add(jt),_t.push({light:jt,wins:K,level:kt.id})}const yt=[];for(const N of Nt.values())for(const K of N){const it=k.get(K.level),pt=it.elevation+(K.sill+K.head)/2,Ct=new h0(14674687,0,7,1.05,1,1.6);Ct.position.set(K.mid[0]+K.nx*.25,pt,K.mid[1]+K.nz*.25),Ct.target.position.set(K.mid[0]-K.nx*2.4,it.elevation,K.mid[1]-K.nz*2.4),Ct.castShadow=!1,Ct.visible=g.windowLight,T.add(Ct,Ct.target),yt.push({beam:Ct,w:K,level:it.id})}const Ot=(N,K=null)=>{const it=document.createElement("canvas");it.width=it.height=128;const pt=it.getContext("2d");if(K)pt.fillStyle="rgba(10,14,24,.75)",pt.beginPath(),pt.arc(64,64,46,0,Math.PI*2),pt.fill(),pt.fillStyle=N,pt.font="bold 64px system-ui, sans-serif",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(K,64,68);else{const te=pt.createRadialGradient(64,64,0,64,64,64);te.addColorStop(0,N),te.addColorStop(.25,N),te.addColorStop(1,"rgba(255,200,120,0)"),pt.fillStyle=te,pt.fillRect(0,0,128,128)}const Ct=new ss(it);return Ct.colorSpace=xn,Ct},Vt=new Yr(new Jo({map:Ot("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Vt.scale.setScalar(S*.16),Vt.visible=!1,T.add(Vt);const Bt=new Yr(new Jo({map:Ot("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Bt.scale.setScalar(.9),T.add(Bt);const Dt=$M(T,{center:x,span:S,bounds:t.bounds,low:()=>!!g.batch,host:n.parentElement});let ae=.42,ce=0,ge=null;function tt(){const N=new q(x.x,O.elevation,x.z);Bt.position.copy(N).addScaledVector(rt,S*.5+.45).setY(O.elevation+.35);const K=ge?Zn(ge.elevation):-1,it=Math.max(0,Math.sin(K)),pt=Math.min(1,Math.max(0,ge?ge.elevation/25:0)),Ct=ge?Zn(ge.azimuth):0,te=rt.clone().multiplyScalar(Math.cos(Ct)).addScaledVector(vt,Math.sin(Ct)).multiplyScalar(Math.cos(K)).setY(Math.sin(K)).normalize();Tt.position.copy(N).addScaledVector(te,18),Tt.target.position.copy(N);const $t=Dt.overcast;Tt.intensity=(it>0?.6+2.6*pt:0)*(1-.7*$t);for(const kt of _t){let jt=0,we=0;for(const Le of kt.wins)jt+=Le.area,we+=Le.area*Math.max(0,Le.nx*te.x+Le.nz*te.z);kt.light.intensity=it>0&&kt.level===O.id?pt*(.2*jt+.8*we*(1-.8*$t)):0,kt.light.color.set("#dfe9ff").lerp(new Yt("#ffe2b8"),Math.min(1,we/Math.max(jt,.01)))}Tt.color.set("#ff9a52").lerp(new Yt("#fff3dc"),pt),$.intensity=.6*(1-pt),ae=.42+.3*pt-.08*$t*pt,Oe.intensity=ae;for(const{beam:kt,w:jt,level:we}of yt){const Le=Math.max(0,jt.nx*te.x+jt.nz*te.z)*Math.cos(K);kt.intensity=it>0&&we===O.id?pt*jt.area*(2.2+9*Le*(1-.85*$t)):0,kt.color.set("#dfeaff").lerp(new Yt("#ffd7a0"),Math.min(1,Le*1.5))}for(const kt of y.values()){const jt=kt.house.glass;jt&&(jt.emissive.set("#3d5fae").lerp(new Yt("#e6f0ff"),pt),jt.emissiveIntensity=.5+1.1*pt,jt.opacity=.22+.25*pt)}Oe.color.set("#8ea6ff").lerp(new Yt("#bcd4ff"),pt).lerp(new Yt("#b9bfca"),.6*$t*pt),Vt.visible=it>0&&$t<.7,Dt.place(O,pt),Vt.position.copy(N).addScaledVector(te,S*1.15),Vt.material.color.set("#ffb36b").lerp(new Yt("#ffffff"),pt)}tt(),L=tt;let Ft=null,gt=null;function It(){if(gt){for(const N of gt.passes)N.dispose?.();gt.dispose(),Ft?.dispose(),gt=null,Ft=null}}function Ht(){gt||(Ft=new zn(4,4,{type:qn,samples:4}),gt=new jM(p,Ft),gt.addPass(new JM(T,M)),gt.addPass(new tr(new le(4,4),.34,.5,1)),gt.addPass(new t2),gt.setPixelRatio(p.getPixelRatio()),I&&Z&&gt.setSize(I,Z))}let bt=null;const ne=new le;function ie(){bt||(bt=new tb(p,{samples:g.glowSamples??0}),p.getDrawingBufferSize(ne),bt.setSize(ne.x,ne.y))}const qe={PointLight:3,SpotLight:2},He=4,yn=8,An={PointLight:0,SpotLight:0},po=new Set(yt.map(N=>N.beam));let Ci=null,Ss=!1,zi="";const Bs=N=>{for(let K=N.parent;K;K=K.parent)if(!K.visible)return!1;return!0};function Hi(){if(Ci||(Ci=[],T.traverse(N=>{(N.isPointLight||N.isSpotLight)&&Ci.push(N)})),!g.lightBudget){if(Ss){for(const N of Ci)N.visible=po.has(N)?g.windowLight:!0;Ss=!1}return}if(Ss=!0,g.shadowMix===!1&&B){const N=!!g.sunShadows&&B.intensity>0;B.castShadow!==N&&(B.castShadow=N,p.shadowMap.needsUpdate=!0)}if(g.lampShadows){const N=[...ot.values()].filter(K=>K.cfg.level===O.id&&be(K)).map(K=>K.cfg.id).join(",")+`|sun:${!!B?.castShadow}`;if(N!==zi){zi=N;const K=new Map(qt.map(pt=>[pt,pt.castShadow]));hn(!0);let it=!1;for(const[pt,Ct]of K)pt.castShadow!==Ct&&(pt.shadow.needsUpdate=!0,it=!0);it&&(p.shadowMap.needsUpdate=!0)}}for(const N of["PointLight","SpotLight"]){const K=[],it=[];for(const Ct of Ci)if(Ct.type===N){if(po.has(Ct)&&!g.windowLight){Ct.visible=!1;continue}Bs(Ct)&&(Ct.intensity>0||Ct.castShadow?K:it).push(Ct)}K.length>An[N]&&(An[N]=Math.min(yn,Math.max(qe[N],Math.ceil(K.length/He)*He))),An[N]=Math.max(An[N],qe[N]),K.sort((Ct,te)=>te.castShadow-Ct.castShadow||te.intensity-Ct.intensity);let pt=An[N];for(const Ct of K)Ct.visible=pt>0,pt--;for(const Ct of it)Ct.visible=pt>0,pt--}}let ri=null,ai=[];const li={calls:0,tris:0},ci=p.getContext();let di=0,Cn=0,yi=null;function ui(){T.traverse(N=>{N.isLight&&N.shadow?.map&&(N.shadow.map.dispose(),N.shadow.map=null,N.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,A=3}function Es(N){if(N<di)return;di=N+2e3;const K=ci.getError();for(let it=0;it<8&&ci.getError()!==ci.NO_ERROR;it++);if(K!==ci.INVALID_OPERATION&&K!==ci.OUT_OF_MEMORY){Cn=0;return}Cn++,Cn===2?(console.warn(`[house3d] GL error ${K} on every frame: freeing and rebuilding the shadow maps`),g.glowLite&&gt&&It(),ui()):Cn===4&&g.lampShadows&&(yi=`lamp shadows off for this session (GL error ${K})`,console.warn(`[house3d] ${yi}`),g.lampShadows=!1,zi="",hn(),ui())}const zs=N=>{const K=ri?performance.now():0;ri&&ai.push(K),ri&&p.info.reset(),or(N),Es(performance.now()),ri&&(ri.push(performance.now()-K),li.calls=p.info.render.calls,li.tris=p.info.render.triangles)},or=N=>{Hi();const K=Q.length>0&&p.shadowMap.needsUpdate;if(K)for(const it of Q)it.visible=!0;if(g.glow?g.glowLite?(ie(),bt.render(T,M)):(Ht(),gt.render(N)):p.render(T,M),K)for(const it of Q)it.visible=!1};let mo=0;const Et={az:G,el:H,dist:30,target:x.clone(),goal:{az:G,el:H,dist:30,target:x.clone()},zoom:1,focus:null,pan:new q,framed:x.clone()},Dn={az:G,el:H,zoom:1,pan:new q},Ts=(N,K)=>K+((N-K)%360+540)%360-180;let I=1,Z=1,ft=0,ct=0,dt=0;const Ut=new q,Qt=new q,Gt=new q,ee=new q;function re(N,K){const it=Zn(N),pt=Zn(K);ee.set(-Math.sin(it)*Math.cos(pt),-Math.sin(pt),-Math.cos(it)*Math.cos(pt)),Qt.set(Math.cos(it),0,-Math.sin(it)),Gt.crossVectors(Qt,ee)}function ve(N,K,it,pt){re(K,it);const Ct=N.getCenter(new q),te=Math.max(.3,(Z-ft-ct)/Z),$t=Math.tan(Zn(M.fov/2))*pt*te,kt=Math.max(.4,(I-dt)/I),jt=Math.tan(Zn(M.fov/2))*M.aspect*pt*kt;let we=0;for(let Le=0;Le<8;Le++){Ut.set(Le&1?N.max.x:N.min.x,Le&2?N.max.y:N.min.y,Le&4?N.max.z:N.min.z).sub(Ct);const fi=Ut.dot(ee);we=Math.max(we,Math.abs(Ut.dot(Qt))/jt-fi,Math.abs(Ut.dot(Gt))/$t-fi)}return{dist:we,center:Ct}}function D(){const N=Et.focus;let K,it=.96;const pt=O.elevation,Ct=O.wallHeight;if(N?.kind==="room"){const jt=t.rooms.find(we=>we.id===N.id);K=new ki(new q(jt.x,pt,jt.z),new q(jt.x+jt.w,pt+Ct*.75,jt.z+jt.d)),it=.84}else if(N?.kind==="ac"){const jt=Te.get(N.id),we=jt.group.getWorldPosition(new q),Le=new q(0,0,1).applyQuaternion(jt.group.quaternion);K=new ki().setFromCenterAndSize(new q(we.x+Le.x*1.3,pt+1.25,we.z+Le.z*1.3),new q(3.6,2.6,3.6)),it=.92}else{const jt=O.bounds;K=new ki(new q(jt.minX,pt,jt.minZ),new q(jt.maxX,pt+Ct*.8,jt.maxZ))}const{dist:te,center:$t}=ve(K,Et.goal.az,Et.goal.el,it);Et.goal.dist=te*Et.zoom,Et.framed.copy($t);const kt=O.bounds;Et.goal.target.copy($t).add(Et.pan),Et.goal.target.x=Ka(Et.goal.target.x,kt.minX-Za,kt.maxX+Za),Et.goal.target.z=Ka(Et.goal.target.z,kt.minZ-Za,kt.maxZ+Za),Et.pan.subVectors(Et.goal.target,$t)}function W(N,K,it){const pt=Zn(Et.goal.az),Ct=2*it*Math.tan(Zn(M.fov/2))/Z,te=-K*Ct/Math.max(vb,Math.sin(Zn(Et.goal.el)));return{x:Math.cos(pt)*N*Ct-Math.sin(pt)*te,z:-Math.sin(pt)*N*Ct-Math.cos(pt)*te}}let lt=!1;function wt(){const N=Math.abs(Ts(Et.goal.az,G)-G)>1||Math.abs(Et.goal.el-H)>1||Math.abs(Et.zoom-1)>.01||Et.pan.lengthSq()>.01;N!==lt&&(lt=N,l(N))}function at(){Et.focus?.kind!=="ac"&&(Dn.az=Et.goal.az,Dn.el=Et.goal.el),Et.focus||(Dn.zoom=Et.zoom,Dn.pan.copy(Et.pan)),wt()}function mt(N,K=!1){const it=on||pe||performance.now()<Wt,pt=K?1:1-Math.exp(-N*(it?28:5.5)),Ct=Et.goal,te=Math.abs(Ct.az-Et.az)+Math.abs(Ct.el-Et.el)+Math.abs(Ct.dist-Et.dist)*2+Et.target.distanceTo(Ct.target)*4,$t=Z/(2*Math.tan(Zn(M.fov)/2)),kt=S*.5;mo=(Zn(Math.abs(Ct.az-Et.az)+Math.abs(Ct.el-Et.el))*pt*kt/Et.dist+Math.abs(Ct.dist-Et.dist)*pt/Et.dist*(kt/Et.dist)+Et.target.distanceTo(Ct.target)*pt/Et.dist)*$t,Et.az+=(Ct.az-Et.az)*pt,Et.el+=(Ct.el-Et.el)*pt,Et.dist+=(Ct.dist-Et.dist)*pt,Et.target.lerp(Ct.target,pt),re(Et.az,Et.el),M.position.copy(Et.target).addScaledVector(ee,-Et.dist),M.up.set(0,1,0),M.lookAt(Et.target);const jt=S*1.2+8,we=Et.dist+jt,Le=Math.max(.3,Math.min(Et.dist-jt,Et.dist*.5));(Math.abs(M.far-we)>we*.02||Math.abs(M.near-Le)>Le*.1)&&(M.far=we,M.near=Le,M.updateProjectionMatrix());const fi=Zn(Et.az);for(const{house:ar}of y.values())ar.view(Math.sin(fi),Math.cos(fi));return fn(Et.az),te>.002}function xt(N){let K=!1;for(const{house:it}of y.values()){const pt=it.update(N);pt&&(K=!0),pt==="stopped"&&(F=!0)}return K}function ut(N={}){let K=0;for(const[it,pt]of ot)pt.apply(e.state.lights[it],{...N,delay:N.stagger?.25+K++*.06:0}),J(pt);for(const[it,pt]of Te)pt.apply(e.state.acs[it],N);de()}const At=e.on(N=>{N.type!=="tick"&&(N.type==="light"?(ot.get(N.id).apply(e.state.lights[N.id]),J(ot.get(N.id))):N.type==="ac"?Te.get(N.id).apply(e.state.acs[N.id]):ut(),de())}),Pt=new Bv,Zt=new le;let zt=null,se=null;function Re(N,{zones:K=!1}={}){const it=n.getBoundingClientRect();Zt.set((N.clientX-it.left)/it.width*2-1,-((N.clientY-it.top)/it.height)*2+1),Pt.setFromCamera(Zt,M);const pt=Pt.intersectObjects(Je,!1),Ct=pt.find(te=>te.object.userData.kind!=="room");if(Ct)return Ct.object.userData;if(K){const te=[...P].filter(([kt])=>kt.startsWith(`${O.id}|`)).map(([,kt])=>kt);let $t=null;for(const kt of Pt.intersectObjects(te,!1)){const jt=kt.object.userData;if(!jt.mask||!kt.uv)continue;const we=Math.min(jt.W-1,Math.floor(kt.uv.x*jt.W)),Le=Math.min(jt.H-1,Math.floor((1-kt.uv.y)*jt.H));jt.mask[we+Le*jt.W]&&(!$t||kt.object.renderOrder>$t.renderOrder)&&($t=kt.object)}if($t)return{kind:"group",id:$t.userData.id,x:N.clientX-it.left,y:N.clientY-it.top}}return pt.length?pt[0].object.userData:null}const me=36;function Se(N){const K=n.getBoundingClientRect(),it=N.clientX-K.left,pt=N.clientY-K.top;Zt.set(it/K.width*2-1,-(pt/K.height)*2+1),Pt.setFromCamera(Zt,M);const Ct=new Map;for(const te of Pt.intersectObjects(Je,!1)){const $t=te.object.userData;$t.kind!=="room"&&Ct.set(`${$t.kind}|${$t.id}`,{kind:$t.kind,id:$t.id,d:0})}for(const te of[...ot.values(),...Te.values()]){if(!te.group.visible||(te.anchor(Ut).project(M),Ut.z>1))continue;const $t=Math.hypot((Ut.x*.5+.5)*I-it,(-Ut.y*.5+.5)*Z-pt),kt=te.hit.userData,jt=`${kt.kind}|${kt.id}`;$t<me&&(!Ct.has(jt)||Ct.get(jt).d>$t)&&Ct.set(jt,{kind:kt.kind,id:kt.id,d:$t})}return[...Ct.values()].sort((te,$t)=>te.d-$t.d)}function We(N){return N?.kind==="light"?ot.get(N.id):N?.kind==="ac"?Te.get(N.id):null}function ye(N){const K=We(N);return K?(K.anchor(Ut).project(M),{x:(Ut.x*.5+.5)*I,y:(-Ut.y*.5+.5)*Z}):null}function Kt(N,K){for(const[it,pt]of P)it.endsWith(`|${N}`)&&(pt.userData.goal=K?1:Y)}function Ze(N){if(zt?.kind===N?.kind&&zt?.id===N?.id)return;const it=We(zt);it&&(it.hoverGoal=0),zt?.kind==="group"&&Kt(zt.id,!1),zt=N&&N.kind!=="room"?N:null;const pt=We(zt);pt&&(pt.hoverGoal=1),zt?.kind==="group"&&Kt(zt.id,!0),n.style.cursor=zt?"pointer":se?.moved?"grabbing":"grab",i(zt?{...zt,...ye(zt)}:null),de()}const Ue=new Map;let on=null,pe=null,Ye=null,ke=0,Wt=0;const Ce=()=>{const[N,K=N]=Ue.values();return[N,K]},_e=()=>{const[N,K]=Ce();return Math.max(1,Math.hypot(N.x-K.x,N.y-K.y))},rn=(N,K)=>{const it=n.getBoundingClientRect();return{x:N-it.left-I/2+dt/2,y:K-it.top-Z/2-(ft-ct)/2}},Gi=()=>{const[N,K]=Ce();return rn((N.x+K.x)/2,(N.y+K.y)/2)},Ge=N=>{const K=W(N.x,N.y,Et.goal.dist);return{x:Et.goal.target.x+K.x,z:Et.goal.target.z+K.z}};function Ke(N,K){const it=W(K.x,K.y,Et.goal.dist);Et.pan.set(N.x-it.x-Et.framed.x,0,N.z-it.z-Et.framed.z),D(),at(),de()}function pn(N,K,it){Et.zoom=Ka(N,mb,gb),D(),Ke(K,it)}function ei(){on={fingers:Math.min(2,Ue.size),spread:_e(),zoom:Et.zoom,spot:Ge(Gi())}}const Mi=()=>pn(on.zoom*on.spread/_e(),on.spot,Gi());b("pointerdown",N=>{n.setPointerCapture(N.pointerId),Ue.set(N.pointerId,{x:N.clientX,y:N.clientY});const K=N.pointerType==="mouse"&&(N.button===1||N.button===2||N.shiftKey);if(Ue.size===2||K){ei(),se=null,Ze(null),K&&(n.style.cursor="grabbing");return}if(Ue.size>2)return;se={x:N.clientX,y:N.clientY,az:Et.goal.az,el:Et.goal.el,moved:!1};const it=o?Re(N,{zones:!0}):null,pt=r?Se(N):[];if(it&&it.kind!=="room"||pt.length>1){const Ct=se,te={x:N.clientX,y:N.clientY};Ct.hold=setTimeout(()=>{se!==Ct||Ct.moved||(Ct.held=!0,pt.length>1?r(pt,te,"hold"):(We(it)?.bump?.(),o(it)),de())},450)}}),b("pointermove",N=>{if(Ue.has(N.pointerId)&&Ue.set(N.pointerId,{x:N.clientX,y:N.clientY}),on){Ue.size>=on.fingers&&Mi();return}if(se){const K=N.clientX-se.x,it=N.clientY-se.y;!se.moved&&Math.hypot(K,it)>5&&(se.moved=!0,clearTimeout(se.hold),Ze(null),n.style.cursor="grabbing"),se.moved&&(Et.goal.az=se.az-K*.35,Et.goal.el=Ka(se.el+it*.3,fb,pb),D(),at(),de());return}Ze(Re(N,{zones:!0}))}),b("pointerup",N=>{if(Ue.delete(N.pointerId),on){Ue.size?Ue.size>=2&&ei():(on=null,n.style.cursor="grab");return}if(!se)return;const K=se.moved||se.held;if(clearTimeout(se.hold),se=null,n.style.cursor="grab",K)return;if(r){const pt=Se(N);if(pt.length>1){r(pt,{x:N.clientX,y:N.clientY},"tap"),de();return}}const it=Re(N);if(!it){s(null);return}it.kind==="light"&&ot.get(it.id).bump(),s(it),de()}),b("pointercancel",N=>{Ue.delete(N.pointerId),Ue.size?on&&Ue.size>=2&&ei():(on=null,n.style.cursor="grab"),se&&clearTimeout(se.hold),se=null}),b("contextmenu",N=>N.preventDefault()),b("pointerleave",()=>{se||Ze(null)}),b("wheel",N=>{N.preventDefault();const K=N.ctrlKey||N.metaKey,it=N.deltaMode===1||N.deltaX===0&&N.wheelDeltaY!==0&&N.wheelDeltaY%120===0;N.timeStamp-ke>160&&(Ye=it?"zoom":"pan"),ke=N.timeStamp,Wt=performance.now()+200;const pt=N.deltaMode===1?16:1;if(K||Ye==="zoom"){const te=rn(N.clientX,N.clientY);pn(Et.zoom*Math.exp(N.deltaY*pt*(K?.0075:.0015)),Ge(te),te);return}const Ct=W(N.deltaX*pt,N.deltaY*pt,Et.goal.dist);Et.pan.x+=Ct.x,Et.pan.z+=Ct.z,D(),at(),de()},{passive:!1}),b("gesturestart",N=>{if(Ue.size)return;N.preventDefault();const K=rn(N.clientX,N.clientY);pe={zoom:Et.zoom,spot:Ge(K),m:K}}),b("gesturechange",N=>{pe&&(N.preventDefault(),pn(pe.zoom/N.scale,pe.spot,pe.m))}),b("gestureend",()=>{pe=null}),n.style.cursor="grab";let Rn=0,os=0,Yn=0,Ri=!1,ta=G;function de(N=2){Yn=Math.max(Yn,N),Ri&&!Rn&&(os=performance.now(),hi=0,Rn=requestAnimationFrame(Vl))}let mn=0,hi=0;function rr(N){if(!(g.maxFps>0))return!1;const K=1e3/g.maxFps;return mn+=hi?N-hi:K,hi=N,mn<K-1.5?!0:(mn=Math.min(mn-K,K),!1)}const Hs=.08,go=.5,rs=()=>Math.min(window.devicePixelRatio||1,g.pixelRatio),Qu=()=>g.motionPixelRatio>0?Math.min(rs(),g.motionPixelRatio):rs();let ea=Hs,vo=0;function th(N,K=!1,it=!1){return!K&&N===vo?!1:(vo=N,p.setPixelRatio(N),p.setSize(I,Z,!1),gt?.setPixelRatio(N),gt?.setSize(I,Z),bt&&(p.getDrawingBufferSize(ne),bt.setSize(ne.x,ne.y,it)),!0)}function Vl(N){if(Rn=0,rr(N)){Ri&&(Rn=requestAnimationFrame(Vl));return}const K=Math.min(.05,(N-os)/1e3);os=N;let it=mt(K);ea=it&&mo>=go||se?0:ea+K;const pt=ht.some(kt=>kt.movie.playing),Ct=Dt.animating;Ct&&(ce+=K,ce>=1/HM-.004&&(Dt.update(ce)&&(it=!0),Oe.intensity=ae+Dt.flash*1.8,ce=0)),Lt.animating&&(X+=K,X>=1/H2-.004&&(Lt.update(X)&&(it=!0),X=0));const te=ea<Hs||pt||Ct&&g.batch?Qu():rs(),$t=te>vo&&vo>0&&g.sharpFade>0&&!!bt&&g.glow&&g.glowLite;th(te,!1,$t)&&(it=!0,$t&&bt.startFade(g.sharpFade)),bt?.fading&&(it=!0),it=xt(K)||it;for(const kt of ot.values())it=kt.update(K)||it;for(const kt of Te.values())it=kt.update(K)||it;it=Mt.update(K)||it;for(const kt of P.values()){const jt=kt.material.opacity,we=kt.userData.goal;Math.abs(jt-we)>.005?(kt.material.opacity=jt+(we-jt)*(1-Math.exp(-K*8)),it=!0):jt!==we&&(kt.material.opacity=we,it=!0)}if(A>0||!it&&(F||Math.abs(Et.az-ta)>1)){if(A>0||F)for(const kt of Rt)kt.needsUpdate=!0;p.shadowMap.needsUpdate=!0,A=Math.max(0,A-1),F=!1,ta=Et.az,it=!0}(it||Yn>0)&&(zs(K),sm(N),Yn=Math.max(0,Yn-1),zt&&it&&i({...zt,...ye(zt)})),Ri&&(it||Yn>0||Dt.animating||Lt.animating||vo!==rs()&&!ht.some(kt=>kt.movie.playing))&&(Rn=requestAnimationFrame(Vl))}let eh=0,nh=!c;const $l=[];function sm(N){if(nh)return;const K=N-eh;if(eh=N,K>0&&K<1e3&&$l.push(K),$l.length<60)return;nh=!0;const it=[...$l].sort((pt,Ct)=>pt-Ct)[30];it>50&&c(Math.round(1e3/it))}function na(){const N=n.getBoundingClientRect();!N.width||!N.height||(I=N.width,Z=N.height,th(ea<Hs?Qu():rs(),!0),M.aspect=I/Z,M.setViewOffset(I,Z,dt/2,-(ft-ct)/2,I,Z),M.updateProjectionMatrix(),D(),de(3))}const ia={lights:ot,acs:Te,zoneMeshes:P,get camera(){return M},setInsets(N,K,it=0){ft=N,ct=K,dt=it,na()},resize:na,get level(){return O.id},setLevel(N){const K=k.get(N);!K||K===O||(O=K,et(),Et.focus&&sh(Et.focus)!==O.id&&(Et.focus=null),fn(Et.az),D(),at(),de(4),a(O.id))},focus(N){const K=N&&sh(N);K&&K!==O.id&&ia.setLevel(K),Et.focus=N,Et.zoom=N?1:Dn.zoom,N?Et.pan.set(0,0,0):Et.pan.copy(Dn.pan),Et.goal.az=Ts(N?.kind==="ac"?ih(Te.get(N.id).cfg):Dn.az,Et.goal.az),Et.goal.el=N?.kind==="ac"?30:Dn.el,D(),wt(),de()},setTimers(N){let K=!1;for(const[it,pt]of ot)K=pt.setTimer(N.get(it)||null)||K;K&&de(2)},setPresence(N,K){Mt.set(N,K),ot.get(N)?.apply({on:!!(K?.present||K?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),de(3)},setGraphics(N){const K=g.batch;if(Object.assign(g,N),g.batch!==K&&Dt.refresh(),("pixelRatio"in N||"motionPixelRatio"in N)&&na(),("glow"in N||"glowLite"in N)&&g.glow&&(g.glowLite?ie():Ht()),"glowSamples"in N&&bt&&(bt.dispose(),bt=null),g.glowLite&&gt&&It(),"shadowMix"in N&&g.shadowMix!==!1&&(Tt.castShadow=g.sunShadows),"lampShadows"in N||"lampShadowCap"in N||"lightBudget"in N||"shadowMix"in N){zi="",hn();for(const it of Rt)it.needsUpdate=!0}if("sunShadows"in N&&(Tt.castShadow=g.sunShadows),"sunDetail"in N&&(Tt.shadow.mapSize.setScalar(g.sunDetail),Tt.shadow.map?.dispose(),Tt.shadow.map=null),"windowLight"in N)for(const{beam:it}of yt)it.visible=g.windowLight;return A=3,p.shadowMap.needsUpdate=!0,de(4),"antialias"in N&&N.antialias!==p.getContextAttributes()?.antialias||"batch"in N&&!!N.batch!=!!K||"fastShaders"in N&&!!N.fastShaders!==_.oneTapLampShadows||"lightCull"in N&&!!N.lightCull!==_.lightCull},get graphics(){return{...g,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(I),Math.round(Z)],fault:yi}},measure(N=3){return new Promise(K=>{const it=Et.goal.az;let pt=0;const Ct=performance.now(),te=$t=>{pt++,Et.goal.az=it+($t-Ct)/1e3*40,D(),de(2),$t-Ct<N*1e3?requestAnimationFrame(te):(Et.goal.az=it,D(),de(3),K(Math.round(pt/($t-Ct)*1e4)/10))};requestAnimationFrame(te)})},bench(N=4){return new Promise(K=>{const it=Et.goal.az;ri=[],ai=[],p.info.autoReset=!1;const pt=performance.now(),Ct=($t,kt)=>{const jt=[...$t].sort((we,Le)=>we-Le);return jt.length?Math.round(jt[Math.min(jt.length-1,Math.floor(jt.length*kt))]*10)/10:null},te=$t=>{if(Et.goal.az=it+($t-pt)/1e3*40,D(),de(2),$t-pt<N*1e3){requestAnimationFrame(te);return}const kt=ri,jt=ai,we=jt.slice(1).map((Le,fi)=>Le-jt[fi]);ri=null,p.info.autoReset=!0,Et.goal.az=it,D(),de(3),K({fps:Math.round(jt.length/(($t-pt)/1e3)*10)/10,frameMed:Ct(we,.5),frameP90:Ct(we,.9),frameP99:Ct(we,.99),maxFps:g.maxFps||0,cpuMed:Ct(kt,.5),cpuP90:Ct(kt,.9),calls:li.calls,tris:li.tris,programs:p.info.programs?.length,lights:Ci?.filter(Le=>Le.visible&&Bs(Le)).length??null,fastShaders:{...Zd},renderPixelRatio:vo,graphics:ia.graphics})};requestAnimationFrame(te)})},setBackground(N){T.background?.isColor?T.background.set(N):T.background=new Yt(N),de(2)},setWeather(N){Dt.set(N),tt(),de(3)},setSun(N){ge=N&&Number.isFinite(N.azimuth)&&Number.isFinite(N.elevation)?N:null,tt(),A=2,de(3)},setGroups(N){for(const K of P.values())K.parent?.remove(K),K.material.map?.dispose(),K.material.dispose(),K.geometry.dispose();P.clear();for(const K of t.levels){const{group:it,meshes:pt}=F2(t,N,K);y.get(K.id).group.add(it);for(const[Ct,te]of pt)te.userData.goal=Y,te.material.opacity=Y,P.set(`${K.id}|${Ct}`,te)}de(3)},showGroup(N,K){for(const[it,pt]of P)it.endsWith(`|${N}`)&&(pt.userData.goal=K?1:Y);de()},highlight(N,K){const it=ot.get(N);return it?(it.cfg.level!==O.id&&ia.setLevel(it.cfg.level),it.highlight(K),de(),!0):!1},resetView(){Dn.az=G,Dn.el=H,Dn.zoom=1,Dn.pan.set(0,0,0),Et.zoom=1,Et.pan.set(0,0,0),Et.goal.az=Ts(Et.focus?.kind==="ac"?ih(Te.get(Et.focus.id).cfg):G,Et.goal.az),Et.goal.el=Et.focus?.kind==="ac"?30:H,D(),wt(),de()},intro(){ut({instant:!0});for(const N of ot.values())N.level=0,N.write();for(const N of Te.values())N.power=0;ut({stagger:!0}),D(),Et.az=Et.goal.az-16,Et.el=Et.goal.el+9,Et.dist=Et.goal.dist*1.28,Et.target.copy(Et.goal.target),de(4)},setRunning(N){Ri=N,N?de(4):Rn&&(cancelAnimationFrame(Rn),Rn=0)},renderer:p,dispose({keepRenderer:N=!1}={}){At(),m.abort(),Ri=!1,Rn&&cancelAnimationFrame(Rn),Rn=0,Dt.dispose(),It(),Ft?.dispose(),bt?.dispose();for(const pt of U)pt.dispose();if(!N){p.dispose(),p.forceContextLoss();return}const K=new Set,it=pt=>{pt&&!K.has(pt)&&(K.add(pt),pt.dispose())};T.traverse(pt=>{it(pt.geometry);for(const Ct of[].concat(pt.material||[]))if(!e2(Ct)){for(const te of Object.values(Ct))te?.isTexture&&!te.userData.shared&&it(te);it(Ct)}pt.isLight&&pt.shadow?.map&&pt.shadow.dispose()}),T.environment?.isTexture&&it(T.environment),T.background?.isTexture&&it(T.background)},settle(N=6){for(let K=0;K<N;K+=.05){mt(.05),xt(.05);for(const it of ot.values())it.update(.05);for(const it of Te.values())it.update(.05)}for(const K of Rt)K.needsUpdate=!0;p.shadowMap.needsUpdate=!0,zs(0)}},ih=N=>G+(_b[N.wall]??0);function sh(N){return N.kind==="room"?t.rooms.find(K=>K.id===N.id)?.level:(N.kind==="ac"?Te:ot).get(N.id)?.cfg.level}return ut({instant:!0}),na(),mt(0,!0),ia}const _b={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,c]of Object.entries(a))o.style.setProperty(l,c);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Qn=(n,t,e)=>Math.min(e,Math.max(t,n));function Lr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const c=v("div.slider-fill"),d=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},c,d),u=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const g=b=>{f=b,_(),a(f)},_=()=>{u.style.setProperty("--p",String(Qn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const T=h.getBoundingClientRect(),M=T.height,w=Qn((b.clientX-T.left-M/2)/(T.width-M),0,1),R=n+w*(t-n);return Qn(Math.round(R/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),u.classList.add("dragging");const T=p(b);T!==f&&g(T)}),h.addEventListener("pointermove",b=>{if(!u.classList.contains("dragging"))return;const T=p(b);T!==f&&g(T)});const m=()=>u.classList.remove("dragging");return h.addEventListener("pointerup",m),h.addEventListener("pointercancel",m),_(),{el:u,set(b){b!==f&&!u.classList.contains("dragging")&&(f=b,_())}}}function xb(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const c=n.getBoundingClientRect(),d=t.getBoundingClientRect(),h=s.offsetWidth,u=s.offsetHeight,f=d.top-c.top<u+16,g=Qn(d.right-c.left-h,10,c.width-h-10);s.style.left=`${g}px`,s.style.top=f?`${d.bottom-c.top+8}px`:`${d.top-c.top-u-8}px`;const _=Qn((d.left+d.width/2-c.left-g)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function yb(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Fc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const kc=.12;function Mb({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(c,d,h)=>{i.classList.remove("empty"),e.style.left=`${c*100}%`,e.style.top=`${d*100}%`,e.style.background=h},r=c=>{const d=c&&yb(c);if(!d){i.classList.add("empty");return}o(d.h/360,Qn((1-d.s)/(1-kc),0,1),Fc(d.h,d.s,1))},a=c=>{const d=i.getBoundingClientRect(),h=Qn((c.clientX-d.left)/d.width,0,1),u=Qn((c.clientY-d.top)/d.height,0,1),f=Fc(Math.min(359.9,h*360),1-u*(1-kc),1);o(h,u,f),t(f)};i.addEventListener("pointerdown",c=>{try{i.setPointerCapture(c.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(c)}),i.addEventListener("pointermove",c=>{s&&a(c)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",c=>{const d={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[c.key];if(!d)return;c.preventDefault();const h=Qn((parseFloat(e.style.left)||0)/100+d[0],0,1),u=Qn((parseFloat(e.style.top)||0)/100+d[1],0,1),f=Fc(Math.min(359.9,h*360),1-u*(1-kc),1);o(h,u,f),t(f)}),r(n),{el:i,set(c){s||r(c)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=k0(s);i.appendChild(o)}),i},wb=(n,t={})=>{const i={...bb,...t};return k0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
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
 */const ap=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],cp={wxCloud:ow,wxCloudSun:sw,wxCloudMoon:ew,wxRain:nw,wxDrizzle:jb,wxStorm:tw,wxSnow:iw,wxFog:Jb,wxHail:Qb,wxArrow:Ww,wxGauge:xw,wxWind:CS,pin:Bw,power:tS,sun:ap,sofa:gS,film:pw,moon:$w,door:cw,ceiling:Tw,pendant:Pw,spots:ep,floor:Cw,table:Aw,strip:rp,chandelier:yw,sconce:Lw,track:_S,linear:np,cove:Kw,mirror:eS,garden:mw,downlight:Kb,pictureLight:_w,stepLight:vw,uplight:SS,lantern:Rw,cluster:Eb,ring:RS,flood:ap,utensils:US,pencil:jw,wand:kS,car:Fb,evCharger:fw,curtain:Yw,shutter:Nb,cool:mS,heat:tp,dry:hw,fan:zc,auto:iS,wind:HS,leaf:Nw,down:Gb,back:Vb,plus:Qw,minus:np,thermo:TS,sliders:fS,check:Hb,home:ww,settings:lS,ac:Qf,folder:gw,plug:ip,dim:wS,bright:bS,tv:DS,bed:Db,palette:qw,sparkles:rp,close:GS,shield:cS,link:Uw,copy:aw,chat:Gw,book:Ub,terminal:ES,rotate:sS,globe:Mw,laptop:Dw,clock:Zb,box:Bc,download:dw,undo:IS,activity:Sb,key:Ew,external:Rb,camera:Ob,stop:MS,homeassistant:Sw,phone:pS,radar:sp,ok:Yb,alert:qb,next:$b,unlink:NS,spinner:Fw,bridge:op,bulb:ep,list:Ow,trash:LS,fit:rS,redo:nS,map:zw,opening:lw,furniture:Ab,layers:Iw,stairs:Xb,rotateCw:oS,zoomIn:WS,zoomOut:XS,split:yS,duplicate:rw,window:Tb,room:xS,switch:AS,outlet:ip,ceilingFan:zc,speaker:vS,soundbar:Pb,appliance:Bc,washer:lp,dryer:lp,fridge:Bc,maximize:Hw,minimize:Vw,lock:kw,presence:sp,bike:Ib,floorFan:zc,zap:$S,chart:Bb,pie:zb,arrowDown:Cb,arrowUp:Lb,router:op,network:Xw,wifi:zS,wifiOff:BS,cctv:kb,hdd:bw,server:aS,leak:uw,gas:tp,co2:Qf,valve:VS,siren:dS,warning:PS,volume:OS,muted:FS,play:Jw,pause:Zw,skipBack:uS,skipFwd:hS,up:Wb};function St(n,t=18,e=1.8){const i=wb(cp[n]||cp.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const tu="house3d.theme",uo={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},Ku="acs";let eu=Ku;const nu=new Set;function iu(){try{return localStorage.getItem(tu)}catch{return null}}function B0(){const n=iu();return uo[n]?n:uo[eu]?eu:Ku}function su(){return uo[B0()]}function qS(n){return nu.add(n),()=>nu.delete(n)}let dp=!1;function YS(){if(dp)return;dp=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Zu(){const n=B0(),t=uo[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(YS(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of nu)i(t,n);return t}function KS(n){return eu=uo[n]?n:Ku,Zu()}function up(n){try{n&&uo[n]?localStorage.setItem(tu,n):localStorage.removeItem(tu)}catch{}return Zu()}const Ks={isp:{name:"Provider router",icon:"router",hub:!0},router:{name:"Router",icon:"router",hub:!0},switch:{name:"Switch",icon:"network",hub:!0},ap:{name:"Access point",icon:"wifi",hub:!1},camera:{name:"Camera",icon:"cctv",hub:!1},nvr:{name:"Recorder (NVR)",icon:"hdd",hub:!1},server:{name:"Server",icon:"server",hub:!1},device:{name:"Device",icon:"laptop",hub:!1}},z0=new Set(["on","home","online","connected","true","up"]);function ZS(n,t){if(!n.entity)return{status:t.has(n.id)?"off":"on",linked:!1};const e=Ve()?.states?.[n.entity];return!e||e.state==="unavailable"||e.state==="unknown"?{status:"unknown",linked:!0}:{status:z0.has(String(e.state).toLowerCase())?"on":"off",linked:!0,since:e.last_changed}}function hp(n){if(!n)return"";const t=Math.round((Date.now()-new Date(n).getTime())/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`}function jS(n,t){const e=t.network,i=new Set,s=v("div.netmap.hidden",{role:"dialog","aria-label":"Network"}),o=v("div.nm-scroll"),r=v("div.nm-stage"),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("nm-links"),r.append(l),o.append(r);const c=v("div.nm-title"),d=v("div.nm-sum"),h=v("div.nm-speed");s.append(v("div.nm-head",v("div",c,d),h,v("button.round.nm-close",{"aria-label":"Close the network map",onclick:()=>M()},St("close",18,2.2))),o),n.append(s);let u=0,f=!1;const g=()=>new Map(e.nodes.map(w=>[w.id,w])),_=w=>e.nodes.filter(R=>(R.parent||"internet")===w);function p(){const w=o.clientWidth||s.clientWidth||800,R=w<600,z=R?Math.max(118,Math.floor((w-24-116)/2)):230,E=R?50:52,x=R?58:64,S=R?54:132,k=w/2,O=[],G=A=>{for(const F of _(A))Ks[F.type]?.hub&&(O.push(F),G(F.id))};G("internet");const H=[];let U=120;const B=new Map([["internet",{x:R?36:k,y:46,r:26}]]);if(R){const y=w-78-12,P=56;U=108;for(const L of O){const Y=L.type==="isp"?22:26;B.set(L.id,{x:36,y:U+Y,r:Y,side:!0}),U+=Y*2+14;for(const Q of _(L.id).filter(ot=>!Ks[ot.type]?.hub))H.push({n:Q,x:78,y:U,w:y,h:48,side:1}),B.set(Q.id,{x:78,y:U+24,card:!0,bus:36}),U+=P;U+=18}return{W:w,H:U+20,cx:36,hubs:O,placed:H,pos:B,phone:R}}for(const A of O){const F=_(A.id).filter(Lt=>!Ks[Lt.type]?.hub),y=F.filter((Lt,X)=>X%2===0),P=F.filter((Lt,X)=>X%2===1),Y=Math.max(y.length,P.length,1)*x,Q=U+Math.max(Y/2,50),ot=A.type==="isp"?26:34;B.set(A.id,{x:k,y:Q,r:ot});const Mt=(Lt,X)=>Lt.forEach((J,Rt)=>{const qt=Q-(Lt.length-1)*x/2+Rt*x-E/2,ht=X<0?k-S-z:k+S;H.push({n:J,x:ht,y:qt,w:z,h:E,side:X}),B.set(J.id,{x:X<0?ht+z:ht,y:qt+E/2,card:!0})});Mt(y,-1),Mt(P,1),U=Q+Math.max(Y/2,50)+(R?70:74)}return{W:w,H:U+20,cx:k,hubs:O,placed:H,pos:B,phone:R}}function m(){if(!e)return;const w=p(),R=g(),z=new Map(e.nodes.map(y=>[y.id,ZS(y,i)])),E=y=>{let P=R.get(y)?.parent;for(;P&&P!=="internet";){if(z.get(P)?.status==="off")return!1;P=R.get(P)?.parent}return!0},x=y=>{const P=z.get(y);return E(y)?P.status:"lost"},S=e.internet?(()=>{const y=Ve()?.states?.[e.internet];return y?z0.has(String(y.state).toLowerCase())?"on":"off":"unknown"})():"on";r.style.height=`${w.H}px`,l.setAttribute("viewBox",`0 0 ${w.W} ${w.H}`),l.setAttribute("width",w.W),l.setAttribute("height",w.H);const k=[],O=(y,P,L,Y)=>{const Q=w.pos.get(y),ot=w.pos.get(P);if(!Q||!ot)return;let Mt;if(ot.card&&ot.bus!=null)Mt=`M${Q.x},${Q.y+(Q.r||0)} L${Q.x},${ot.y-12} Q${Q.x},${ot.y} ${Q.x+12},${ot.y} L${ot.x},${ot.y}`;else if(ot.card){const Lt=Q.x+Math.sign(ot.x-Q.x)*(Q.r||0),X=(Lt+ot.x)/2;Mt=`M${Lt},${Q.y} C${X},${Q.y} ${X},${ot.y} ${ot.x},${ot.y}`}else Mt=`M${Q.x},${Q.y+(Q.r||0)} L${ot.x},${ot.y-(ot.r||0)}`;k.push(`<path class="nm-wire ${L}" d="${Mt}"/><path class="nm-flow ${L}" d="${Mt}"/>`)};for(const y of e.nodes)O(y.parent||"internet",y.id,`${x(y.id)}${(y.parent||"internet")==="internet"&&S==="off"?" off":""}${Ks[y.type]?.hub?" trunk":""}`);l.innerHTML=k.join("");for(const y of r.querySelectorAll(".nm-node, .nm-card, .nm-globe"))y.remove();const G=w.pos.get("internet");r.append(v(`div.nm-globe.${S}`,{style:{left:`${G.x}px`,top:`${G.y}px`}},St("globe",24,2),v("span.nm-glabel",`Internet${e.provider?` · ${e.provider}`:""}`)));for(const y of w.hubs){const P=w.pos.get(y.id),L=z.get(y.id),Y=x(y.id);r.append(v(`div.nm-node.${Y}${y.type==="isp"?".isp":""}${P.side?".side":""}`,{style:{left:`${P.x}px`,top:`${P.y}px`,"--r":`${P.r}px`},onclick:()=>b(y)},v("span.nm-hub",St(Ks[y.type].icon,y.type==="isp"?20:26,2)),v("span.nm-hlabel",v("b",y.name),v("small",Y==="off"?`Down${L.since?` · ${hp(L.since)}`:""}`:Y==="lost"?"Unreachable":y.model||Ks[y.type].name))))}for(const y of w.placed){const P=z.get(y.n.id),L=x(y.n.id),Y=L==="off"?`Not answering${P.since?` · ${hp(P.since)}`:""}`:L==="lost"?"Unreachable":L==="unknown"?"No data":[y.n.ip,P.linked?"online":"not monitored"].filter(Boolean).join(" · ");r.append(v(`div.nm-card.${L}${y.side<0?".left":".right"}`,{style:{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`},onclick:()=>b(y.n)},v("span.nm-ico",St(L==="off"&&y.n.type==="ap"?"wifiOff":Ks[y.n.type]?.icon||"laptop",17,2)),v("span.nm-txt",v("b",y.n.name),v("small",Y)),v("span.nm-dot")))}const H=e.nodes.filter(y=>x(y.id)==="off"),U=e.nodes.filter(y=>x(y.id)==="lost");c.textContent="Network",d.replaceChildren(S==="off"?v("span.bad","No internet"):H.length?v("span.bad",`${H.length} not working · ${H.map(y=>y.name).join(", ")}${U.length?` · ${U.length} unreachable`:""}`):v("span.ok",`All ${e.nodes.length} devices working`));const B=y=>{const P=y&&Ve()?.states?.[y],L=Number(P?.state);return Number.isFinite(L)?Math.round(L):null},A=B(e.download),F=B(e.upload);h.replaceChildren(...A!=null||F!=null?[v("span",St("arrowDown",14,2.4),`${A??"–"}`),v("span",St("arrowUp",14,2.4),`${F??"–"}`),v("small","Mbit/s")]:[])}function b(w){w.entity||(i.has(w.id)?i.delete(w.id):i.add(w.id),m())}function T(){e&&(f=!0,s.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),m(),clearInterval(u),u=setInterval(m,3e3))}function M(){f=!1,s.classList.add("hidden"),document.documentElement.classList.remove("netmap-open"),clearInterval(u)}return window.addEventListener("resize",()=>{f&&m()}),window.addEventListener("keydown",w=>{f&&w.key==="Escape"&&M()}),{open:T,close:M,get isOpen(){return f},available:!!e?.nodes?.length}}const H0={t1:.68,t2:.87,t3:1.06,t4:1.74,t5:2.18,t6:2.35,t7:2.89,from:"August 2026"};function wr(n,t=H0){const e=Math.max(0,n);return e<=50?e*t.t1:e<=100?50*t.t1+(e-50)*t.t2:e<=650?Math.min(e,200)*t.t3+Math.max(0,Math.min(e,350)-200)*t.t4+Math.max(0,e-350)*t.t5:e<=1e3?e*t.t6:e*t.t7}const fp=[50,100,200,350,650,1e3],Or={ceiling:18,pendant:12,spots:18,floor:10,table:7,strip:9,chandelier:40,sconce:6,track:24,linear:18,cove:9,mirror:12,garden:8,downlight:7,pictureLight:6,stepLight:2,uplight:8,lantern:8,cluster:20,ring:24,flood:30},JS=new Set(["strip","cove","linear"]),QS={tv:90,soundbar:25,speaker:10,fan:45,floorFan:45,ceilingFan:55,washer:500,dryer:2e3,fridge:60,appliance:300,bike:250,evCharger:7e3},G0=1200;function Hc(n){return Number.isFinite(n.watts)&&n.watts>0?n.watts:n.kind==="ac"||n.ac?G0:Or[n.type]!=null?JS.has(n.type)?Or[n.type]*(n.length||1):Or[n.type]:QS[n.type]??0}const tE=(n,t)=>n==="climate"?t!=="off"&&t!=="unavailable"&&t!=="unknown":n==="media_player"?!["off","standby","unavailable","unknown"].includes(t):t==="on";function eE(n,t){const e=t.a||{};return n==="light"?Number.isFinite(e.brightness)?Math.max(.05,e.brightness/255):1:n==="climate"?e.hvac_action?["cooling","heating","drying"].includes(e.hvac_action)?1:e.hvac_action==="fan"?.08:.05:.65:1}const Yo=["Air conditioning","Lighting","Devices"];async function nE(n,t,e){const i=Math.ceil((e-t)/864e5)||1,s=Array.from({length:Math.max(i,new Date(t.getFullYear(),t.getMonth()+1,0).getDate())},()=>[0,0,0]),o=new Array(24).fill(0),r=(u,f,g,_)=>{const p=Yo.indexOf(_);for(let m=u;m<f;){const b=new Date(m),T=Math.min(f,new Date(b.getFullYear(),b.getMonth(),b.getDate(),b.getHours()+1).getTime()),M=(T-m)/36e5*g,w=Math.floor((new Date(b.getFullYear(),b.getMonth(),b.getDate())-t)/864e5);s[w]&&(s[w][p]+=M/1e3),o[b.getHours()]+=M/1e3,m=T}},a=Ve(),l=[...new Set(n.map(u=>u.entity))],c=l.length?await a.callWS({type:"history/history_during_period",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:l,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):{};let d=e.getTime();const h=new Map;for(const u of n){const f=c[u.entity]||[],g=u.entity.split(".")[0];let _=0,p=0,m=null,b={};for(let T=0;T<f.length;T++){const M=f[T];M.a&&(b={...b,...M.a});const w=Math.max(t.getTime(),(M.lu??M.lc)*1e3),R=Math.min(e.getTime(),T+1<f.length?(f[T+1].lu??f[T+1].lc)*1e3:e.getTime());if(T===0&&(d=Math.min(d,w)),R<=w||!tE(g,M.s))continue;const z=(R-w)/36e5,E=u.watts*eE(g,{a:b});_+=z,p+=z*E,r(w,R,E,u.cat),m=R}h.set(u.id,{hours:_,kwh:p/1e3,lastOn:m})}return{usage:h,firstData:new Date(d),daily:s,hourly:o}}async function iE(n,t,e,i){const s=Ve(),o=n.filter(h=>h.cat==="Lighting");if(!o.length)return{count:0,kwh:0,byAuto:new Map};let r=[];try{r=await s.callWS({type:"logbook/get_events",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:[...new Set(o.map(h=>h.entity))]})}catch{}const a=new Map;for(const h of r)a.has(h.entity_id)||a.set(h.entity_id,[]),a.get(h.entity_id).push(h);let l=0,c=0;const d=new Map;for(const h of o){const u=(a.get(h.entity)||[]).sort((f,g)=>f.when-g.when);u.forEach((f,g)=>{if(f.state!=="off"||!(f.context_domain==="automation"||f.context_event_type==="automation_triggered"))return;const _=u.slice(g+1).find(M=>M.state==="on"),p=_?_.when*1e3:e.getTime(),b=Math.min(i,Math.max(0,(p-f.when*1e3)/36e5))*h.watts/1e3;l++,c+=b;const T=f.context_name||"An automation";d.set(T,(d.get(T)||0)+b)})}return{count:l,kwh:c,byAuto:d}}const sE="http://www.w3.org/2000/svg",tn=(n,t={},e=[])=>{const i=document.createElementNS(sE,n);for(const[s,o]of Object.entries(t))i.setAttribute(s,o);for(const s of e)i.append(s);return i},so=["ac","light","dev"],V0=n=>{if(!(n>0))return 1;const t=n/4,e=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(s=>s*e).find(s=>s>=t)*4},pp=(n,t,e,i,s)=>(s=Math.min(s,e/2,i),`M${n},${t+i}V${t+s}Q${n},${t} ${n+s},${t}H${n+e-s}Q${n+e},${t} ${n+e},${t+s}V${t+i}Z`);function oE(n,{days:t,perDay:e,month:i,start:s,tip:o}){const u=n.slice(0,t.total).map(T=>T.reduce((M,w)=>M+w,0)),f=V0(Math.max(...u,i===0?e:0,.001)),g=t.total,_=676/g,p=Math.max(2,_*.22),m=T=>12+264*(1-T/f),b=tn("svg",{viewBox:"0 0 720 300",class:"en-chart",role:"img","aria-label":"Energy each day"});for(let T=0;T<=4;T++){const M=f*T/4;b.append(tn("line",{x1:36,x2:712,y1:m(M),y2:m(M),class:"en-grid"}));const w=f/4,R=w>=1?0:w>=.1?1:w>=.01?2:3;b.append(tn("text",{x:30,y:m(M)+3,class:"en-axis","text-anchor":"end"},[document.createTextNode(M.toFixed(R))]))}for(let T=0;T<g;T++){const M=36+T*_+p/2,w=_-p,R=new Date(s.getFullYear(),s.getMonth(),T+1),z=i===0&&T>=t.done,E=tn("g",{class:`en-bar${z?" future":""}`});if(z)E.append(tn("path",{d:pp(M,m(e),w,m(0)-m(e),4),class:"en-proj"}));else{let S=0;const k=n[T].map((O,G)=>({v:O,ci:G})).filter(O=>O.v>0);k.forEach((O,G)=>{const H=m(S),U=m(S+O.v),B=G===k.length-1,A=Math.max(0,H-U-(G?2:0));E.append(B?tn("path",{d:pp(M,U,w,A,4),class:`en-fill ${so[O.ci]}`}):tn("rect",{x:M,y:U,width:w,height:A,class:`en-fill ${so[O.ci]}`})),S+=O.v})}const x=tn("rect",{x:36+T*_,y:12,width:_,height:264,class:"en-hit"});x.addEventListener("pointerenter",S=>o.show(S,z?`<b>${R.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b><span>about ${vi(e)} (projected)</span>`:`<b>${R.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b>${Yo.map((k,O)=>n[T][O]>0?`<span><i class="${so[O]}"></i>${k} ${vi(n[T][O])}</span>`:"").join("")}<span class="t">Total ${vi(u[T])}</span>`)),x.addEventListener("pointermove",S=>o.move(S)),x.addEventListener("pointerleave",()=>o.hide()),E.append(x),b.append(E),(T===0||(T+1)%5===0)&&b.append(tn("text",{x:36+T*_+_/2,y:293,class:"en-axis","text-anchor":"middle"},[document.createTextNode(String(T+1))]))}return i===0&&t.done<g&&b.append(tn("text",{x:712,y:m(e)-5,class:"en-axis en-projlabel","text-anchor":"end"},[document.createTextNode("projected")])),b}function rE(n,t){const r=2*Math.PI*62,a=tn("svg",{viewBox:"0 0 160 160",class:"en-donut",role:"img","aria-label":"Share by kind"});a.append(tn("circle",{cx:80,cy:80,r:62,class:"en-donut-track","stroke-width":20}));let l=0;for(const c of n){const d=c.kwh/(t||1)*r,h=n.length>1?Math.min(3,d/2):0;a.append(tn("circle",{cx:80,cy:80,r:62,class:`en-donut-seg ${so[Yo.indexOf(c.c)]}`,"stroke-width":20,"stroke-dasharray":`${Math.max(0,d-h)} ${r}`,"stroke-dashoffset":String(-l),transform:"rotate(-90 80 80)"})),l+=d}return a.append(tn("text",{x:80,y:78,class:"en-donut-big","text-anchor":"middle"},[document.createTextNode(vi(t).replace(" kWh",""))])),a.append(tn("text",{x:80,y:96,class:"en-axis","text-anchor":"middle"},[document.createTextNode("kWh")])),a}function aE(n,t,e){const c=n.map(T=>T/Math.max(1,t)),d=V0(Math.max(...c,.001)),h=T=>8+344*T/23,u=T=>14+114*(1-T/d),f=c.map((T,M)=>`${M?"L":"M"}${h(M).toFixed(1)},${u(T).toFixed(1)}`).join(""),g=tn("svg",{viewBox:"0 0 360 150",class:"en-chart en-hours",role:"img","aria-label":"Average use by hour of the day"});g.append(tn("line",{x1:8,x2:352,y1:u(0),y2:u(0),class:"en-grid"})),g.append(tn("path",{d:`${f}L${h(23)},${u(0)}L${h(0)},${u(0)}Z`,class:"en-area"})),g.append(tn("path",{d:f,class:"en-line"}));for(const T of[0,6,12,18,23])g.append(tn("text",{x:h(T),y:144,class:"en-axis","text-anchor":T===0?"start":T===23?"end":"middle"},[document.createTextNode(T===23?"24":String(T).padStart(2,"0"))]));const _=c.indexOf(Math.max(...c));g.append(tn("circle",{cx:h(_),cy:u(c[_]),r:4,class:"en-peak"})),g.append(tn("text",{x:Math.min(350,Math.max(38,h(_))),y:u(c[_])-7,class:"en-axis en-peaklabel","text-anchor":"middle"},[document.createTextNode(`peak ${String(_).padStart(2,"0")}:00`)]));const p=tn("line",{y1:14,y2:128,class:"en-cross",visibility:"hidden"}),m=tn("circle",{r:4,class:"en-peak",visibility:"hidden"});g.append(p,m);const b=tn("rect",{x:0,y:0,width:360,height:150,class:"en-hit"});return b.addEventListener("pointermove",T=>{const M=g.getBoundingClientRect(),w=Math.max(0,Math.min(23,Math.round(((T.clientX-M.left)/M.width*360-8)/(344/23))));p.setAttribute("x1",h(w)),p.setAttribute("x2",h(w)),p.setAttribute("visibility","visible"),m.setAttribute("cx",h(w)),m.setAttribute("cy",u(c[w])),m.setAttribute("visibility","visible"),e.show(T,`<b>${String(w).padStart(2,"0")}:00–${String((w+1)%24).padStart(2,"0")}:00</b><span>${vi(c[w])} on an average day</span>`)}),b.addEventListener("pointerleave",()=>{e.hide(),p.setAttribute("visibility","hidden"),m.setAttribute("visibility","hidden")}),g.append(b),g}function lE(n){const s=2*Math.PI*34;return tn("svg",{viewBox:"0 0 84 84",class:"en-ring"},[tn("circle",{cx:42,cy:42,r:34,class:"en-ring-track"}),tn("circle",{cx:42,cy:42,r:34,class:"en-ring-fill","stroke-dasharray":`${Math.min(100,n)/100*s} ${s}`,transform:"rotate(-90 42 42)"}),tn("text",{x:42,y:48,class:"en-ring-txt","text-anchor":"middle"},[document.createTextNode(`${Math.round(n)}%`)])])}const Zs=n=>`${n>=100?Math.round(n).toLocaleString("en-US"):n.toFixed(n>=10?0:1)} EGP`,vi=n=>`${n>=100?Math.round(n):n.toFixed(n>=10?1:2)} kWh`,Gc=n=>n>=10?`${Math.round(n)} h`:n>=1?`${n.toFixed(1)} h`:`${Math.round(n*60)} min`;function cE(n,t){const e=v("div.netmap.energy.hidden",{role:"dialog","aria-label":"Energy"}),i=v("div.nm-scroll.en-body"),s=v("div.nm-sum"),o=v("div.en-tabs");e.append(v("div.nm-head",v("div",v("div.nm-title","Energy"),s),o,v("button.round.nm-close",{"aria-label":"Close energy",onclick:()=>f()},St("close",18,2.2))),i),n.append(e);const r=v("div.en-tip",{hidden:!0});e.append(r);const a={show(g,_){r.innerHTML=_,r.hidden=!1,this.move(g)},move(g){const _=e.getBoundingClientRect(),p=g.clientX-_.left,m=g.clientY-_.top,b=r.offsetWidth;r.style.left=`${Math.min(_.width-b-8,Math.max(8,p+14))}px`,r.style.top=`${Math.max(8,m-r.offsetHeight-12)}px`},hide(){r.hidden=!0}};let l=!1,c=0;function d(){const g=Ve(),_=[],p=new Set;new Map(t.lights.map(m=>[m.id,m]));for(const m of t.lights){const b=m.link?.service==="homeassistant"&&m.link.id;if(!b||!g?.states?.[b])continue;let T=Hc(m);if(m.plate&&(T=t.lights.filter(w=>w.poweredBy===m.id).reduce((w,R)=>w+Hc(R),0)||(Number.isFinite(m.watts)?m.watts:0)),!T||["leak","gas","co2","valve","siren","presence","curtain","shutter"].includes(m.type))continue;p.add(b);const M=Or[m.type]!=null||m.plate&&t.lights.some(w=>w.poweredBy===m.id&&Or[w.type]!=null);_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:T,cat:M?"Lighting":"Devices",energy:m.energy||null,plan:!0})}for(const m of t.acs){const b=m.link?.id;!b||!g?.states?.[b]||p.has(b)||(p.add(b),_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:Hc({...m,ac:!0}),cat:"Air conditioning",energy:m.energy||null,plan:!0}))}if(t.energyAll!==!1)for(const[m,b]of Object.entries(g?.states||{})){if(p.has(m))continue;const T=m.split(".")[0];T!=="light"&&T!=="climate"||Array.isArray(b.attributes?.entity_id)||_.push({id:m,name:b.attributes?.friendly_name||m,room:null,entity:m,watts:T==="climate"?G0:10,cat:T==="climate"?"Air conditioning":"Lighting",plan:!1})}return _}async function h(){const g=new Date,_=new Date(g.getFullYear(),g.getMonth()-c,1),p=c?new Date(g.getFullYear(),g.getMonth(),1):g,m=_.toLocaleString("en-US",{month:"long",year:"numeric"});o.replaceChildren(v(`button.pill${c===0?".on":""}`,{onclick:()=>{c=0,h()}},"This month"),v(`button.pill${c===1?".on":""}`,{onclick:()=>{c=1,h()}},"Last month")),s.textContent=`${m} · working it out…`,i.replaceChildren(v("div.en-loading","Reading Home Assistant’s history…"));const b=d();if(!b.length){s.textContent=m,i.replaceChildren(v("div.en-empty","No lamps or ACs linked to Home Assistant yet."));return}let T,M,w,R,z;try{({usage:T,firstData:M,daily:R,hourly:z}=await nE(b,_,p)),w=await iE(b,_,p,t.energySaveCap||2)}catch(ht){i.replaceChildren(v("div.en-empty",`Could not read the history: ${ht.message||ht}`));return}if(!l)return;const E=b.map(ht=>({...ht,...T.get(ht.id)})).filter(ht=>ht.hours>.01).sort((ht,Jt)=>Jt.kwh-ht.kwh),x=E.reduce((ht,Jt)=>ht+Jt.kwh,0),S=Math.max(1/24,(p-Math.max(_.getTime(),M.getTime()))/864e5),k=new Date(_.getFullYear(),_.getMonth()+1,0).getDate(),O=(p-_)/864e5,G=M.getTime()-_.getTime()>864e5,H=c===0?x/S*k:x,U=wr(H),B=["Air conditioning","Lighting","Devices"].map(ht=>({c:ht,kwh:E.filter(Jt=>Jt.cat===ht).reduce((Jt,he)=>Jt+he.kwh,0)})).filter(ht=>ht.kwh>0),A=B.find(ht=>ht.c==="Lighting")?.kwh||0;s.textContent=`${m}${G?` · history from ${M.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}`:""}`;const F=v("div.en-big",v("div.en-stat",v("small",c===0?"Used so far":"Used"),v("b",vi(x)),v("span",`${E.length} devices measured`)),c===0?v("div.en-stat",v("small","By the end of the month"),v("b",vi(H)),v("span",`at today’s pace · ${vi(x/S)} a day`)):null,v("div.en-stat.money",v("small",c===0?"Bill for this (estimate)":"Cost (estimate)"),v("b",Zs(U)),v("span",`home tariff, ${H0.from}`))),y=c===0?Math.min(k,Math.floor((p-_)/864e5)+1):k,P=v("div.en-legend",...B.map(ht=>v("span",v(`i.${so[Yo.indexOf(ht.c)]}`),v("b",ht.c),v("small",`${Math.round(ht.kwh/(x||1)*100)}% · ${vi(ht.kwh)}`)))),L=v("div.en-charts",v("div.en-card.en-daily",v("div.en-card-head",St("chart",18,2.2),v("b","Each day"),v("small","kWh")),v("div.en-legend.inline",...B.map(ht=>v("span",v(`i.${so[Yo.indexOf(ht.c)]}`),ht.c))),oE(R,{days:{total:k,done:y-1},perDay:x/S,month:c,start:_,tip:a})),v("div.en-card.en-split",v("div.en-card-head",St("pie",18,2.2),v("b","Where it goes")),v("div.en-split-body",rE(B,x),P)),v("div.en-card.en-hourcard",v("div.en-card-head",St("clock",18,2.2),v("b","Through the day"),v("small","average day")),aE(z,S,a))),Y=v("div.en-card.en-save",v("div.en-card-head",St("leaf",18,2.2),v("b","Saved by automations")),w.count?[v("div.en-save-row",lE(w.kwh/(A+w.kwh||1)*100),v("div.en-save-big",v("b",vi(w.kwh)),v("span",`${Zs(wr(H+w.kwh*(c===0?k/S:1))-U)} saved · ${Math.round(w.kwh/(A+w.kwh||1)*100)}% of the lighting`))),v("p",`Motion sensors and timers turned lamps off ${w.count} times. Counted as if each lamp would otherwise have stayed on until it was next used, at most ${t.energySaveCap||2} h.`),v("div.en-autos",...[...w.byAuto.entries()].sort((ht,Jt)=>Jt[1]-ht[1]).slice(0,4).map(([ht,Jt])=>v("div",v("span",ht),v("b",vi(Jt)))))]:v("p","No lamp was switched off by an automation in this period. Motion sensors in corridors, bathrooms and stairs, or an auto-off timer, are where lamps are most often left on.")),Q=[],ot=E[0];ot&&x>0&&Q.push(`${ot.name} used the most: ${Math.round(ot.kwh/x*100)}% (${vi(ot.kwh)}, ${Gc(ot.hours)}).`);const Mt=E.filter(ht=>ht.cat==="Air conditioning");Mt.length&&Q.push(`ACs are ${Math.round(Mt.reduce((ht,Jt)=>ht+Jt.kwh,0)/(x||1)*100)}% of the total. A degree warmer when cooling, and switching them off with the windows or when nobody is in, cut this the most.`);const Lt=E.filter(ht=>ht.cat==="Lighting"&&ht.hours/Math.max(1,S)>8).slice(0,3);Lt.length&&Q.push(`On more than 8 hours a day: ${Lt.map(ht=>`${ht.name} (${Gc(ht.hours/Math.max(1,S))}/day)`).join(", ")}. A motion sensor or an auto-off timer would catch these.`);const X=fp.find(ht=>H<ht&&H>ht*.85)??fp.find(ht=>H>ht&&H<ht*1.12);if(c===0&&X){const ht=Math.min(H,X-1);Q.push(H>X?`On course for ${Math.round(H)} kWh, just over the ${X} kWh line: ${Math.ceil(H-X+1)} kWh less this month would bring the bill to about ${Zs(wr(X-1))} instead of ${Zs(U)}.`:`On course for ${Math.round(H)} kWh, close to the ${X} kWh line: crossing it would raise the bill from about ${Zs(wr(ht))} to ${Zs(wr(X+1))}.`)}G&&Q.push(`Home Assistant keeps only ${Math.max(1,Math.round(O-(M-_)/864e5))} days of history here, so the month is worked out from them. Keeping 35 days (recorder → purge_keep_days) gives whole months.`);const J=(ht,Jt,...he)=>v("div.en-card",v("div.en-card-head",St(Jt,18,2.2),v("b",ht)),...he),Rt=E[0]?.kwh||1,qt=v("div.en-list",...E.slice(0,40).map(ht=>v(`div.en-row.${ht.cat.split(" ")[0].toLowerCase()}`,v("span.en-name",v("b",ht.name),v("small",`${ht.cat}${ht.plan?"":" · not on the plan"} · ${ht.watts} W`),v("span.en-meter",v(`i.${so[Yo.indexOf(ht.cat)]}`,{style:{width:`${Math.max(1.5,ht.kwh/Rt*100)}%`}}))),v("span.en-h",Gc(ht.hours)),v("span.en-k",vi(ht.kwh)),v("span.en-c",Zs(ht.kwh*(U/(H||1)))))));i.replaceChildren(v("div.en-wrap",F,L,v("div.en-grid",Y,J("What would help","sparkles",v("ul.en-tips",...Q.map(ht=>v("li",ht))))),J("Each device","list",v("div.en-row.en-headrow",v("span.en-name","Device"),v("span.en-h","On"),v("span.en-k","Energy"),v("span.en-c","Cost")),qt),v("p.en-note","Worked out from how long each device was on in Home Assistant and its power (set it per device in the editor; LED lamps and 1.5 HP ACs are assumed otherwise). The cost is the home tariff for this energy alone, not the whole meter.")))}function u(){l=!0,e.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),h()}function f(){l=!1,e.classList.add("hidden"),document.documentElement.classList.remove("netmap-open")}return window.addEventListener("keydown",g=>{l&&g.key==="Escape"&&f()}),{open:u,close:f}}let _n=null,Ko=null;function dE(){try{_n||=new(window.AudioContext||window.webkitAudioContext),_n.state==="suspended"&&_n.resume();const n=_n.createBuffer(1,1,22050),t=_n.createBufferSource();t.buffer=n,t.connect(_n.destination),t.start(0)}catch{}}const uE=()=>!_n||_n.state!=="running";if(typeof window<"u")for(const n of["pointerdown","touchend","keydown"])window.addEventListener(n,dE,{capture:!0,passive:!0});function hE(n=.22){if(!Ko)try{_n||=new(window.AudioContext||window.webkitAudioContext),_n.state==="suspended"&&_n.resume();const t=_n.createGain();t.gain.value=0,t.gain.linearRampToValueAtTime(n,_n.currentTime+.25);const e=_n.createBiquadFilter();e.type="lowpass",e.frequency.value=2400,e.connect(t),t.connect(_n.destination);const i=_n.createOscillator();i.type="triangle",i.frequency.value=.62;const s=_n.createGain();s.gain.value=400,i.connect(s);const o=[["sawtooth",0],["square",6]].map(([r,a])=>{const l=_n.createOscillator();l.type=r,l.frequency.value=1050,l.detune.value=a,s.connect(l.frequency);const c=_n.createGain();return c.gain.value=r==="square"?.35:.5,l.connect(c),c.connect(e),l.start(),l});i.start(),Ko={out:t,lfo:i,voices:o}}catch{Ko=null}}function fE(){if(!Ko||!_n)return;const{out:n,lfo:t,voices:e}=Ko;Ko=null;const i=_n.currentTime;n.gain.cancelScheduledValues(i),n.gain.setValueAtTime(n.gain.value,i),n.gain.linearRampToValueAtTime(0,i+.2),setTimeout(()=>{try{t.stop(),e.forEach(s=>s.stop()),n.disconnect()}catch{}},300)}const ou="house3d:kiosk",ru="house3d-kiosk",pE=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,mE=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function $0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function mp(n,t){if(!n||n.getElementById(ru))return!!n;const e=document.createElement("style");return e.id=ru,e.textContent=t,n.appendChild(e),!0}function gp(n){n?.getElementById(ru)?.remove()}const ju=()=>{try{return localStorage.getItem(ou)==="1"}catch{return!1}};function W0(){const{main:n,root:t}=$0(),e=mp(n,pE),i=mp(t,mE);return e&&i}function X0(){const{main:n,root:t}=$0();gp(n),gp(t)}function gE(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function vE(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function _E(){const n=!ju();try{n?localStorage.setItem(ou,"1"):localStorage.removeItem(ou)}catch{}return n?(gE(),{on:n,ok:W0()}):(X0(),vE(),{on:n,ok:!0})}function xE(){if(ju()){let n=0;const t=setInterval(()=>{(W0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",X0)}const un=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),Vc="house3d_auto_",yE=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],$c=n=>String(Math.abs(n)).padStart(2,"0"),jr=n=>JSON.parse(JSON.stringify(n??null)),nn=n=>n==null?[]:Array.isArray(n)?n:[n],ms=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Fi=null,ja=null;function au(){return Fi?Promise.resolve(Fi):ja||(ja=(async()=>{const n=Ve(),t=_=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(b=>{m||(m=!0,p(b))},{type:_}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),c=_=>l[`component.${_}.title`]||ms(_),d={...o,...r,...a},h=(_,p,m)=>{const[b,T]=p.split(".");return d[`component.${b}.${_}.${T}.${m}`]},u=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:c(_.split(".")[0]),name:h("triggers",_,"name")||ms(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:m=>h("triggers",_,`fields.${m}.name`)||ms(m)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:c(_.split(".")[0]),name:h("conditions",_,"name")||ms(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:m=>h("conditions",_,`fields.${m}.name`)||ms(m)})),g=[];for(const[_,p]of Object.entries(n.services))for(const[m,b]of Object.entries(p)){const T=`${_}.${m}`;g.push({key:T,kind:"service",group:c(_),name:h("services",T,"name")||b.name||ms(m),desc:h("services",T,"description")||b.description||"",def:b,field:M=>h("services",T,`fields.${M}.name`)||b.fields?.[M]?.name||ms(M)})}return Fi={triggers:u,conditions:f,actions:g,domainName:c},Fi})(),ja)}function Ju(){const n=Ve(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const El=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function q0(n){const t=nn(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||nn(i.domain).includes(e.domain))&&(!i.device_class||nn(i.device_class).includes(e.dc))):()=>!0}function Qr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Ju().filter(i);let r=e?nn(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),c=v("div.au-chips"),d=()=>{un(c,...(e?r:r?[r]:[]).map(u=>v("span.au-chip",El(o.find(f=>f.id===u))||u,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==u):null,d(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const u=a.value.trim().toLowerCase(),f=(u?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(u)):o).slice(0,u?10:6);un(l,...f.map(g=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,g.id])]:g.id,a.value="",un(l),d(),t(r)}},v("b",g.name),v("small",g.area||g.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>un(l),150)),d(),v("div.au-picker",c,a,l)}const Wn=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>un(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},Ms=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),to=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function Tl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const ME=n=>`${n<0?"-":""}${$c(Math.floor(Math.abs(n)/3600))}:${$c(Math.floor(Math.abs(n)%3600/60))}:${$c(Math.abs(n)%60)}`;function Fr(n,t,{signed:e=!1}={}){const i=Tl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(ME((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?Wn([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,Ms(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),Ms(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),Ms(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Jr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function Al(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",Ms(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Wn([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return to(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Fr(t(),e,{signed:o.mode==="offset"});case"select":{const r=nn(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,ms(a)]);if(o.multiple){const a=()=>nn(t()),l=v("div.disp-seg"),c=()=>un(l,...r.map(([d,h])=>v(`button.pill${a().includes(d)?".on":""}`,{onclick:()=>{const u=a();e(u.includes(d)?u.filter(f=>f!==d):[...u,d]),c()}},h)));return c(),l}return r.length<=8?Wn(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?Wn([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):Wn([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Qr(t(),e,{multi:!!o.multiple,filter:q0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=nn(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const c=l.target.value;e([1,3,5].map(d=>parseInt(c.slice(d,d+2),16)))}})}case"color_temp":return v("div.au-line",Ms(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=nn(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",Wn([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),Ms(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?Wn(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Jr(t(),e)}}function bE(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),Al(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,c]of Object.entries(a.fields))s.push([l,c]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=jr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},St("sliders",13),`More options (${s.length})`);for(const[l,c]of s)r.append(o(l,c));i.append(a,r)}return i}const Y0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],K0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],Z0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],wE={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function SE(n,t){const e=n==="trigger"?Fi.triggers:n==="condition"?Fi.conditions:Fi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?Y0:n==="condition"?K0:Z0).map(p=>({...p,group:i,kind:"classic"})),...e],r=wE[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const c=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),d=v("div.au-groups"),h=v("div.au-cat");let u=null;const f=p=>{u.remove(),t(p)},g=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=c.value.trim().toLowerCase();un(d,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,c.value="",_()}},b)));const m=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;un(h,m.length?m.map(g):v("div.au-note","Nothing found"))};c.addEventListener("input",_),u=v("div.au-overlay",{onclick:p=>{p.target===u&&u.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>u.remove()},St("close",15))),c,d,h)),_(),document.body.append(u),c.focus()}function EE(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=jr(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function TE(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Fi.actions.find(c=>c.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:Z0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Fi.triggers:Fi.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&nn(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?Y0:K0).find(o=>o.key===e)?.name||ms(e),sub:"Classic",classic:e}}const Ja=new WeakSet,AE=n=>{const t=nn(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Ve()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function Ni(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=TE(n,o),l=o.enabled===!1,c=Ja.has(o),d=AE(o),h=()=>{c?Ja.delete(o):Ja.add(o),s()};return v(`div.au-step${l?".off":""}${c?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:c?"Open":"Fold",onclick:h},St(c?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${d?" · "+d:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},St("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},St(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,jr(o)),s()}},St("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},St("close",13)))),c?null:j0(n,o,a))};function s(){un(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await au(),SE(n,o=>{t.forEach(a=>Ja.add(a));const r=EE(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},St("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function CE(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Qr(nn(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:q0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const Cl=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function j0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?CE(t,e.it.def.target):null,bE(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),Al({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Wn([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Qr(nn(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),to(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),to(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),Fr(t.for,i=>{Tl(i)?t.for=i:delete t.for})));case"numeric_state":return J0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),to(nn(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Wn([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),to(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Jr(t,i=>Cl(t,i),4)}if(n==="condition"||e.block==="condition")return RE(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),Fr(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),Ni("trigger",t.wait_for_trigger=nn(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),Fr(t.timeout,i=>{Tl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),Wn([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),Ni("condition",t.if=nn(t.if)),v("div.au-sub","Then"),Ni("action",t.then=nn(t.then)),v("div.au-sub","Else (optional)"),Ni("action",t.else=nn(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>un(o,s()==="count"?v("div.au-line",v("span","Times"),Ms(i.count,a=>{i.count=a||1},{min:1,width:70})):Ni("condition",i[s()]=nn(i[s()])));return r(),v("div.au-fields",Wn([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),Ni("action",i.sequence=nn(i.sequence)))}case"parallel":return Ni("action",t.parallel=nn(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),to(t.stop,i=>{t.stop=i}));default:return Jr(t,i=>Cl(t,i),4)}}function J0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Qr(nn(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),Ms(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),Ms(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function RE(n){const t=n.condition;if(t==="state"&&nn(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Qr(nn(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Wn([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),Fr(n.for,i=>{Tl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return J0(n);if(t==="time"){const i=()=>nn(n.weekday),s=v("div.disp-seg"),o=()=>un(s,...yE.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(c=>c!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),Al({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),Al({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return Ni("condition",n.conditions=nn(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),to(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),Wn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Wn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Fi.conditions.find(i=>i.key===t);return e?j0("condition",n,{it:e}):Jr(n,i=>Cl(n,i),4)}function LE(){const n=Ju(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Ve()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${El(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${El(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const Q0=()=>Object.keys(Ve()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function PE(n){const t=Ve(),e=Q0();if(!e)throw new Error("no-ai");const i=Ju().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${El(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function DE(n,t){const e=Ve();if(!e?.callApi||!e.user?.is_admin){un(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}au();function i(){un(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(Vc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(Vc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),c=v("button.pill.primary",{onclick:()=>h()},St("sparkles",14),"Make it"),d=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!Q0()){un(d,St("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}c.disabled=!0,un(d,St("spinner",14),v("span","Thinking…"));try{const g=await PE(f);un(d),t.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){un(d,St("alert",14),v("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{c.disabled=!1}}const u=(f,g)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",St("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},St("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},St("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},St("pencil",15)):null,g?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},St("trash",15)):null)};un(n,v("div.au-ai",l,v("div.au-ai-row",c,v("button.pill",{onclick:()=>s(null,null)},St("plus",14),"Build step by step"))),d,v("div.field-label",v("span","Ideas")),v("div.au-ideas",LE().map(f=>v("button.au-idea-btn",{onclick:()=>s(jr(f.cfg),null)},St("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>u(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>u(f,!1))):null)}async function s(o,r){un(n,v("div.au-note",St("spinner",14)," Loading Home Assistant’s triggers and actions…")),await au();const a=o?jr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=nn(a.triggers??a.trigger),delete a.trigger,a.conditions=nn(a.conditions??a.condition),delete a.condition,a.actions=nn(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),c=v("div.au-editor");let d=!1;const h=()=>{if(d){un(c,Jr(a,T=>Cl(a,T),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),g=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=T=>T.scrollIntoView({block:"start",behavior:"smooth"}),m=v("div.au-jump"),b=()=>un(m,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(g)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));b(),c.addEventListener("au-changed",b),un(c,m,f,Ni("trigger",a.triggers),g,Ni("condition",a.conditions),_,Ni("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Wn([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,T=>{a.mode=T}))};async function u(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(g){t.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${f[g].error}`);return}const _=r||`${Vc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}un(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Wn([[!1,"Simple"],[!0,"JSON"]],()=>d,f=>{d=f,h()})),c,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:u},St("check",15),"Save"))),un(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:u},St("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&c.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Wc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),IE=["sun","moon","bed","sofa","film","utensils","door","sparkles"],lu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],NE=[-60,-30,-15,0,15,30,60],UE=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function tm(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":lu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function OE(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Fn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function FE(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function vp(n,t,{remove:e=!1}={}){const i=Ve();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=OE(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=FE(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${tm(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function _p(){return structuredClone(await Np()||await vu())}function kE(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const c=v("div.disp-seg.rt-tabs"),d=()=>c.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([T,M])=>v(`button.pill${l===T?".on":""}`,{onclick:()=>{l=T,d(),h()}},M))),h=()=>l==="autos"?DE(s,{toast:e.toast,headSlot:r}):p(),u=[a,c,s],f=n.lights.filter(T=>!T.dumb&&!(T.plate&&!Fn(T))),g=new Map(n.rooms.map(T=>[T.id,T.name])),_=new Map;for(const T of f)_.has(T.room)||_.set(T.room,[]),_.get(T.room).push(T);function p(){r.replaceChildren();const T=n.scenes;Wc(s,v("button.pill.primary.rt-new",{onclick:()=>{m(null)}},St("plus",15),"New scene"),T.length?v("div.rt-list",T.map(M=>v("div.rt-row",v("span.rt-ic",St(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?tm(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},St("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(M)},St("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},St("trash",15))))):null,v("div.sheet-note",St("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(T){const M=T?structuredClone({...T,routine:T.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},w=M.routine.when;w.days||=lu.map(([F])=>F),w.at||="22:30",w.offset??=0;const R=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:F=>{M.name=F.target.value}}),z=v("div.disp-seg"),E=()=>z.replaceChildren(...IE.map(F=>v(`button.pill.rt-icon${M.icon===F?".on":""}`,{onclick:()=>{M.icon=F,E()}},St(F,16)))),x=v("div.rt-devices"),S=()=>x.replaceChildren(...[..._].map(([F,y])=>v("div.rt-room",v("div.rt-room-head",v("b",g.get(F)||F),v("button.pill",{onclick:()=>{for(const P of y)M.lights[P.id]={on:!0,...P.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),v("button.pill",{onclick:()=>{for(const P of y)M.lights[P.id]={on:!1};S()}},"All off"),v("button.pill",{onclick:()=>{for(const P of y)delete M.lights[P.id];S()}},"Not in scene")),y.map(P=>{const L=M.lights[P.id],Y=L?L.on?"on":"off":"skip",Q=Mt=>{Mt==="skip"?delete M.lights[P.id]:Mt==="off"?M.lights[P.id]={on:!1}:M.lights[P.id]={on:!0,...P.capabilities.includes("brightness")?{brightness:L?.brightness??1}:{}},S()},ot=Y==="on"&&P.capabilities.includes("brightness")?Lr({min:5,max:100,step:1,value:Math.round((L.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Mt=>{M.lights[P.id].brightness=Mt/100}}).el:null;return v(`div.rt-dev${Y!=="skip"?".picked":""}`,{"data-id":P.id},v("div.rt-dev-top",v("span.rt-dev-ic",St(P.type,15)),v("span.rt-dev-name",P.name,Fn(P)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Mt,Lt])=>v(`button.pill${Y===Mt?".on":""}`,{onclick:()=>Q(Mt)},Lt)))),ot)})))),k=v("div.disp-seg"),O=v("div.rt-when"),G=()=>{k.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([y,P])=>v(`button.pill${w.kind===y?".on":""}`,{onclick:()=>{w.kind=y,G()}},P)));const F=v("div.disp-seg",lu.map(([y,P])=>v(`button.pill${w.days.includes(y)?".on":""}`,{onclick:()=>{w.days=w.days.includes(y)?w.days.filter(L=>L!==y):[...w.days,y],w.days.length||(w.days=[y]),G()}},P)));Wc(O,w.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:w.at,oninput:y=>{w.at=y.target.value||"22:30"}}):null,w.kind==="sunset"||w.kind==="sunrise"?v("div.disp-seg",NE.map(y=>v(`button.pill${w.offset===y?".on":""}`,{onclick:()=>{w.offset=y,G()}},y===0?"On time":`${y>0?"+":"−"}${Math.abs(y)} min`))):null,w.kind!=="none"?v("div.field-label",v("span","Days")):null,w.kind!=="none"?F:null)},H=new Set(f.map(F=>F.id)),U=t.on(F=>{if(!x.isConnected){U();return}if(F.type!=="light"||!H.has(F.id))return;const y=f.find(Y=>Y.id===F.id),P=t.state.lights[F.id];M.lights[F.id]=P.on?{on:!0,...y.capabilities.includes("brightness")&&P.brightness!=null?{brightness:P.brightness}:{}}:{on:!1},S();const L=x.querySelector(`[data-id="${CSS.escape(F.id)}"]`);L&&(L.scrollIntoView({block:"nearest",behavior:"smooth"}),L.classList.add("flash"),setTimeout(()=>L.classList.remove("flash"),900))}),B=v("button.pill.primary",{onclick:()=>A()},St("check",15),"Save");async function A(){if(!M.name.trim()){e.toast("Give the scene a name"),R.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}B.disabled=!0;try{const F=await _p();F.scenes||=[],M.name=M.name.trim(),M.id||=`${UE(M.name)}_${Math.random().toString(36).slice(2,6)}`;const y={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...w}}};w.kind==="none"&&(y.routine.when={kind:"none"});const P=F.scenes.findIndex(Y=>Y.id===M.id);P>=0?F.scenes[P]={...F.scenes[P],...y}:F.scenes.push(y);const L=await vp(y,t);await ed(F),e.toast(L.skipped?"Saved in House 3D (Home Assistant automations need an admin)":L.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${L.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(F){B.disabled=!1,e.toast(`Could not save: ${F?.message||F}`)}}Wc(s,v("div.field-label",v("span","Name")),R,v("div.field-label",v("span","Icon")),z,v("div.field-label",v("span","Lights")),v("div.rt-tip",St("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const F of f){const y=t.state.lights[F.id];y?.on&&(M.lights[F.id]={on:!0,...F.capabilities.includes("brightness")&&y.brightness!=null?{brightness:y.brightness}:{}})}S(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const F of f)M.lights[F.id]={on:!1};S()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},S()}},"Clear")),x,v("div.field-label",v("span","When")),k,O,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),B)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>A()},St("check",15),"Save")),E(),S(),G(),R.focus()}async function b(T){if(confirm(`Delete “${T.name}”? Its Home Assistant scene and automation go too.`))try{const M=await _p();M.scenes=(M.scenes||[]).filter(w=>w.id!==T.id),await vp(T,t,{remove:!0}),await ed(M),e.toast(`${T.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return d(),h(),{nodes:u,update(){}}}const cu={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},Js=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,du=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,Xc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},BE={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},zE={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},xp=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],HE="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",yp="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",GE="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Sr=new Yt("#17274f"),VE=["curtain","shutter","car","evCharger","bike"],$E=n=>!n.device&&!n.plate&&!VE.includes(n.type),Qs=new Yt,qc=n=>`#${n.getHexString()}`;function Qa(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=Js(n,t);return e!=null?`${du(e)} · ${cu[Zr(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function WE(n,t){const e=Qn((n-t.min)/(t.max-t.min),0,1);return Qs.set("#1c4fc0").lerp(new Yt("#8a3d12"),e).clone()}function XE(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){Sr.set(su().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const c=new Map(t.rooms.map(D=>[D.id,D.name])),d=t.lights.filter(D=>!D.plate&&!D.dumb&&!D.device);let h=new Map,u=new Map;const f=[];function g(D,W){const lt=D.members.filter(wt=>e.lightCfg.get(wt)?.critical);if(!lt.length){m.toggle(D,W);return}for(const wt of D.members)lt.includes(wt)||e.setLight(wt,{on:W});rt(`${D.name}: left ${lt.map(wt=>e.lightCfg.get(wt).name).join(", ")} as it is (critical)`)}let _=0;const p=D=>(D?.link?.id||"").startsWith("media_player.");let m=null,b=new Map;const T=new Map(t.rooms.map(D=>[D.id,D.level])),M=t.levels.length>1,w=v("canvas",{tabindex:-1}),R=v("div.tooltip"),z=v("div.home-sub"),E=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:He},St("power",21,2.2)),x=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},St("settings",17)),S=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(S,"scan")},St("camera",17)),k=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(k,"kiosk")},St(ju()?"minimize":"maximize",17));let O=null,G=null;const H=v("button.round",{title:"Energy","aria-label":"Energy",onclick:()=>{G?.open()}},St("zap",17)),U=v("button.round",{title:"Network map","aria-label":"Network map",hidden:!t.network,onclick:()=>{O?.open()}},St("network",17)),B=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Cn({kind:"routines",tab:"autos"})},St("wand",17)),A={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},F=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function y(D){const[W,lt]=A[D]||A.auto;F.title=lt,F.dataset.mode=D,F.replaceChildren(St(W,17))}y("auto");const P=v("div.alarms",{hidden:!0,role:"alert"});let L="";const Y=D=>c.get(D.room)||"";function Q(D,W){const lt=t.lights.filter(at=>at.type==="valve"&&at.medium==="gas"==(W==="gas")),wt=lt.filter(at=>at.room===D.room);return wt.length?wt:lt}let ot=!1;function Mt(){const D=t.lights.some(W=>W.type==="siren"&&r.lights[W.id]?.on);D||(ot=!1),D&&!ot?(hE(),uE()&&!Mt.told&&(Mt.told=!0,rt("The siren is sounding · tap the screen to hear it here"))):(fE(),Mt.told=!1)}const Lt="house3d.valveClosedAt",X="house3d.valveSnooze",J=D=>{try{return JSON.parse(localStorage.getItem(D)||"{}")}catch{return{}}},Rt=(D,W)=>{try{localStorage.setItem(D,JSON.stringify(W))}catch{}};function qt(D){const W=J(Lt),lt=J(X),wt=Date.now(),at=[];for(const mt of t.lights.filter(xt=>xt.type==="valve")){if(r.lights[mt.id]?.on){delete W[mt.id],delete lt[mt.id];continue}const xt=Fn(mt)&&an(mt.link.id)?.last_changed;W[mt.id]||=xt?new Date(xt).getTime():wt;const ut=mt.medium==="gas"?"gas":"water";D.some(At=>At.type===(ut==="gas"?"gas":"leak"))||(lt[mt.id]||0)>wt||at.push({v:mt,medium:ut,since:W[mt.id]})}return Rt(Lt,W),Rt(X,lt),at}const ht=D=>{const W=Math.round((Date.now()-D)/6e4),lt=new Date(D).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});return W<1?"just now":W<60?`${W} min ago (${lt})`:W<1440?`${Math.floor(W/60)} h ${W%60} min ago (${lt})`:`${Math.floor(W/1440)} days ago`};setInterval(()=>{document.querySelector(".al-valve")&&(L="",Jt())},6e4);function Jt(){Mt();const D=[];for(const at of t.lights){if(!at.safety||at.type==="valve")continue;const mt=r.lights[at.id];mt?.on&&(at.type==="co2"&&(Js(at,mt)??0)<E0||D.push(at))}const W=qt(D),lt=D.map(at=>at.id).join("|")+"#"+t.lights.filter(at=>at.type==="valve").map(at=>r.lights[at.id].on?1:0).join("")+"#"+D.map(at=>Math.round(Js(at,r.lights[at.id])||0)).join(",")+"#"+W.map(at=>at.v.id).join("|");if(lt===L)return;D.some(at=>!L.split("#")[0].split("|").includes(at.id)),L=lt,P.hidden=!D.length&&!W.length,document.documentElement.classList.toggle("alarming",D.length>0);const wt=(at,mt)=>{const xt=Q(at,mt);if(!xt.length)return v("span.al-note",`No ${mt} valve on the plan`);const ut=xt.filter(At=>r.lights[At.id].on);return ut.length?v("button.al-act",{onclick:()=>{for(const At of ut)e.setLight(At.id,{on:!1}),l?.highlight(At.id,4)}},St("valve",15,2.2),`Close ${mt} valve`):v("span.al-done",St("ok",14,2.4),`${mt==="gas"?"Gas":"Water"} valve closed`)};P.replaceChildren(...D.map(at=>{const mt=r.lights[at.id],xt=Fn(at)?"":" (test)",[ut,At,Pt]=at.type==="leak"?["leak",`Water leak · ${Y(at)}${xt}`,wt(at,"water")]:at.type==="gas"?["gas",`Gas leak · ${Y(at)}${xt}`,wt(at,"gas")]:at.type==="co2"?["co2",`CO₂ ${du(Js(at,mt))} · ${cu[Zr(Js(at,mt))]} air · ${Y(at)}${xt}`,v("span.al-note","Open a window")]:["siren",`${at.name} sounding${xt}`,v("span.al-acts",v("button.al-act.ghost",{title:"Silence it on this device only",onclick:()=>{ot=!ot,Mt(),L="",Jt()}},St(ot?"volume":"muted",15,2.2),ot?"Sound here":"Mute here"),v("button.al-act",{onclick:()=>{e.setLight(at.id,{on:!1})}},"Stop"))];return v(`div.al-item.al-${at.type}`,v("button.al-what",{onclick:()=>{Ht(at.room),l?.highlight(at.id,5)}},v("span.al-icon",St(ut,17,2.2)),v("b",At)),Pt)}),...W.map(({v:at,medium:mt,since:xt})=>v(`div.al-item.al-valve.${mt}`,v("button.al-what",{onclick:()=>{Ht(at.room),l?.highlight(at.id,5)}},v("span.al-icon",St("valve",17,2.2)),v("span.al-txt",v("b",`${at.name} is closed`),v("small",`Closed ${ht(xt)} · is the ${mt==="gas"?"gas leak":"leak"} fixed?`))),v("span.al-acts",v("button.al-act.ghost",{title:"Ask again in 2 hours",onclick:()=>{const ut=J(X);ut[at.id]=Date.now()+2*36e5,Rt(X,ut),L="",Jt(),rt("Asking again in 2 hours")}},"Not yet"),v("button.al-act",{onclick:()=>{e.setLight(at.id,{on:!0}),l?.highlight(at.id,4),rt(`Opening ${at.name}`)}},"Fixed · open it")))))}const he=v("div.weather",{hidden:!0}),fe={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},be={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},Fe=["N","NE","E","SE","S","SW","W","NW"],Ee=(D,W=0)=>Number.isFinite(Number(D))?Number(D).toFixed(W):null;function Xe(D){if(!D||t.showWeather===!1){he.hidden=!0;return}he.hidden=!1;const W=Ee(D.temperature),lt=Ee(D.windSpeed),wt=Number.isFinite(Number(D.windBearing))?Fe[Math.round(Number(D.windBearing)/45)%8]:"",at=St("wxArrow",12,2.2);wt&&(at.style.transform=`rotate(${(Number(D.windBearing)+180)%360}deg)`);const mt=(t.city||D.city||"").trim(),xt=[mt?v("span.wx-city",{title:"City"},St("pin",13),mt):null,v("span.wx-now",St(fe[D.condition]||"wxCloud",17),v("b",W!=null?`${W}°`:"–"),v("span.wx-cond",be[D.condition]||D.condition)),lt!=null?v("span.wx-item",{title:"Wind"},St("wind",14),`${lt} ${D.windUnit}`,wt?v("span.wx-dir",at,wt):null):null,Ee(D.humidity)!=null?v("span.wx-item",{title:"Humidity"},St("dry",14),`${Ee(D.humidity)}%`):null].filter(Boolean);he.replaceChildren(...xt),he.classList.toggle("stale",!!D.stale),he.title=D.stale?`Weather service not answering. Last reading ${new Date(D.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:D.name?`Weather: ${D.name}`:"Weather"}const dn=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(dn,"layout")},St("split",17)),hn=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(hn,"agent")},St("sparkles",13,2.2),v("span","AI")),Te=v("div.scenes"),Je=v("div.groups");Je.style.display="none";const et=v("div.rooms"),fn=v("span.title"),Oe=v("div.grid"),$=v("section.panel",Te,Je,et,v("div.list-head",fn,v("button.pill",{onclick:()=>qe(!0)},"All on"),v("button.pill",{onclick:()=>qe(!1)},"All off")),v("div.devices",Oe));t.hideRoomList&&$.classList.add("no-list");const C=v("section.sheet.hidden");C.inert=!0;const st=v("div.panel-toast");function rt(D,W=null){st.replaceChildren(...W?[v("span.toast-ai",St("sparkles",13,2.2),W),v("span",D)]:[D]),st.classList.toggle("ai",!!W),st.classList.add("show"),clearTimeout(st.timer),st.timer=setTimeout(()=>st.classList.remove("show"),3200)}const vt=v("div.confirm.hidden"),Tt=v("div.ring.hidden"),Nt=new Map,_t=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},t.levels.map(D=>{const W=v("span.count.zero","0"),lt=v("button.floor",{"aria-label":D.name,onclick:()=>{bt(D.id)}},v("span",D.name),W);return Nt.set(D.id,{b:lt,count:W}),lt})),yt=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},St("fit",15,2)),Ot=v("div.card-clip",v("div.stage",w,_t,yt),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Ft()},St("home",17)),v("div",v("div.home-name",t.name),z)),hn,k,dn,S,F,H,U,B,x,E),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),he,P,R,$,C,st,vt,Tt),Vt=v("div.card.booting",v("div.notch"),Ot);n.replaceChildren(Vt),O=t.network?jS(Ot,t):null,G=cE(Ot,t);const Bt=new Map;for(const D of t.scenes){const W=v("button.scene",{onclick:()=>{e.applyScene(D.id)}},St(D.icon,19),D.name);Bt.set(D.id,W),Te.append(W)}Te.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Cn({kind:"routines"})}},St("plus",19),"New"));const Dt="house3d:room",ae=120*1e3,ce=()=>{try{return localStorage.getItem(Dt)||null}catch{return null}},ge=D=>{try{D?localStorage.setItem(Dt,D):localStorage.removeItem(Dt)}catch{}};let tt=Date.now();for(const D of["pointerdown","keydown","wheel"])n.addEventListener(D,()=>{tt=Date.now()},{capture:!0,passive:!0});function Ft(){a.sheet&&yi(),a.room!=="all"&&Ht("all"),l?.resetView()}function gt(){const D=ce();D&&It.has(D)&&a.room!==D&&Ht(D)}setInterval(()=>{!a.sheet&&ce()&&Date.now()-tt>ae&&gt()},15e3);const It=new Map;for(const D of[{id:"all",name:"All"},...t.rooms.filter(W=>!W.hidden&&W.active!==!1)]){const W=v("span.count.zero","0"),lt=v("button.room",{onclick:()=>{Ht(D.id)}},D.name,W);It.set(D.id,{b:lt,count:W}),et.append(lt)}function Ht(D){D!=="all"&&!It.has(D)||(a.room===D&&(D="all"),a.room=D,ci(),ve(),It.get(D).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(D==="all"?null:{kind:"room",id:D}))}function bt(D){a.room!=="all"&&T.get(a.room)!==D&&(a.room="all",ci()),l?.setLevel(D),ne(D)}function ne(D){a.level!==D&&(a.level=D,M&&a.room==="all"&&ci(),ve())}function ie(D){return a.room==="all"||D.room===a.room}function qe(D){if(a.room==="all"){e.setAllLights(D);return}for(const W of d)W.room===a.room&&!W.critical&&e.setLight(W.id,{on:D})}function He(){if(d.some(W=>r.lights[W.id].on)||Object.values(r.acs).some(W=>W.on)){e.setAllLights(!1);for(const W of Object.keys(r.acs))e.acCfg.get(W).critical||e.setAC(W,{on:!1})}else e.setAllLights(!0)}const yn=new Map;function An(D){const W=D.capabilities.includes("brightness"),lt=()=>D.capabilities.length>0||p(D)||h.has(D.id),wt=v("div.tile-sub"),at=ni?null:v("button.tile-more",{"aria-label":`${D.name} settings`,onclick:At=>{At.stopPropagation(),Cn({kind:"light",id:D.id})}},St("sliders",15)),mt=v(`div.tile${W?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":D.name},v("div.bubble",St(D.plate||D.device||D.capabilities.length?D.type:"plug",19)),v("div.tile-text",v("div.tile-name",D.name),wt),D.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},St("lock",14,2.2)):null,at,v("div.tile-level"));let xt=null;mt.addEventListener("pointerdown",At=>{if(At.target.closest(".tile-more")||At.button!==0)return;mt.setPointerCapture(At.pointerId);const Pt=r.lights[D.id];xt={x:At.clientX,y:At.clientY,start:Pt.on?Pt.brightness:0,moved:!1,step:null},mt.classList.add("pressed"),ni&&lt()&&(xt.hold=setTimeout(()=>{!xt||xt.moved||(xt=null,mt.classList.remove("pressed"),Cn({kind:"light",id:D.id}))},420))}),mt.addEventListener("pointermove",At=>{if(!xt)return;const Pt=At.clientX-xt.x;if(Math.hypot(Pt,At.clientY-xt.y)>8&&clearTimeout(xt.hold),!xt.moved&&W&&Math.abs(Pt)>6&&Math.abs(Pt)>Math.abs(At.clientY-xt.y)&&(xt.moved=!0,mt.classList.add("dragging")),xt.moved){const Zt=Qn(xt.start+Pt/mt.clientWidth,0,1),zt=Math.round(Zt*20);zt!==xt.step&&(xt.step,xt.step=zt),e.setLight(D.id,Zt<.04?{on:!1}:{on:!0,brightness:Zt})}});const ut=At=>{if(!xt)return;const Pt=!xt.moved&&At.type==="pointerup";clearTimeout(xt.hold),xt=null,mt.classList.remove("pressed","dragging"),Pt&&Hi(D.id)};return mt.addEventListener("pointerup",ut),mt.addEventListener("pointercancel",ut),mt.addEventListener("keydown",At=>{(At.key===" "||At.key==="Enter")&&(At.preventDefault(),Hi(D.id))}),{el:mt,cfg:D,kind:"light",update(){const At=r.lights[D.id];mt.classList.toggle("on",At.on),mt.style.setProperty("--c",qc(dl(At,Qs))),mt.style.setProperty("--level",At.on?String(At.brightness):"0");const Pt=u.get(D.id),Zt=Pt?`${Qa(D,At)} · off in ${S0(Pt.left)}`:Qa(D,At);wt.textContent=a.room==="all"&&!ni?`${Zt} · ${c.get(D.room)}`:Zt,mt.classList.toggle("timing",!!Pt),at&&(at.hidden=!lt())}}}function po(D){const W=v("div.tile-sub"),lt=v("div.value"),wt=v("div.bubble"),at=ut=>At=>{At.stopPropagation();const Pt=r.acs[D.id];e.setAC(D.id,{on:!0,target:Pt.target+ut})},mt=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":D.name,onclick:()=>Cn({kind:"ac",id:D.id})},wt,v("div.tile-text",v("div.tile-name",D.name),W),D.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},St("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:at(-1)},St("minus",15,2.2)),lt,v("button",{"aria-label":"Warmer",onclick:at(1)},St("plus",15,2.2))),v("button.mini-power",{"aria-label":`${D.name} power`,onclick:ut=>{ut.stopPropagation();const At=!r.acs[D.id].on;li(D,At,()=>{e.setAC(D.id,{on:At})})}},St("power",16,2.2)));mt.addEventListener("keydown",ut=>{ut.key==="Enter"&&Cn({kind:"ac",id:D.id})});let xt=null;return{el:mt,cfg:D,kind:"ac",update(){const ut=r.acs[D.id];mt.classList.toggle("on",ut.on),mt.classList.toggle("idle",ut.on&&ut.idle),mt.style.setProperty("--c",Jn[ut.mode]),xt!==ut.mode&&(wt.replaceChildren(St(D.type==="thermostat"?"thermo":ut.mode,19)),xt=ut.mode),lt.textContent=`${ut.target}°`,W.textContent=`${ut.on?ut.idle?"Idle":Xc[ut.mode]:"Off"} · Room ${ut.roomTemp.toFixed(ni?0:1)}°`}}}for(const D of t.acs)yn.set(D.id,po(D));const Ci=new Set(t.lights.filter(D=>Fn(D)).map(D=>D.id)),Ss=new Set(t.lights.filter(D=>D.plate).map(D=>D.id)),zi=D=>D.plate?Ci.has(D.id):D.dumb?Ci.has(D.poweredBy)&&Ss.has(D.poweredBy):!0;for(const D of t.lights)zi(D)&&yn.set(D.id,An(D));function Bs(D){if(l?.highlight(D.id,3),Fn(D)&&!String(D.link.id).startsWith("input_boolean.")){rt(`${D.name}: ${Qa(D,r.lights[D.id])}`);return}e.toggleLight(D.id);const W=r.lights[D.id];D.type==="co2"?rt(`Test: CO₂ ${du(Js(D,W))} · ${cu[Zr(Js(D,W))]} air (not linked to a sensor yet)`):rt(W.on?`Test: ${D.name} alarm (not linked to a sensor yet)`:`Test over: ${D.name}`)}function Hi(D){const W=e.lightCfg.get(D);if(Up.includes(W.type)){Bs(W);return}li(W,!r.lights[D].on,()=>{l?.lights.get(D)?.bump(),e.toggleLight(D)})}const ri=D=>["tv","soundbar"].includes(D?.type)||(D?.link?.id||"").startsWith("media_player."),ai=(D,W)=>D?.confirm===!0||ri(D)&&D?.confirm!==!1||!W&&D?.confirmOff===!0||["valve","siren"].includes(D?.type);function li(D,W,lt){if(!ai(D,W)){lt();return}const wt=()=>{vt.classList.add("hidden"),vt.replaceChildren()},[at,mt]=D.type==="valve"?[`${W?"Open":"Close"} ${D.name}?`,W?"Open":"Close"]:D.type==="siren"?[W?`Sound ${D.name}?`:`Stop ${D.name}?`,W?"Sound siren":"Stop"]:[`Turn ${D.name} ${W?"on":"off"}?`,W?"Turn on":"Turn off"];vt.replaceChildren(v("div.confirm-box",v("div.confirm-title",at),v("div.confirm-actions",v("button.pill",{onclick:wt},"Cancel"),v(`button.pill.primary${D.type==="siren"&&W?".danger":""}`,{onclick:()=>{wt(),lt()}},mt)))),vt.classList.remove("hidden"),vt.onclick=xt=>{xt.target===vt&&wt()}}function ci(){const D=[];let W=0;const lt=at=>{at.el.style.setProperty("--i",W++),D.push(at.el)},wt=[...t.levels].sort((at,mt)=>(mt.id===a.level)-(at.id===a.level));for(const at of wt){const mt=D.length;for(const xt of t.rooms){if(xt.level!==at.id||a.room!=="all"&&xt.id!==a.room)continue;const ut=[...yn.values()].filter(At=>At.cfg.room===xt.id);ut.length&&(a.room==="all"&&D.push(v("div.group-label",xt.name)),ut.filter(At=>At.kind==="ac").forEach(lt),ut.filter(At=>At.kind==="light").forEach(lt))}M&&a.room==="all"&&D.length>mt&&D.splice(mt,0,v("div.level-label",at.name))}D.length?ni&&t.lights.some(at=>at.capabilities.length&&ie(at))&&D.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):D.push(v("div.group-label","No devices in this room yet")),Oe.replaceChildren(...D),Oe.parentElement.scrollTop=0}let di=null;function Cn(D){a.sheet=D,D.kind==="group"&&m?.show(b.get(D.id),!0),di=D.kind==="routines"?kE(t,e,{sheetHead:ui,toast:rt,close:yi},{tab:D.tab||"scenes"}):D.kind==="display"?or():D.kind==="ac"?zs(D.id):D.kind==="group"?dt(D.id):p(e.lightCfg.get(D.id))?ct(D.id):Qt(D.id),clearInterval(_),di.live&&(_=setInterval(()=>di?.update(),1e3)),C.replaceChildren(...di.nodes),$.classList.add("hidden"),C.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),$.inert=!0,C.inert=!1,Vt.classList.add("detail"),Gt(),D.kind!=="display"&&D.kind!=="routines"&&i(D.kind==="ac"?D:{kind:"room",id:e.lightCfg.get(D.kind==="group"?b.get(D.id).members[0]:D.id).room}),ve()}function yi(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&m?.show(b.get(a.sheet.id),!1),a.sheet=null,di=null,C.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),$.classList.remove("hidden"),$.inert=!1,C.inert=!0,Vt.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),ve(),!0):!1}function ui(D,W,lt){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:yi},St("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",D),W),lt)}function Es(D){const W=v("span.num"),lt=v("div.big",W,v("small",D));let wt=null;return{el:lt,set(at,mt){lt.classList.toggle("off",mt),at!==wt&&(wt!==null&&(W.classList.remove("tick-up","tick-down"),W.offsetWidth,W.classList.add(at>wt?"tick-up":"tick-down")),W.textContent=at,wt=at)}}}function zs(D){const W=e.acCfg.get(D),lt=()=>r.acs[D],wt=Kt=>e.setAC(D,Kt),at=e.acCfg.get(D),mt=v("div.sheet-sub"),xt=v("button.round.power",{"aria-label":"Power",onclick:()=>{const Kt=!lt().on;li(at,Kt,()=>{wt({on:Kt})})}},St("power",21,2.2)),ut=Es("°C"),At=v("button.toggle-chip",{onclick:()=>{wt({eco:!lt().eco})}},St("leaf",17),"Eco Mode",v("span.switch")),Pt=Lr({min:W.min,max:W.max,value:lt().target,gradient:HE,labels:[`${W.min}°`,`${W.max}°`],onInput:Kt=>wt({on:!0,target:Kt})}),Zt=()=>e.acFeatures(D),zt=(Kt,Ze,Ue,on,pe)=>{const Ye=v("div.option-value");let ke=v("span");const Wt=v("button.option",{onclick:()=>{Wt.classList.add("open"),xb(Ot,Wt,on().map(_e=>({label:Ue[_e],selected:lt()[Kt]===_e,icon:lt()[Kt]===_e?St("check",16,2.4):null,action:()=>{wt(Kt==="mode"?{on:!0,mode:_e}:{[Kt]:_e})}})),{onClose:()=>Wt.classList.remove("open")})}},ke,v("span.corner",St("down",15,2.2)),v("div.option-label",Ze),Ye);let Ce=null;return{el:Wt,update(){Ye.textContent=Ue[lt()[Kt]];const _e=pe||lt().mode;if(Ce!==_e){const rn=St(_e,24,1.6);ke.replaceWith(rn),ke=rn,Ce=_e}}}},se=zt("mode","Mode",Xc,()=>Zt().modes,null),Re=zt("fan",ni?"Fan":"Fan speed",BE,()=>Zt().fans,"fan"),me=zt("swing","Airflow",zE,()=>$m,"wind"),Se=v("div.option-value"),We=v("button.option",{onclick:()=>{wt({sleep:!lt().sleep})}},St("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Se),ye=v("div.options",se.el,Re.el,We,me.el);return{nodes:[ui(W.name,mt,xt),v("div.readout",ut.el,At),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{wt({on:!0,target:lt().target-1})}},St("minus",18,2.2)),Pt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{wt({on:!0,target:lt().target+1})}},St("plus",18,2.2))),ye],update(){const Kt=lt(),Ze=Zt(),Ue=[[se.el,Ze.modes.length>0],[Re.el,Ze.fans.length>0],[We,Ze.sleep],[me.el,Ze.swing]];for(const[on,pe]of Ue)on.hidden=!pe;At.hidden=!Ze.eco,ye.style.gridTemplateColumns=`repeat(${Ue.filter(([,on])=>on).length||1}, 1fr)`,xt.classList.toggle("on",Kt.on),mt.replaceChildren(St("thermo",14),"Room ",v("b",`${Kt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:Kt.on?Jn[Kt.mode]:"rgba(255,255,255,.25)",boxShadow:Kt.on&&!Kt.idle?`0 0 8px ${Jn[Kt.mode]}`:"none"}})),ut.set(Kt.target,!Kt.on),Pt.set(Kt.target),At.classList.toggle("on",Kt.eco),se.update(),Re.update(),me.update(),We.classList.toggle("active",Kt.sleep),Se.textContent=Kt.sleep?"On":"Off"}}}function or(){const D=v("div.sheet-sub"),W=()=>l?l.graphics:gi();let lt=null;const wt=Wt=>{Qd(Wt),Sl(),l?.setGraphics(Wt)&&rt("This one takes effect after a refresh (button below)"),ke.update()},at=(Wt,Ce,_e)=>{const rn=v("div.disp-seg");return{el:rn,draw:()=>rn.replaceChildren(...Wt.map(([Ge,Ke])=>v(`button.pill${Ce()===Ge?".on":""}`,{onclick:()=>{_e(Ge)}},Ke)))}},mt=(()=>{const Wt=v("button.disp-toggle",{onclick:()=>{wt({maxFps:(W().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Wt,draw:()=>Wt.classList.toggle("on",(W().maxFps||0)>0)}})(),xt=(Wt,Ce,_e)=>{const rn=v("button.disp-toggle",{onclick:()=>{wt({[Wt]:!W()[Wt]})}},v("span.disp-knob"),v("span",v("b",Ce),_e?v("small",_e):null));return{el:rn,draw:()=>rn.classList.toggle("on",!!W()[Wt])}},ut=(()=>{const Wt=v("div.theme-row");return{el:Wt,draw:()=>Wt.replaceChildren(v(`button.theme-pick.theme-home${iu()?"":".on"}`,{onclick:()=>{up(null),ke.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(uo).map(([_e,rn])=>v(`button.theme-pick${iu()===_e?".on":""}`,{onclick:()=>{up(_e),ke.update()}},v("span.theme-sw",...rn.swatch.map(Gi=>v("i",{style:{background:Gi}}))),v("span",rn.name))))}})(),At=at([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],I0,Wt=>{cb(Wt),ke.update()}),Pt=at([[null,"Whole home"],...[...It.keys()].filter(Wt=>Wt!=="all").map(Wt=>[Wt,c.get(Wt)])],ce,Wt=>{ge(Wt),Wt&&gt(),ke.update()}),Zt=at([["low","Low power"],["full","Full"],["device","Device default"]],()=>O0()?Object.entries(Jd).find(([,Wt])=>Object.entries(Wt).every(([Ce,_e])=>gi()[Ce]===_e))?.[0]||null:"device",Wt=>{const Ce=Wt==="device"?ub():Qd(Jd[Wt]);Sl(),l?.setGraphics({...Ce})&&rt("This one takes effect after a refresh (button below)"),ke.update()}),zt=at([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>gi().pixelRatio,Wt=>wt({pixelRatio:Wt})),se=at([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>gi().motionPixelRatio>0?gi().motionPixelRatio:null,Wt=>wt({motionPixelRatio:Wt})),Re=at([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>gi().sharpFade??0,Wt=>wt({sharpFade:Wt})),me=at([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>gi().sunDetail,Wt=>wt({sunDetail:Wt})),Se=at([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>gi().lampShadowCap,Wt=>wt({lampShadowCap:Wt})),We=at([[0,"Off"],[4,"4×"]],()=>gi().glowSamples,Wt=>wt({glowSamples:Wt})),ye=[mt,xt("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),xt("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),xt("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),xt("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),xt("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],Kt=[xt("glow","Glow","bloom around lit lamps"),xt("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),xt("sunShadows","Sun shadows"),xt("windowLight","Window light","soft daylight beams"),xt("antialias","Smooth edges","MSAA; after a refresh"),xt("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Ze=v("span.disp-fps","—"),Ue=v("p.timer-note.disp-note.disp-fault"),on=v("button.pill",{onclick:async()=>{l&&(on.disabled=!0,Ze.textContent="measuring for 4 s…",lt=l.bench?await l.bench(4):{fps:await l.measure(3)},on.disabled=!1,ke.update())}},St("activity",14),"Benchmark"),pe=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},St("rotate",14),"Refresh dashboard (load updates)"),ke={nodes:[ui("Display",D,null),v("div.field-label",v("span","Theme")),ut.el,v("div.field-label",v("span","Layout")),At.el,v("div.field-label",v("span","Room on this device")),Pt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),Zt.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),zt.el,v("div.field-label",v("span","Resolution while moving")),se.el,v("div.field-label",v("span","Sharpen after moving")),Re.el,v("div.disp-toggles",Kt.map(Wt=>Wt.el)),v("div.field-label",v("span","Sun shadow detail")),me.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",ye.map(Wt=>Wt.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Se.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),We.el,v("div.disp-row",on,Ze),Ue,pe,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Wt=W();ut.draw(),At.draw(),Pt.draw(),Zt.draw(),zt.draw(),se.draw(),Re.draw(),me.draw(),Se.draw(),We.draw();for(const rn of[...Kt,...ye])rn.draw();D.replaceChildren(`${ys.gpu||"GPU unknown"} · started ${ys.low?"low power":"full"} (${ys.source})`),Ue.hidden=!Wt.fault,Ue.textContent=Wt.fault?`Graphics fallback: ${Wt.fault}. Refresh to try again.`:"";const Ce=Wt.size?`${Wt.size[0]}×${Wt.size[1]}`:"",_e=lt;Ze.textContent=_e==null?`drawing ${Ce} at ${Wt.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${_e.fps} fps`,_e.frameP90!=null?`p90 ${_e.frameP90} ms`:null,_e.calls!=null?`${_e.calls} draws`:null,_e.cpuMed!=null?`CPU ${_e.cpuMed} ms`:null,_e.renderPixelRatio?`while moving at ${_e.renderPixelRatio}× (${Ce})`:`${Ce} at ${Wt.drawnPixelRatio}×`,_e.fastShaders?`fast shaders ${Object.values(_e.fastShaders).filter(Boolean).length}/${Object.keys(_e.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return ke}const mo={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},Et=D=>D?.tvColour?{...D.tvColour}:{...mo},Dn=D=>D?.tvColour?t.lights.find(W=>W.id===D.tvColour.light&&W.follow):t.lights.find(W=>W.follow),Ts=()=>t.lights.filter(D=>(D.capabilities||[]).includes("color")&&D.link?.service==="homeassistant"&&String(D.link.id||"").startsWith("light.")),I=D=>!!an(`script.lamp_step_${String(D).split(".")[1]}`)||/KAJPLATS/i.test(lh(D));function Z(D){let W=!1;for(const lt of t.lights){if(lt.type!=="tv")continue;const wt=Dn(lt),at=an(Et(lt).target)?.state;if(!(!wt||!at)){if(at===D.link?.id)return wt.follow;wt.id===D.id&&(W=!0)}}return W?null:D.follow||null}function ft(D){const W=Et(D);if(!an(W.interval)&&!an(W.band))return null;const lt=Dn(D),wt=(pe,Ye)=>As("input_number","set_value",{value:Ye},pe).catch(ke=>rt(ke.message||String(ke))),at=pe=>t.lights.find(Ye=>Ye.link?.id===pe)?.name||an(pe)?.attributes?.friendly_name||pe,mt=()=>an(W.target)?an(W.target).state:null,xt=v("b"),ut=lt?v("button.disp-toggle",{onclick:pe=>{pe.currentTarget.classList.toggle("on"),As("input_boolean","toggle",{},lt.follow).catch(Ye=>rt(Ye.message||String(Ye)))}},v("span.disp-knob"),v("span",xt,v("small","takes the colour of the top of the screen"))):null,At=async pe=>{const Ye=an(W.target)?.attributes?.options||[];try{Ye.includes(pe)||await As("input_select","set_options",{options:[...Ye,pe]},W.target),await As("input_select","select_option",{option:pe},W.target)}catch(ke){rt(ke.message||String(ke))}},Pt=v("div.field-label",v("span","Light that follows")),Zt=v("div.tv-target");let zt=null;const se=()=>{const pe=mt();Pt.style.display=Zt.style.display=pe==null?"none":"";const Ye=Ts(),ke=JSON.stringify([pe,Ye.map(Ce=>[Ce.id,Ce.name])]);if(pe==null||ke===zt)return;zt=ke;const Wt=Ye.filter((Ce,_e)=>Ye.findIndex(rn=>rn.link.id===Ce.link.id)===_e).map(Ce=>[Ce.link.id,Ce.name]);if(Wt.some(([Ce])=>Ce===pe)||Wt.push([pe,at(pe)]),Wt.length<=4)Zt.replaceChildren(v("div.disp-seg",...Wt.map(([Ce,_e])=>v(`button.pill${Ce===pe?".on":""}`,{onclick:()=>{At(Ce)}},_e))));else{const Ce=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>At(Ce.value)},...Wt.map(([_e,rn])=>v("option",{value:_e},rn)));Ce.value=pe,Zt.replaceChildren(Ce)}},Re=(pe,Ye)=>{const ke=v("div.disp-seg");let Wt=null;return{row:ke,draw:()=>{const _e=Number(an(pe)?.state);_e!==Wt&&(Wt=_e,ke.replaceChildren(...Ye.map(([rn,Gi])=>v(`button.pill${_e===rn?".on":""}`,{onclick:()=>{wt(pe,rn)}},Gi))))}}},me=Re(W.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Se=Re(W.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),We=Re(W.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ye=v("div.field-label",v("span","Fade")),Kt=v("p.timer-note","This lamp can’t fade; steps only."),Ze=v("span"),Ue=v("span");return{el:v("div.tv-colour",ut,Pt,Zt,v("div.field-label",v("span","Colour sampled every"),Ze),me.row,v("div.field-label",v("span","Top band of the picture"),Ue),Se.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){ut?.classList.toggle("on",an(lt.follow)?.state==="on");const pe=mt();ut&&(xt.textContent=`${pe?at(pe):lt.name} follows the picture`),se();const Ye=!!(pe&&an(W.fade)),ke=Ye&&!I(pe);ye.style.display=We.row.style.display=ke?"":"none",Kt.style.display=Ye&&!ke?"":"none",Ye&&!ke&&(Kt.textContent=/KAJPLATS/i.test(lh(pe))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ke&&We.draw(),me.draw(),Se.draw();const Wt=Number(an(W.interval)?.state),Ce=Number(an(W.band)?.state);Ze.textContent=Number.isFinite(Wt)?Wt===0?"as fast as it can":`${Wt} s + sampling`:"—",Ue.textContent=Number.isFinite(Ce)?`top ${Ce} %`:"—"}}}function ct(D){const W=e.lightCfg.get(D),lt=W.link.id,wt=()=>an(lt),at=(Ge,Ke)=>oa(lt,Ge,Ke).catch(pn=>rt(`${W.name}: ${pn.message||pn.code||pn}`)),mt=v("div.sheet-sub"),xt=v("button.round.power",{"aria-label":"Power",onclick:()=>Hi(D)},St("power",21,2.2)),ut=Es("%"),At=[ui(W.name,mt,xt),v("div.readout",ut.el)];let Pt=0;const Zt=Lr({min:0,max:100,value:Math.round((wt()?.attributes?.volume_level??0)*100),gradient:yp,detent:5,onInput:Ge=>{Pt=Date.now(),ut.set(Ge,!1),clearTimeout(Zt.t),Zt.t=setTimeout(()=>at("volume_set",{volume_level:Ge/100}),150)}}),zt=v("button.round",{"aria-label":"Mute",onclick:()=>{at("volume_mute",{is_volume_muted:!wt()?.attributes?.is_volume_muted})}},St("speaker",18)),se=v("div.slider-row",zt,Zt.el,v("button.round",{"aria-label":"Louder",onclick:()=>{at("volume_up")}},St("plus",18))),Re=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>at("media_previous_track")},St("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{at("media_play_pause")}},St("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>at("media_next_track")},St("skipFwd",18,2.2))),me=Re.children[1],Se=v("select.media-select",{onchange:()=>at("select_source",{source:Se.value})}),We=v("select.media-select",{onchange:()=>at("select_sound_mode",{sound_mode:We.value})}),ye=v("label.media-field",v("span","Input"),Se),Kt=v("label.media-field",v("span","Sound mode"),We),Ze=v("div.sheet-note");let Ue=null,on=null,pe=null,Ye=null,ke=null,Wt=null;if(W.remote||W.volumeScript){const Ge=de=>As("remote","send_command",{command:de},W.remote).catch(mn=>rt(`Remote: ${mn.message||mn.code||mn}`)),Ke=de=>(W.volumeScript?As("script",W.volumeScript.replace(/^script\./,""),{steps:de}):oa(lt,de>0?"volume_up":"volume_down")).catch(mn=>rt(`Volume: ${mn.message||mn.code||mn}`)),pn=(de,mn,hi,rr="")=>{let Hs=0;const go=()=>{clearInterval(Hs),Hs=0};return v(`button.round${rr}`,{"aria-label":de,onpointerdown:rs=>{rs.preventDefault(),hi(),go(),Hs=setInterval(hi,260)},onpointerup:go,onpointerleave:go,onpointercancel:go,oncontextmenu:rs=>rs.preventDefault()},mn)},ei=(de,mn,hi,rr="")=>v(`button.round${rr}`,{"aria-label":de,onclick:()=>{hi()}},mn);on=W.volumeScript?t.lights.find(de=>de.type==="soundbar"&&de.room===W.room&&de.link?.service==="homeassistant"&&de.link.id.startsWith("media_player."))?.link.id||null:lt;const Mi=on;pe=v("div.vol-track",v("i.vol-fill")),Ye=v("span.vol-pct",""),ke=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Mi&&oa(Mi,"volume_mute",{is_volume_muted:!an(Mi)?.attributes?.is_volume_muted}).catch(de=>rt(`Mute: ${de.message||de.code||de}`))}},St("volume",20,2));let Vi=null;const Rn=de=>{const mn=pe.getBoundingClientRect();return Qn(1-(de.clientY-mn.top)/mn.height,0,1)},os=de=>{Pt=Date.now(),pe.style.setProperty("--v",String(de)),Ye.textContent=`${Math.round(de*100)}%`};pe.addEventListener("pointerdown",de=>{!Mi||an(Mi)?.attributes?.volume_level==null||(de.preventDefault(),pe.setPointerCapture(de.pointerId),Vi=!0,os(Rn(de)))}),pe.addEventListener("pointermove",de=>{Vi&&os(Rn(de))});const Yn=de=>{if(!Vi)return;Vi=null;const mn=Rn(de);os(mn),oa(Mi,"volume_set",{volume_level:Math.round(mn*100)/100}).catch(hi=>rt(`Volume: ${hi.message||hi.code||hi}`))};pe.addEventListener("pointerup",Yn),pe.addEventListener("pointercancel",()=>{Vi=null});const Ri=W.remote?v("div.dpad-ring",pn("Up",St("up",26,2.4),()=>Ge("DPAD_UP"),".arrow.up"),pn("Left",St("back",26,2.4),()=>Ge("DPAD_LEFT"),".arrow.left"),pn("Right",St("next",26,2.4),()=>Ge("DPAD_RIGHT"),".arrow.right"),pn("Down",St("down",26,2.4),()=>Ge("DPAD_DOWN"),".arrow.down"),ei("OK",v("span","OK"),()=>Ge("DPAD_CENTER"),".ok")):null;Wt=W.remote?ei("Play or pause",St("play",20,2.2),()=>Ge("MEDIA_PLAY_PAUSE")):null;const ta=W.remote?v("div.remote-keys",ei("Back",St("undo",20,2.2),()=>Ge("BACK")),ei("Home",St("home",20,2),()=>Ge("HOME")),Wt):null;Ue=v("div.remote-body",v("div.remote-main",Ri,ta),v("div.vol-pill",ke,pn("Volume up",St("plus",20,2.4),()=>Ke(1),".vol-key"),pe,pn("Volume down",St("minus",20,2.4),()=>Ke(-1),".vol-key"),Ye))}const Ce=W.type==="tv"?ft(W):null,_e=v("div.field-label",v("span","Volume")),rn=v("div.field-label",v("span","Playback"));At.push(...Ue?[v("div.field-label",v("span","Remote")),Ue]:[],_e,se,rn,Re,...Ce?[v("div.field-label",v("span","Backlight from the picture")),Ce.el]:[],ye,Kt,Ze);const Gi=(Ge,Ke,pn)=>{const ei=JSON.stringify(Ke);Ge.dataset.key!==ei&&(Ge.dataset.key=ei,Ge.replaceChildren(...Ke.map(Mi=>v("option",{value:Mi},Mi)))),pn!=null&&document.activeElement!==Ge&&(Ge.value=pn)};return{nodes:At,live:!0,update(){const Ge=wt(),Ke=Ge?.attributes||{},pn=r.lights[D].on;xt.classList.toggle("on",pn);const ei=[Ke.app_name,Ke.media_title].filter(Boolean).join(" · ");mt.replaceChildren(c.get(W.room)," · ",v("b",Ge?Ge.state==="unavailable"?"Offline":Ge.state[0].toUpperCase()+Ge.state.slice(1):"Not found"),ei?` · ${ei}`:"");const Vi=Ke.volume_level!=null&&!W.volumeScript&&!Ue;se.style.display=_e.style.display=Vi?"":"none",Vi&&Date.now()-Pt>2500&&(Zt.set(Math.round(Ke.volume_level*100)),ut.set(Math.round(Ke.volume_level*100),!pn||Ke.is_volume_muted)),Vi||ut.set(pn?100:0,!pn),At[1].style.display=Ue?"none":"",zt.classList.toggle("on",!!Ke.is_volume_muted);const Rn=Ge?.state==="playing";me.replaceChildren(St(Rn?"pause":"play",20,2.2)),Wt?.replaceChildren(St(Rn?"pause":"play",20,2.2));const os=["playing","paused","buffering"].includes(Ge?.state)||!!Ke.media_title;if(rn.style.display=Re.style.display=os?"":"none",pe){const Yn=on?an(on)?.attributes||{}:{},Ri=Yn.volume_level!=null;pe.classList.toggle("unknown",!Ri),Ri&&Date.now()-Pt>2500&&(pe.style.setProperty("--v",String(Yn.volume_level)),Ye.textContent=Yn.is_volume_muted?"muted":`${Math.round(Yn.volume_level*100)}%`),Ri||(Ye.textContent=""),ke.replaceChildren(St(Yn.is_volume_muted?"muted":"volume",20,2)),ke.classList.toggle("on",!!Yn.is_volume_muted)}ye.style.display=Array.isArray(Ke.source_list)&&Ke.source_list.length?"":"none",Array.isArray(Ke.source_list)&&Gi(Se,Ke.source_list,Ke.source),Kt.style.display=Array.isArray(Ke.sound_mode_list)&&Ke.sound_mode_list.length?"":"none",Array.isArray(Ke.sound_mode_list)&&Gi(We,Ke.sound_mode_list,Ke.sound_mode),Ze.textContent=Ge?`${lt}${Ke.source?` · input ${Ke.source}`:""}`:`${lt} is not in Home Assistant right now`,Ce?.update()}}}function dt(D){const W=b.get(D),lt=W.members.filter(mt=>r.lights[mt]),wt=[...new Set(lt.flatMap(mt=>e.lightCfg.get(mt).capabilities))],at=()=>r.lights[lt.find(mt=>r.lights[mt].on)||lt[0]];return Qt(lt[0],{name:W.name,caps:wt,s:at,set:mt=>{for(const xt of lt)e.setLight(xt,mt)},toggle:()=>{const mt=!lt.some(xt=>r.lights[xt].on);g(W,mt)},sub:()=>{const mt=lt.filter(xt=>r.lights[xt].on).length;return[`Group · ${lt.length} lamps`," · ",v("b",mt?`${mt} on`:"Off")]}})}function Ut(D){const W=h.get(D);if(!W)return null;const lt=v("span.timer-text"),wt=v("i"),at=(Zt,zt,se,Re)=>As(Zt,zt,se,Re).catch(me=>rt(me.message||String(me))),mt=[v("div.timer-line",St("clock",15,2.2),lt),v("div.timer-bar",wt)];let xt=null,ut=null;const At=W.tplink;if(At?.enabled||At?.minutes){const Zt=[];if(At.enabled&&(xt=v("button.disp-toggle.timer-auto",{onclick:()=>{at("switch","toggle",{},At.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),Zt.push(xt)),At.minutes){ut=v("span.timer-mins");const zt=se=>()=>{const Re=an(At.minutes),me=Re?.attributes||{},Se=Math.min(me.max??1440,Math.max(me.min??1,(Number(Re?.state)||0)+se));at("number","set_value",{value:Se},At.minutes)};Zt.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:zt(-15)},St("minus",16,2.4)),ut,v("button.round",{"aria-label":"15 minutes more",onclick:zt(15)},St("plus",16,2.4))))}mt.push(...Zt)}if(W.countdown){const Zt=()=>an(W.countdown),zt=()=>({s:1,sec:1,min:60,h:3600})[Zt()?.attributes?.unit_of_measurement]||1,se=Re=>()=>{at("number","set_value",{value:Math.round(Re/zt())},W.countdown)};mt.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:se(1800)},"30 min"),v("button.pill",{onclick:se(3600)},"1 h"),v("button.pill",{onclick:se(2*3600)},"2 h"),v("button.pill",{onclick:se(0)},"Cancel")))}for(const Zt of W.autos)mt.push(v("p.timer-note",`“${Zt.name}” switches it off ${Lc(Zt.delay)} after it comes on.`));const Pt=v("div.timer-box",...mt);return{el:Pt,update(){const Zt=u.get(D);if(Pt.classList.toggle("running",!!Zt),Zt)lt.replaceChildren("Turns off in ",v("b",x2(Zt.left)),v("span.timer-how",` · ${Zt.how}`)),wt.style.width=`${Math.max(0,Math.min(100,Zt.left/Zt.total*100))}%`;else{const zt=At?.enabled?an(At.enabled)?.state==="on":!!At,se=Number(an(At?.minutes)?.state);lt.replaceChildren(At&&zt&&se>0?`Auto-off ${Lc(se*60)} after it comes on`:W.autos.length?"Switched off by an automation after a while":At&&!zt?"Auto-off is off":"No timer running"),wt.style.width="0%"}if(xt?.classList.toggle("on",an(At.enabled)?.state==="on"),ut){const zt=Number(an(At.minutes)?.state);ut.textContent=Number.isFinite(zt)?`after ${Lc(zt*60)}`:"—"}}}}function Qt(D,W=null){const lt=W?{...e.lightCfg.get(D),name:W.name,capabilities:W.caps}:e.lightCfg.get(D),wt=W?W.s:()=>r.lights[D],at=W?W.set:Kt=>e.setLight(D,Kt),mt=lt.capabilities,xt=v("div.sheet-sub"),ut=v("button.round.power",{"aria-label":"Power",onclick:()=>W?W.toggle():Hi(D)},St("power",21,2.2)),At=Es("%"),Pt=[ui(lt.name,xt,ut),v("div.readout",At.el)],Zt={};mt.includes("brightness")&&(Zt.brightness=Lr({min:5,max:100,value:Math.round(wt().brightness*100),gradient:yp,detent:5,onInput:Kt=>at({on:!0,brightness:Kt/100})}),Pt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{at({on:!0,brightness:wt().brightness-.1})}},St("dim",18)),Zt.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{at({on:!0,brightness:wt().brightness+.1})}},St("bright",18)))));let zt=null;mt.includes("temp")&&(zt=v("span"),Zt.temp=Lr({min:2200,max:6500,step:100,value:wt().temp,gradient:GE,compact:!0,detent:500,onInput:Kt=>at({on:!0,temp:Kt})}),Pt.push(v("div.field-label",v("span","Colour temperature"),zt),v("div.slider-row",Zt.temp.el)));let se=null;const Re=W?null:Z(lt);Re&&(se=v("button.disp-toggle.follow",{onclick:()=>{se.classList.toggle("on"),As("input_boolean","toggle",{},Re).catch(Kt=>rt(Kt.message||String(Kt)))}},v("span.disp-knob"),v("span",v("b",lt.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Pt.push(se));const me=W?null:Ut(D);me&&Pt.push(me.el);let Se=[],We=null,ye=null;return mt.includes("color")?(ye=v("span"),We=Mb({value:wt().color,onInput:Kt=>at({on:!0,color:Kt})}),Se=xp.map(Kt=>v("button.swatch",{"aria-label":`Colour ${Kt}`,vars:{"--sw":Kt},onclick:()=>{at({on:!0,color:Kt})}})),Pt.push(v("div.field-label",v("span","Colour"),ye),We.el,v("div.swatches",Se))):Pt.push(v("div.sheet-note",St(lt.type,20),`${c.get(lt.room)} · drag across a light tile to dim it, or ${ni?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Pt,live:!!se,update(){const Kt=wt();ut.classList.toggle("on",Kt.on),se&&se.classList.toggle("on",an(Re)?.state==="on"),me?.update(),W?xt.replaceChildren(...W.sub()):xt.replaceChildren(c.get(lt.room)," · ",v("b",Kt.on?"On":"Off")),At.set(mt.includes("brightness")?Math.round(Kt.brightness*100):Kt.on?100:0,!Kt.on),Zt.brightness?.set(Math.round(Kt.brightness*100)),Zt.temp?.set(Kt.temp),zt&&(zt.textContent=Kt.color?"—":`${Kt.temp} K`),Se.forEach((Ze,Ue)=>Ze.classList.toggle("selected",Kt.color?.toLowerCase()===xp[Ue])),We?.set(Kt.color),ye&&(ye.textContent=Kt.color?Kt.color.toUpperCase():"White")}}}function Gt(){R.classList.remove("show")}function ee(D){if(!D){Gt();return}let W,lt,wt,at;if(D.kind==="light"){const mt=e.lightCfg.get(D.id),xt=r.lights[D.id];W=mt.name,lt=Qa(mt,xt),wt=xt.on,at=qc(dl(xt,Qs))}else if(D.kind==="group"){const mt=b.get(D.id);if(!mt){Gt();return}const xt=mt.members.filter(ut=>r.lights[ut]?.on).length;W=mt.name,lt=`${xt}/${mt.members.length} on · hold for controls`,wt=xt>0,at=mt.color||"#7fb0ff"}else{const mt=e.acCfg.get(D.id),xt=r.acs[D.id];W=mt.name,lt=xt.on?`${xt.idle?"Idle":Xc[xt.mode]} ${xt.target}°`:"Off",wt=xt.on&&!xt.idle,at=Jn[xt.mode]}R.replaceChildren(v("i.dot"),W,v("span",lt)),R.classList.toggle("on",wt),R.style.setProperty("--dot",at),R.style.left=`${Qn(D.x,70,Vt.clientWidth-70)}px`,R.style.top=`${Math.max(64,D.y)}px`,R.classList.add("show")}function re(){if(a.sheet?.kind==="ac"){const lt=r.acs[a.sheet.id];return lt.on?lt.mode==="cool"||lt.mode==="heat"||lt.mode==="auto"?WE(lt.target,e.acCfg.get(a.sheet.id)):new Yt(Jn[lt.mode]).multiplyScalar(.38):Sr.clone().multiplyScalar(.8)}const D=new Yt(0,0,0);let W=0;for(const lt of t.lights){const wt=r.lights[lt.id];if(!wt.on||!$E(lt))continue;const at=lt.capabilities.includes("brightness")?wt.brightness:1;dl(wt,Qs),D.r+=Qs.r*at,D.g+=Qs.g*at,D.b+=Qs.b*at,W+=at}return W?(D.multiplyScalar(.42/W),Sr.clone().lerp(D,Qn(W/3.5,.25,.8))):Sr.clone()}function ve(){Jt();const D=d.map(ut=>r.lights[ut.id]),W=D.filter(ut=>ut.on).length,lt=Object.values(r.acs).filter(ut=>ut.on),wt=W>0||lt.length>0;z.replaceChildren(v("span.hs-count",v("span.live",{style:wt?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",W?`${W} of ${D.length}`:"No")),v("span.hs-label",`lights on${lt.length?` · AC ${lt[0].target}°`:""}`)),E.classList.toggle("on",wt);for(const[ut,At]of Bt)At.classList.toggle("active",e.sceneActive(ut));for(const[ut,{b:At,count:Pt}]of It){At.classList.toggle("active",a.room===ut);const Zt=d.filter(zt=>(ut==="all"||zt.room===ut)&&r.lights[zt.id].on).length;Pt.textContent=Zt,Pt.classList.toggle("zero",Zt===0||ut==="all")}for(const[ut,{b:At,count:Pt}]of Nt){At.classList.toggle("active",a.level===ut),At.setAttribute("aria-pressed",String(a.level===ut));const Zt=d.filter(zt=>zt.level===ut&&r.lights[zt.id].on).length;Pt.textContent=Zt,Pt.classList.toggle("zero",Zt===0)}const at=d.filter(ie),mt=at.filter(ut=>r.lights[ut.id].on).length;fn.replaceChildren(v("b",a.room==="all"?"Whole home":c.get(a.room)),` · ${mt} of ${at.length} on`);for(const ut of yn.values())ut.update();for(const ut of f)ut();di?.update();const xt=qc(re());Vt.style.setProperty("--mood",xt)}return e.on(()=>ve()),window.addEventListener("keydown",D=>{D.key==="Escape"&&!yi()&&s(null,"escape")}),ci(),ve(),{canvas:w,card:Vt,attach(D){l=D,Vt.classList.remove("booting"),ne(D.level),gt()},setTimerSources(D){h=D;for(const W of D.keys())yn.get(W)?.update()},setTimers(D){const W=new Set([...u.keys(),...D.keys()]);u=D;for(const lt of W)yn.get(lt)?.update();a.sheet?.kind==="light"&&(W.has(a.sheet.id)||h.has(a.sheet.id))&&di?.update()},levelShown:ne,viewMoved(D){yt.classList.toggle("show",D)},showTooltip:ee,openSheet:Cn,closeSheet:yi,selectRoom:Ht,toggleLight:Hi,get room(){return a.room},setNotch(D){Vt.style.setProperty("--notch-x",`${D}px`)},setAgentLive(D){hn.hidden=!D},relayout(){Vt.classList.remove("relayout"),Vt.offsetWidth,Vt.classList.add("relayout"),clearTimeout(Vt.relayoutTimer),Vt.relayoutTimer=setTimeout(()=>Vt.classList.remove("relayout"),600)},setGroups(D,W){f.length=0,m=W,b=new Map(D.map(lt=>[lt.id,lt])),Je.replaceChildren(...D.map(lt=>{const wt=v("span.group-dot",{style:{background:lt.color}}),at=v("span.group-n");let mt=0,xt=!1;const ut=v("button.group",{title:`${lt.name}: ${lt.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(xt){xt=!1;return}const At=!lt.members.some(Pt=>r.lights[Pt]?.on);g(lt,At),W.show(lt,!0),setTimeout(()=>W.show(lt,!1),1600)},onpointerdown:()=>{xt=!1,mt=setTimeout(()=>{xt=!0,Cn({kind:"group",id:lt.id})},450)},onpointerup:()=>clearTimeout(mt),onpointercancel:()=>clearTimeout(mt),onpointerenter:()=>W.show(lt,!0),onpointerleave:()=>{clearTimeout(mt),a.sheet?.id!==lt.id&&W.show(lt,!1)},oncontextmenu:At=>At.preventDefault()},wt,v("span.group-name",lt.name),at);return f.push(()=>{const At=lt.members.filter(Pt=>r.lights[Pt]?.on).length;ut.classList.toggle("on",At>0),at.textContent=`${At}/${lt.members.length}`}),ut})),Je.style.display=D.length?"":"none",ve()},confirmPower:li,setKioskIcon(D){k.replaceChildren(St(D?"minimize":"maximize",17))},choose(D,W,lt,{onHover:wt=()=>{}}={}){const at=Vt.getBoundingClientRect(),mt=W.x-at.left,xt=W.y-at.top,ut=D.length,At=ut<=2?62:ut<=4?74:88,Pt=()=>{Tt.classList.add("hidden"),Tt.replaceChildren(),wt(null)},Zt=D.slice(0,8).map((zt,se)=>{const Re=zt.kind==="ac"?e.acCfg.get(zt.id):e.lightCfg.get(zt.id),me=-Math.PI/2+se*2*Math.PI/Math.min(ut,8),Se=zt.kind==="ac"?r.acs[zt.id]?.on:r.lights[zt.id]?.on,We=(Re?.name||zt.id).length>16?`${(Re?.name||zt.id).slice(0,15)}…`:Re?.name||zt.id;return v(`button.ring-item${Se?".on":""}`,{style:{left:`${mt+Math.cos(me)*At}px`,top:`${xt+Math.sin(me)*At}px`},onclick:ye=>{ye.stopPropagation(),Pt(),lt(zt)},onpointerenter:()=>wt(zt),onpointerleave:()=>wt(null)},v("span.ring-icon",St(zt.kind==="ac"?Re?.type==="thermostat"?"thermo":"ac":Re?.type||"bulb",17)),v("span.ring-name",We))});Tt.replaceChildren(v("div.ring-dot",{style:{left:`${mt}px`,top:`${xt}px`}}),...Zt),Tt.classList.remove("hidden"),Tt.onpointerdown=zt=>{zt.target===Tt&&Pt()}},toast:rt,setSunMode:y,setWeather:Xe,safetyTap:Bs,themeChanged(){Sr.set(su().mood),ve()},anchorMenu:Ot}}const uu=["sun","sofa","film","moon","door","bed","tv","sparkles"],hu=["north","south","east","west"],qE=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Mp=["id","name","room","type","pos","y","rot","length","capabilities","color"],bp=["id","name","room","wall","pos","y","min","max"];class em extends Error{}const Me=n=>{throw new em(n)},gs=n=>typeof n=="number"&&Number.isFinite(n),Rl=n=>Array.isArray(n)&&n.length===2&&n.every(gs),Ki=n=>Math.round(n*100)/100,kr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function YE(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(Hr.some(s=>i[s])){for(const s of Hr)delete i[s];i.linked=!0}return t}function KE(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,kr(s,Hr)]));for(const s of n[e]||[]){delete s.linked;for(const o of Hr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function ul(n,t){(!n||typeof n!="object")&&Me(`${t}: a furniture item must be an object`),bl.includes(n.type)||Me(`${t}: unknown furniture type "${n.type}". Use one of: ${bl.join(", ")}`),Rl(n.pos)||Me(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=kr(n,qE);e.pos=e.pos.map(Ki),e.rot!=null&&(gs(e.rot)||Me(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(gs(e[i])&&e[i]>.1&&e[i]<12)&&Me(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(Rl(e.size)&&e.size.every(i=>i>.1&&i<15))&&Me(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&Me(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&Me(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function Br(n,[t,e],i){const s=gu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const fu=(n,t)=>t?.level??gu(n)[0].id,Yc=(n,t,e)=>fu(n,t)===fu(n,e);function js(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&Me(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function wp(n,t){return Array.isArray(n)&&n.length===4&&n.every(gs)&&n[2]>.3&&n[3]>.3||Me(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ki)}function ZE(n,t){(!Array.isArray(t)||!t.length)&&Me('"operations" must be a non-empty list');const e=structuredClone(n);for(const d of["rooms","openings","furniture","lights","acs","scenes"])e[d]=e[d]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],c=(d,h)=>((!Number.isInteger(d.index)||d.index<0||d.index>=i)&&Me(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(d.index)&&Me(`${h}: furniture #${d.index} is already removed in this edit`),d.index);return t.forEach((d,h)=>{const u=`Operation ${h+1} (${d?.op})`;switch((!d||typeof d!="object")&&Me(`Operation ${h+1} must be an object`),d.op){case"set_home":{d.name!=null&&(e.name=String(d.name).slice(0,60)),d.outdoorTemp!=null&&(gs(d.outdoorTemp)||Me(`${u}: outdoorTemp must be a number`),e.outdoorTemp=d.outdoorTemp),d.wallHeight!=null&&(gs(d.wallHeight)&&d.wallHeight>1.8&&d.wallHeight<6||Me(`${u}: wallHeight must be 1.8–6 m`),e.wallHeight=d.wallHeight),d.camera!=null&&(e.camera={...e.camera,...kr(d.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof d.id!="string"||!/^[a-z0-9_.-]+$/i.test(d.id))&&Me(`${u}: "id" must be a short word like "office"`),e.rooms.some(g=>g.id===d.id)&&Me(`${u}: a room "${d.id}" already exists`),d.floor!=null&&!Ar.includes(d.floor)&&Me(`${u}: "floor" must be one of ${Ar.join(", ")}`);const f={id:d.id,name:String(d.name||d.id),rect:wp(d.rect,u),floor:d.floor||"oak"};d.level!=null&&(f.level=String(d.level)),e.rooms.push(f),l.push(`added room ${d.name||d.id}`);break}case"add_floor":case"update_floor":{const f=d.op==="add_floor";if((typeof d.id!="string"||!/^[a-z0-9_.-]+$/i.test(d.id))&&Me(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let g=e.levels.find(_=>_.id===d.id);f&&g&&Me(`${u}: a floor "${d.id}" already exists`),!f&&!g&&Me(`${u}: there is no floor "${d.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(g={id:d.id,name:String(d.name||d.id)},d.below?e.levels.unshift(g):e.levels.push(g)),d.name!=null&&(g.name=String(d.name).slice(0,40)),d.wallHeight!=null&&(gs(d.wallHeight)&&d.wallHeight>1.8&&d.wallHeight<6||Me(`${u}: wallHeight must be 1.8–6 m`),g.wallHeight=d.wallHeight),l.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=e.rooms[js(e.rooms,d.id,"room")];if(d.name!=null&&(f.name=String(d.name)),d.rect!=null){const g=wp(d.rect,u),[_,p]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(d.moveContents!==!1&&(_||p)){const m=b=>Br({rooms:[f]},b);for(const b of e.furniture)Yc(e,b,f)&&m(b.pos)&&(b.pos=[Ki(b.pos[0]+_),Ki(b.pos[1]+p)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[Ki(b.pos[0]+_),Ki(b.pos[1]+p)])}f.rect=g}d.floor!=null&&(Ar.includes(d.floor)||Me(`${u}: "floor" must be one of ${Ar.join(", ")}`),f.floor=d.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=js(e.rooms,d.id,"room");[...e.lights,...e.acs].filter(p=>p.room===d.id).some(Fn)&&Me(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,m)=>{m<i&&Yc(e,p,_)&&Br({rooms:[_]},p.pos)&&o.add(m)}),e.lights=e.lights.filter(p=>p.room!==d.id),e.acs=e.acs.filter(p=>p.room!==d.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[js(e.rooms,d.room,"room")];Array.isArray(d.items)||Me(`${u}: "items" must be a list of furniture`),e.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&Yc(e,g,f)&&Br({rooms:[f]},g.pos)?.id===f.id&&o.add(_)}),d.items.forEach((g,_)=>a.push(ul(f.level&&!g?.level?{...g,level:f.level}:g,`${u}, item ${_+1}`))),l.push(`refurnished ${f.name} (${d.items.length} pieces)`);break}case"add_furniture":{const f=d.items||[d.item];f.forEach((g,_)=>a.push(ul(g,`${u}, item ${_+1}`))),l.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=c(d,u);e.furniture[f]=ul({...e.furniture[f],...d.set||{}},u),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=c(d,u);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=d.type||"door";["door","window","open"].includes(f)||Me(`${u}: "type" must be door, window or open`),(!Rl(d.from)||!Rl(d.to))&&Me(`${u}: "from" and "to" must be [x, z] points on a wall`),d.from[0]!==d.to[0]&&d.from[1]!==d.to[1]&&Me(`${u}: an opening must be horizontal or vertical`);const g={type:f,from:d.from.map(Ki),to:d.to.map(Ki)};d.level!=null&&(g.level=String(d.level)),f==="window"&&(gs(d.sill)&&(g.sill=d.sill),gs(d.head)&&(g.head=d.head)),e.openings.push(g),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(d.index)||d.index<0||d.index>=s)&&Me(`${u}: "index" must be 0–${s-1}`),r.add(d.index),l.push(`removed ${e.openings[d.index].type} #${d.index}`);break}case"add_light":case"add_ac":{const f=d.op==="add_light",g=f?e.lights:e.acs,_=kr(d,f?Mp:bp);(typeof _.id!="string"||!_.id)&&Me(`${u}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&Me(`${u}: id "${_.id}" is taken`),f&&!sd.includes(_.type)&&Me(`${u}: "type" must be one of ${sd.join(", ")}`),!f&&!hu.includes(_.wall)&&Me(`${u}: "wall" must be one of ${hu.join(", ")}`),g.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=d.op==="update_light",g=f?e.lights:e.acs,_=js(g,d.id,f?"light":"AC"),p=kr(d.set,(f?Mp:bp).filter(m=>m!=="id"));(Hr.some(m=>d.set?.[m])||d.set?.linked!=null)&&Me(`${u}: links to real devices are made in the editor, not here`),Object.assign(g[_],p),l.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=d.op==="remove_light",g=f?e.lights:e.acs,_=js(g,d.id,f?"light":"AC");Fn(g[_])&&Me(`${u}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(_,1);for(const m of e.scenes)delete m[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=d.op==="add_scene",g=f?d:{...e.scenes[js(e.scenes,d.id,"scene")],...d.set||{}};f&&e.scenes.some(p=>p.id===d.id)&&Me(`${u}: a scene "${d.id}" already exists`),(typeof g.id!="string"||!g.id)&&Me(`${u}: "id" is required`),g.icon!=null&&!uu.includes(g.icon)&&Me(`${u}: "icon" must be one of ${uu.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(_.lights))p!=="*"&&!e.lights.some(b=>b.id===p)&&Me(`${u}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&Me(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(m=>m.id===p)&&Me(`${u}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===d.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=js(e.scenes,d.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:Me(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((d,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((d,h)=>!r.has(h)),{plan:e,changes:l,warnings:nm(e)}}function nm(n){try{_u(structuredClone(n))}catch(e){Me(e.message)}const t=[];n.furniture.forEach((e,i)=>{bl.includes(e.type)||Me(`Furniture #${i} has unknown type "${e.type}"`),Br(n,e.pos,fu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&Br({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function jE(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&Me('"plan" must be a floor plan object with a "rooms" list');const e=KE(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>ul(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Fn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&Me(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:nm(e)}}const JE={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Kc(){return bl.map(n=>{const[t,e]=f2({type:n});return{type:n,footprint:[Ki(t),Ki(e)],about:JE[n]||n}})}const Er={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Tr={warm:2700,neutral:4e3,cool:6500},tl=(n,t,e)=>Math.min(e,Math.max(t,n)),Sp=n=>`${Math.round(n*100)}%`;class pu extends Error{}const $n=n=>{throw new pu(n)};function QE({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(A=>[A.id,A.name]));function a(A){const F=A.capabilities;return F.length?[F.includes("brightness")&&"dims",F.includes("temp")&&"white temperature",F.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(A,F=o.lights[A.id]){if(!F.on)return"off";const y=["on"];return A.capabilities.includes("brightness")&&y.push(Sp(F.brightness)),F.color&&A.capabilities.includes("color")?y.push(`colour ${F.color}`):A.capabilities.includes("temp")&&y.push(`${F.temp} K`),y.join(", ")}function c(A,F=o.acs[A.id]){const y=`room ${F.roomTemp.toFixed(1)}°C`;return F.on?`on, ${F.mode}, target ${F.target}°C, fan ${F.fan} (${y})`:`off (${y})`}const d=A=>({id:A.id,name:A.name,room:A.room,type:A.type,abilities:A.capabilities,real:Fn(A),...o.lights[A.id],brightness:Math.round(o.lights[A.id].brightness*100)}),h=A=>({id:A.id,name:A.name,room:A.room,real:Fn(A),min:A.min,max:A.max,modes:n.acFeatures(A.id).modes,fans:n.acFeatures(A.id).fans,on:o.acs[A.id].on,target:o.acs[A.id].target,mode:o.acs[A.id].mode,fan:o.acs[A.id].fan,roomTemp:o.acs[A.id].roomTemp});function u(){const A=t.lights.filter(L=>o.lights[L.id].on).length,F=t.acs.filter(L=>o.acs[L.id].on).length,y=t.scenes.find(L=>L.id===o.scene),P=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${A} on), ${t.acs.length} air conditioners (${F} running).${y?` Active scene: ${y.name}.`:""}`];for(const L of t.rooms){const Y=t.lights.filter(ot=>ot.room===L.id),Q=t.acs.filter(ot=>ot.room===L.id);if(!Y.length&&!Q.length){P.push("",`${L.name} [${L.id}] — no devices`);continue}P.push("",`${L.name} [${L.id}]`);for(const ot of Y)P.push(`  • ${ot.name} [${ot.id}] — light (${ot.type}; ${a(ot)}): ${l(ot)}`);for(const ot of Q)P.push(`  • ${ot.name} [${ot.id}] — air conditioner (${ot.min}–${ot.max}°C): ${c(ot)}`)}return t.scenes.length&&P.push("",`Scenes: ${t.scenes.map(L=>`${L.name} [${L.id}]`).join(", ")}`),P.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(A=>({id:A.id,name:A.name,lights:t.lights.filter(F=>F.room===A.id).map(d),acs:t.acs.filter(F=>F.room===A.id).map(h)})),scenes:t.scenes.map(A=>({id:A.id,name:A.name}))}}const g=A=>String(A).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(A,F,y){A==null&&$n(`Say which ${y} to change: ids, room ids, names, or "all".`);const P=Array.isArray(A)?A:[A];P.length||$n(`The list of ${y} is empty.`);const L=new Set;for(const Y of P){const Q=g(Y);if(Q==="all"||Q==="*"||Q==="everything"){for(const J of F)L.add(J);continue}const ot=F.find(J=>J.id===Y);if(ot){L.add(ot);continue}const Mt=t.rooms.find(J=>J.id===Y||g(J.name)===Q);if(Mt){const J=F.filter(Rt=>Rt.room===Mt.id);J.length||$n(`${Mt.name} has no ${y}.`);for(const Rt of J)L.add(Rt);continue}const Lt=F.filter(J=>g(J.name)===Q||g(`${r.get(J.room)} ${J.name}`)===Q);if(Lt.length===1){L.add(Lt[0]);continue}const X=F.filter(J=>g(`${r.get(J.room)} ${J.name} ${J.id}`).includes(Q));if((Lt.length>1||X.length>1)&&$n(`"${Y}" matches several ${y}: ${(Lt.length>1?Lt:X).map(J=>`${J.name} [${J.id}]`).join(", ")}. Use an id.`),X.length===1){L.add(X[0]);continue}$n(`No ${y.replace(/s$/,"")} matches "${Y}". Known: ${F.map(J=>`${J.name} [${J.id}]`).join(", ")}.`)}return[...L]}function p(A){const F=g(A);if(Er[F])return Er[F];const y=String(A).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(y)?y.toLowerCase():($n(`Colour "${A}" is not understood. Use #rrggbb or one of ${Object.keys(Er).join(", ")}.`),null)}function m(A){const F=_(A.lights??A.targets??A.target,t.lights,"lights"),y=[],P=[];for(const L of F){const Y=L.capabilities,Q={};if(A.on!=null&&(Q.on=!!A.on),A.brightness!=null){const ot=Number(A.brightness);Number.isFinite(ot)||$n('"brightness" is a percentage, 1–100.'),Y.includes("brightness")?(Q.brightness=tl(ot>1||ot===0?ot/100:ot,.05,1),Q.on??=!0):y.push(`${L.name} cannot dim.`)}A.white!=null&&A.color_temperature==null&&(A.color_temperature=Tr[g(A.white)]??$n('"white" is warm, neutral or cool.')),A.color_temperature!=null&&(Y.includes("temp")?(Q.temp=tl(Number(A.color_temperature),2200,6500),Q.color=null,Q.on??=!0):y.push(`${L.name} has no adjustable white.`)),A.color!=null&&(Y.includes("color")?(Q.color=p(A.color),Q.on??=!0):y.push(`${L.name} cannot change colour.`)),A.toggle&&(Q.on=!o.lights[L.id].on),Object.keys(Q).length&&(n.setLight(L.id,Q),P.push(L))}return!P.length&&!y.length&&$n('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:P,notes:y}}function b(A){const F=_(A.acs??A.targets??A.target,t.acs,"air conditioners"),y=[],P=[];for(const L of F){const Y=n.acFeatures(L.id),Q={};if(A.temperature!=null){const ot=Math.round(Number(A.temperature));Number.isFinite(ot)||$n('"temperature" is in °C.'),(ot<L.min||ot>L.max)&&y.push(`${L.name} goes from ${L.min} to ${L.max}°C; set to ${tl(ot,L.min,L.max)}.`),Q.target=tl(ot,L.min,L.max)}A.mode!=null&&(Y.modes.includes(A.mode)||$n(`${L.name} modes: ${Y.modes.join(", ")}.`),Q.mode=A.mode),A.fan!=null&&(Y.fans.includes(A.fan)||$n(`${L.name} fan speeds: ${Y.fans.join(", ")}.`),Q.fan=A.fan),A.on!=null?Q.on=!!A.on:Object.keys(Q).length&&(Q.on=!0),Object.keys(Q).length&&(n.setAC(L.id,Q),P.push(L))}return P.length||$n('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:P,notes:y}}function T(A){const F=g(A.scene??""),y=t.scenes.find(P=>P.id===A.scene||g(P.name)===F);return y||$n(`No scene "${A.scene}". Scenes: ${t.scenes.map(P=>`${P.name} [${P.id}]`).join(", ")||"none"}.`),n.applyScene(y.id),y}function M(A,F,y){return[...A.map(L=>y==="light"?`${r.get(L.room)} · ${L.name}: ${l(L)}`:`${r.get(L.room)} · ${L.name}: ${c(L)}`),...F].join(`
`)}function w(A,F){const y=A.map(Y=>Y.name),P=y.length>3?`${y.length} ${F==="light"?"lights":"ACs"}`:y.join(", ");if(F==="light"){const Y=A.filter(Lt=>o.lights[Lt.id].on).length,Q=Y===A.length?"On":Y===0?"Off":"Set",ot=o.lights[A[0].id],Mt=A.length===1&&ot.on&&A[0].capabilities.includes("brightness")?` · ${Sp(ot.brightness)}`:"";return`${Q}: ${P}${Mt}`}const L=o.acs[A[0].id];return L.on?`${P} → ${L.target}° ${L.mode}`:`Off: ${P}`}const R={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},z={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Kc().map(A=>A.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},E=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:R,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Tr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Er).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const{changed:F,notes:y}=m(A);return{text:M(F,y,"light")||y.join(`
`),summary:F.length?w(F,"light"):y[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...R,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Fp},fan:{type:"string",enum:kp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const{changed:F,notes:y}=b(A);return{text:M(F,y,"ac"),summary:w(F,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const F=T(A),y=t.lights.filter(P=>o.lights[P.id].on);return{text:`Scene "${F.name}" is on. Lights on now: ${y.map(P=>`${P.name} (${l(P)})`).join(", ")||"none"}.`,summary:`Scene · ${F.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const A=YE(e),F=(A.furniture||[]).map((y,P)=>({index:P,...y}));return{text:`${Ep}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Kc().map(y=>`  ${y.type} — [${y.footprint.join(", ")}] — ${y.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...A,furniture:F},null,1)}`,data:{plan:{...A,furniture:F},catalogue:Kc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Ar,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:z},item:z,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${sd.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:hu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:uu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(A){const{plan:F,changes:y,warnings:P}=ZE(e,A.operations);return{text:`Saved: ${y.join("; ")}. The 3D model on the user's screen is updating now.`+(P.length?`
Check: ${P.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:A.note||tT(y.join(", ")),savePlan:F}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(A){const F=typeof A.plan=="string"?JSON.parse(A.plan):A.plan;for(const L of F?.furniture||[])delete L.index;const{plan:y,warnings:P}=jE(e,F);return{text:"Saved. The 3D model on the user's screen is updating now."+(P.length?`
Check: ${P.join("; ")}.`:""),summary:A.note||"Replaced the floor plan",savePlan:y}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(A){A.room&&!t.rooms.some(L=>L.id===A.room)&&$n(`No room "${A.room}".`);const F=await i?.(A.room||null);F||$n("The 3D view cannot draw right now.");const[y,P]=F.split(",");return{image:{data:P,mimeType:y.slice(5).split(";")[0]},text:`The 3D model${A.room?` of ${r.get(A.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(A,F)=>A.group==="read"||A.group==="control"&&F?.control!==!1||A.group==="edit"&&F?.edit!==!1;function S(A){return E.filter(F=>x(F,A)).map(({name:F,title:y,description:P,inputSchema:L,annotations:Y})=>({name:F,title:y,description:P,inputSchema:L,annotations:Y}))}async function k(A,F,y,P){const L=E.find(Y=>Y.name===A);if(!L)return O(`Unknown tool "${A}". Tools: ${S(y).map(Y=>Y.name).join(", ")}.`,`Unknown tool ${A}`);if(!x(L,y))return O(`The owner of this home has not allowed ${L.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${L.title}`);try{const Y=await L.run(F||{});L.group==="control"&&s?.({client:P,summary:Y.summary});const Q=[];Y.image&&Q.push({type:"image",...Y.image}),Q.push({type:"text",text:Y.text});const ot={content:Q,isError:!1,summary:Y.summary,quiet:Y.quiet||!1};return Y.data&&(ot.structuredContent=Y.data),Y.savePlan&&(ot.savePlan=Y.savePlan),Y.undo&&(ot.undo=!0),ot}catch(Y){return!(Y instanceof pu)&&!(Y instanceof em)&&!(Y instanceof SyntaxError)&&console.error(Y),O(Y.message,`${L.title} failed: ${Y.message.length>80?`${Y.message.slice(0,78)}…`:Y.message}`)}}function O(A,F){return{content:[{type:"text",text:`Error: ${A}`}],isError:!0,summary:F}}function G(A,F,y,P){const[L,Y,Q,ot]=A,Mt=(X,J)=>({text:`${X}

${H(F)}`,summary:J,ok:!0}),Lt=(X,J=400)=>({text:`Not done: ${X}

The guide with every link: ${F}`,status:J,ok:!1,summary:`Link refused: ${X}`});try{if(L==="state"||!L)return{text:`${u()}

${H(F)}`,summary:"Looked at the home",ok:!0};if(y?.control===!1)return Lt("the owner has not allowed controlling devices through this link.",403);let X;if(L==="light"){const J={lights:[Y]};if(Q==="on"||Q==="off")J.on=Q==="on";else if(Q==="toggle")J.toggle=!0;else if(Q==="brightness")J.brightness=Number(ot);else if(Tr[Q])J.color_temperature=Tr[Q];else if(Q==="kelvin")J.color_temperature=Number(ot);else if(Q==="color")J.color=ot;else return Lt(`unknown light action "${Q}".`);return X=m(J),s?.({client:P,summary:w(X.changed,"light")}),Mt(`Done.
${M(X.changed,X.notes,"light")}`,w(X.changed,"light"))}if(L==="ac"){const J={acs:[Y]};if(Q==="on"||Q==="off")J.on=Q==="on";else if(Q==="temp")J.temperature=Number(ot);else if(Q==="mode")J.mode=ot;else if(Q==="fan")J.fan=ot;else return Lt(`unknown AC action "${Q}".`);return X=b(J),s?.({client:P,summary:w(X.changed,"ac")}),Mt(`Done.
${M(X.changed,X.notes,"ac")}`,w(X.changed,"ac"))}if(L==="scene"){const J=T({scene:Y});return s?.({client:P,summary:`Scene · ${J.name}`}),Mt(`Done. Scene "${J.name}" is on.`,`Scene · ${J.name}`)}if(L==="room"||L==="all"){const J=L==="room"?Y:"all",[Rt,qt]=L==="room"?[Q,ot]:[Y,Q];if(L==="all"&&Rt==="off"){n.setAllLights(!1);for(const ht of t.acs)n.setAC(ht.id,{on:!1});return s?.({client:P,summary:"Everything off"}),Mt("Done. Every light and air conditioner is off.","Everything off")}if(Rt==="lights"&&(qt==="on"||qt==="off")){X=m({lights:[J],on:qt==="on"});const ht=`${qt==="on"?"On":"Off"}: ${J==="all"?"all lights":`${r.get(J)||J} lights`}`;return s?.({client:P,summary:ht}),Mt(`Done.
${M(X.changed,X.notes,"light")}`,ht)}if(Rt==="acs"&&(qt==="on"||qt==="off")){X=b({acs:[J],on:qt==="on"});const ht=`${qt==="on"?"On":"Off"}: ${J==="all"?"all ACs":`${r.get(J)||J} ACs`}`;return s?.({client:P,summary:ht}),Mt(`Done.
${M(X.changed,X.notes,"ac")}`,ht)}}return Lt(`"${A.join("/")}" is not an action link.`,404)}catch(X){return X instanceof pu||console.error(X),Lt(X.message)}}const H=A=>`The home now:
${u()}

All actions: ${A}`;function U(A){const F=[A?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",A?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${F.length?` and ${F.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(A?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function B(A,F){const y=F?.control!==!1,P=F?.edit!==!1,L=[];if(L.push(`# House Control — ${t.name}`,""),L.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),L.push("## Rules",""),L.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),L.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),L.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),L.push("- Air conditioners may be infrared: the state below is what was last sent to them."),y||L.push("- The owner made this link read-only for devices: you can look, but not switch anything."),L.push(""),L.push("## How to act",""),L.push("Use the first of these that you can:",""),L.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${A}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(F).map(Y=>Y.name).join(", ")}.`),L.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${A}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${A}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${A}/api/tools\`; OpenAPI: \`${A}/openapi.json\`.`),L.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${A}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),L.push(""),L.push("## The home right now","","```",u(),"```",""),L.push(`Fresh state at any time: ${A}/do/state`,""),y){L.push("## Action links",""),L.push("### Everything"),L.push(`- All lights on: ${A}/do/all/lights/on`),L.push(`- All lights off: ${A}/do/all/lights/off`),t.acs.length&&L.push(`- Every air conditioner off: ${A}/do/all/acs/off`),L.push(`- Everything off (lights and air conditioners): ${A}/do/all/off`);for(const Y of t.scenes)L.push(`- Scene "${Y.name}": ${A}/do/scene/${encodeURIComponent(Y.id)}`);for(const Y of t.rooms){const Q=t.lights.filter(Mt=>Mt.room===Y.id),ot=t.acs.filter(Mt=>Mt.room===Y.id);if(!(!Q.length&&!ot.length)){L.push("",`### ${Y.name}`),Q.length>1&&L.push(`- All ${Y.name} lights: on ${A}/do/room/${Y.id}/lights/on · off ${A}/do/room/${Y.id}/lights/off`);for(const Mt of Q){const Lt=`${A}/do/light/${encodeURIComponent(Mt.id)}`,X=[`on ${Lt}/on`,`off ${Lt}/off`];if(Mt.capabilities.includes("brightness"))for(const J of[10,30,50,75,100])X.push(`${J}% ${Lt}/brightness/${J}`);if(Mt.capabilities.includes("temp"))for(const J of Object.keys(Tr))X.push(`${J} white ${Lt}/${J}`);if(Mt.capabilities.includes("color"))for(const J of Object.keys(Er))X.push(`${J} ${Lt}/color/${J}`);L.push(`- ${Mt.name} [${l(Mt)}]: ${X.join(" · ")}`)}for(const Mt of ot){const Lt=`${A}/do/ac/${encodeURIComponent(Mt.id)}`,X=n.acFeatures(Mt.id),J=[];for(let Rt=Math.max(Mt.min,17);Rt<=Math.min(Mt.max,28);Rt++)J.push(`${Rt}° ${Lt}/temp/${Rt}`);L.push(`- ${Mt.name} [${c(Mt)}]: on ${Lt}/on · off ${Lt}/off`),L.push(`  - temperature (switches it on): ${J.join(" · ")}`),L.push(`  - mode: ${X.modes.map(Rt=>`${Rt} ${Lt}/mode/${Rt}`).join(" · ")}`),L.push(`  - fan: ${X.fans.map(Rt=>`${Rt} ${Lt}/fan/${Rt}`).join(" · ")}`)}}}L.push("")}if(P){L.push("## Changing the home itself (the 3D model)",""),L.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),L.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${A}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),L.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),L.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),L.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const Y=t.rooms[0]?.id||"living";L.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${Y}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),L.push(Ep,"")}return L.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),L.join(`
`)}return{async handle(A){const{op:F,permissions:y,base:P,client:L}=A;switch(F){case"tools":return{tools:S(y)};case"call":return k(A.tool,A.arguments,y,L);case"guide":return{text:B(P,y)};case"instructions":return{text:U(y)};case"link":return G(A.path||[],P,y,L);default:return{error:`Unknown request ${F}`}}}}}const tT=n=>n.charAt(0).toUpperCase()+n.slice(1),Ep=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,eT=720,Tp=360,Ap=480,nT=600;function iT(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Ap,Math.max(Tp,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=eT&&n>t*.8){const s=Math.min(Ap,Math.max(Tp,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=nT&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const sT=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function oT(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const rT=900;let Zc=0,Cp=0;function aT(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Rp(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Lp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const jc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function lT(){const n=aT();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Rp(n)){Lp(n,t),Zc=i+rT,jc(e);return}if(i<Zc){jc(e);return}t!=="pointermove"&&i-Cp>1e3&&(Cp=i,Lp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Zc||Rp(n))&&jc(e)},{capture:!0,passive:!1})}}Zu();Sl();const Jc=[62,50],Wo=document.getElementById("app");ni&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));ni&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function Qc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function cT(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function dT(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function zr(n,t){console.error(t),Wo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function uT(){let n,t;try{t=await vu(),n=_u(structuredClone(t))}catch(y){zr("Could not open this home",y);return}KS(n.theme);const e=qm(n);_m(n);const i=[...n.lights,...n.acs].some(Fn);if(!e.restored&&!i){const y=n.scenes.find(P=>P.id==="cozy")||n.scenes[1]||n.scenes[0];y&&e.applyScene(y.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=XE(Wo,n,e,{onFocus:y=>s?.focus(y),onSunMode:()=>f(),onMenu:(y,P)=>{if(P!=="escape"){if(P!=="agent")if(P==="scan")cT("scan",o.room!=="all"?o.room:null);else if(P==="kiosk"){const{on:L,ok:Y}=_E();o.setKioskIcon(L),o.toast(Y?L?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else P==="layout"?o.openSheet({kind:"display"}):dT()}}});try{let y=function(L){if(L.kind==="ac"||L.kind==="group"){o.openSheet({kind:L.kind,id:L.id});return}const Y=e.lightCfg.get(L.id);if(Y.dumb||Y.plate&&!Fn(Y)){P(L);return}o.openSheet({kind:"light",id:L.id})},P=function(L){if(L)if(L.kind==="light"){const Y=e.lightCfg.get(L.id);if(["leak","gas","co2"].includes(Y.type)){o.safetyTap(Y);return}if(["valve","siren"].includes(Y.type)){o.confirmPower(Y,!e.state.lights[Y.id]?.on,()=>{e.toggleLight(Y.id)});return}if(!n.explainSwitches&&(Y.dumb||Y.plate&&!Fn(Y))){const Q=Y.dumb&&Y.poweredBy?e.lightCfg.get(Y.poweredBy):null,ot=Q?Q.id:L.id;o.confirmPower(e.lightCfg.get(ot),!e.state.lights[ot]?.on,()=>{e.toggleLight(ot);for(const Mt of n.lights)Mt.poweredBy===ot&&s.highlight(Mt.id,2)});return}if(Y.dumb){const Q=Y.poweredBy&&e.lightCfg.get(Y.poweredBy);Q&&s.highlight(Q.id),o.toast(Q?`${Y.name} is powered by ${Q.name}${Fn(Q)?"":" (a plain switch)"}`:`${Y.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(Y.plate&&!Fn(Y)){s.highlight(Y.id,2);const Q=n.lights.filter(ot=>ot.poweredBy===Y.id).map(ot=>ot.name);o.toast(`${Y.name} is a plain switch${Q.length?` for ${Q.join(", ")}`:""}`);for(const ot of n.lights)ot.poweredBy===Y.id&&s.highlight(ot.id,2);return}o.confirmPower(Y,!e.state.lights[L.id].on,()=>{e.toggleLight(L.id);for(const Q of n.lights)Q.poweredBy===L.id&&s.highlight(Q.id,2)})}else L.kind==="ac"?o.openSheet(L):L.kind==="room"&&o.selectRoom(L.id)};s=F0(o.canvas,n,e,{background:su().bg,level:hT(n),onLevel(L){o.levelShown(L);try{localStorage.setItem(im(n),L)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:L=>{if(ys.low||ys.source==="pinned"||O0())return;const Y=Qd(Jd.low);s?.setGraphics({...Y}),Sl(),o.toast(`Switched to Low power for smooth motion on this device (${L} fps). Display settings change it back.`)},onPick:L=>P(L),onAmbiguous:(L,Y,Q)=>o.choose(L,Y,ot=>Q==="hold"?y(ot):P(ot),{onHover:ot=>{ot?.kind==="light"&&s.highlight(ot.id,1.2)}}),onHold:L=>y(L)})}catch(y){zr("3D view failed to start",y);return}o.attach(s),xE(),Am(n,(y,P)=>s.setPresence(y,P));let r=new Map;y2(n,{sources(y){o.setTimerSources(y);const P=new Map;for(const[L,Y]of y)P.set(Y.entity,[...P.get(Y.entity)||[],L]);r=new Map;for(const L of P.values()){const Y=L.filter(Q=>!n.lights.find(ot=>ot.id===Q)?.plate);for(const Q of Y.length?Y:L)r.set(Q,!0)}},tick(y){o.setTimers(y),s.setTimers(new Map([...y].filter(([P])=>r.has(P))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",c={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let d="auto";try{const y=localStorage.getItem(l);(y==="day"||y==="night")&&(d=y)}catch{}let h=null;function u(){a||(s.setSun(d==="auto"?h:c[d]),o.setSunMode(d))}function f(){d={auto:"day",day:"night",night:"auto"}[d];try{d==="auto"?localStorage.removeItem(l):localStorage.setItem(l,d)}catch{}u()}if(qS(y=>{s?.setBackground?.(y.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&Tm(y=>{o.setWeather(y),n.weatherFx!==!1&&s.setWeather(y&&!y.stale?y:null)},{entity:n.weather||null}),a){const[y,P]=a.split(",").map(Number);s.setSun({azimuth:y,elevation:P})}else Em(y=>{h=y,d==="auto"&&s.setSun(y)}),u();const g=wm(n).map((y,P)=>({...y,color:wl[P%wl.length]}));g.length&&(s.setGroups(g),o.setGroups(g,{toggle:(y,P)=>Sm(y.id,P).catch(L=>o.toast(`${y.name}: ${L.message||L}`)),show:(y,P)=>s.showGroup(y.id,P)}));const _=document.documentElement,[p,m,b,T]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(T?{x:p,y:m,width:b,height:T}:null),w=null,R=innerWidth>=600;function z(){if(!ni)return;const y=iT(innerWidth,innerHeight,M,I0()),P=innerWidth>=600;if(w&&P&&!R&&s.intro(),R=P,sT(w,y))return;const L=w&&w.kind!==y.kind;w=y,_.classList.toggle("split",y.kind==="split"),_.classList.toggle("table",y.kind==="table");for(const[Y,Q]of[["--split-start",y.start],["--split-end",y.end]])Q==null?_.style.removeProperty(Y):_.style.setProperty(Y,`${Math.round(Q)}px`);L&&(o.relayout(),G())}bi.setFold=y=>{M=y||null,z()},window.addEventListener("house3d:layout",z),window.addEventListener("resize",z),z();const E=n.levels.length>1?44:0,x=n.hideRoomList===!0;_.classList.toggle("no-list",x);const S=n.scenesDock;_.dataset.dock=S;let k=0;function O(){let y=0;try{const P=window.frameElement;if(P){const L=window.parent.visualViewport?.height||window.parent.innerHeight;y=Math.max(0,Math.min(innerHeight*.5,Math.round(P.getBoundingClientRect().bottom-L)))}}catch{}y!==k&&(k=y,document.documentElement.style.setProperty("--frame-cut",`${y}px`),G())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(O),{capture:!0,passive:!0})}catch{}function G(){const y=ni?50+Qc():Jc[0],P=innerWidth<600;x&&P?s.setInsets(Qc()+140,E+86+k):x&&S==="top"?s.setInsets(y+84,E):x&&S==="bottomRight"?s.setInsets(y,E+90):x?s.setInsets(y,E,S==="rail"?84:112):ni?s.setInsets(50+Qc(),(w?.kind==="stack"?36:0)+E):s.setInsets(Jc[0],Jc[1]+E)}G(),O(),setTimeout(O,800),new ResizeObserver(()=>{O(),ni?G():s.resize()}).observe(o.canvas);const H=()=>{s.setRunning(!0),s.intro()},U=()=>{s.setRunning(!1)};if(bi.shown=H,bi.hidden=()=>{U(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},bi.setNotch=y=>o.setNotch(y),ni){let y=null;window.addEventListener("pointerdown",P=>{const L=w?.kind==="split"?w.end:0;y=P.clientX>=L&&P.clientX-L<28?{x:P.clientX,y:P.clientY}:null},!0),window.addEventListener("pointerup",P=>{const L=y&&P.clientX-y.x>56&&Math.abs(P.clientY-y.y)<80;y=null,L&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{y=null},!0)}bi.applyRemote=y=>e.applyRemote(y),e.onSettled=ym,Mm(y=>e.applyRemote(y)),bi.adopt=y=>e.adopt(y),bi.share=()=>e.share(),bi.widget=y=>{e.source="Widget";try{for(const P of[].concat(y))oT(e,n,P)}finally{e.source=null}},bi.openDevice=y=>{e.acCfg.has(y)?o.openSheet({kind:"ac",id:y}):e.lightCfg.has(y)?o.openSheet({kind:"light",id:y}):n.rooms.some(P=>P.id===y)&&(o.closeSheet(),o.selectRoom(y))};const B=QE({store:e,config:n,raw:t,render:y=>fT(n,e,y),onAction:({client:y,summary:P})=>{P&&o.toast(P,y||"AI")}});bi.agent=async y=>{e.source=y.client||"AI";try{return JSON.stringify(await B.handle(y))}finally{e.source=null}},bi.agentLive=y=>o.setAgentLive(!!y),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,bi.openAtLogin=y=>{},e.onDeviceError=(y,P)=>{const L=e.lightCfg.get(y)?.name||e.acCfg.get(y)?.name||y;o.toast(`${L}: ${P}`)};const A=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?U():A());for(const y of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(y,A,{passive:!0});const F=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(F)?o.openSheet({kind:"ac",id:F}):e.lightCfg.has(F)&&o.openSheet({kind:"light",id:F}),H(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const im=n=>`house.level:${n.name}`;function hT(n){try{return localStorage.getItem(im(n))}catch{return null}}async function fT(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=F0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}lT();const el=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";el==="editor"?(document.documentElement.classList.add("mode-editor"),sa(()=>import("./editor-D2UbISo1.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Wo)).catch(n=>zr("Editor failed to start",n))):el==="scan"?(document.documentElement.classList.add("mode-scan"),sa(()=>import("./scan-BSjUEPzX.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Wo)).catch(n=>zr("Scan page failed to start",n))):el==="agent"?sa(()=>import("./console-DPydxGvp.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Wo)).catch(n=>zr("AI Access failed to start",n)):el==="island"?(document.documentElement.classList.add("mode-island"),sa(()=>import("./island-BGSYJ3bk.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Wo)).catch(n=>console.error(n))):uT();export{gT as A,KS as B,Yt as C,su as D,qm as E,bl as F,dl as G,pT as L,Jn as M,Ks as N,ys as Q,dh as R,mT as S,uo as T,Lm as W,Vm as a,vT as b,Op as c,vu as d,gu as e,ni as f,Ve as g,v as h,St as i,Fn as j,F0 as k,Bm as l,f2 as m,_u as n,Dm as o,Qn as p,bi as q,Im as r,km as s,_T as t,xT as u,rb as v,Hc as w,ab as x,Ar as y,sd as z};
